import crypto from "node:crypto";
import { renderPromptTemplates } from "./prompts";
import {
  createCountValidatedQuizPayloadSchema,
  type GenerateQuizRequest,
  type Quiz,
} from "./schema";

export const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
export const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
export const GROQ_MODEL = DEFAULT_GROQ_MODEL;
export const GROQ_FALLBACK_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
] as const;

const MAX_ATTEMPTS = 3;
const RETRY_TEMPERATURES = [0.4, 0.2, 0.1] as const;
const REQUEST_TIMEOUT_MS = 30_000;

export function getConfiguredGroqModel(): string {
  return process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL;
}

function buildModelCandidates(preferredModel?: string): string[] {
  const ordered = [
    preferredModel?.trim() || getConfiguredGroqModel(),
    ...GROQ_FALLBACK_MODELS,
  ];
  return Array.from(new Set(ordered.filter(Boolean)));
}

export class GroqApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryable: boolean;

  constructor(
    message: string,
    options: { status?: number; code?: string; retryable?: boolean } = {}
  ) {
    super(message);
    this.name = "GroqApiError";
    this.status = options.status ?? 502;
    this.code = options.code ?? "GROQ_API_ERROR";
    this.retryable = options.retryable ?? false;
  }
}

interface GroqChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface GroqChatResponse {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
}

export function extractJsonString(raw: string): string {
  // Strip any accidental <think>...</think> blocks emitted by reasoning models
  const withoutThinking = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim();

  // Strip accidental markdown code fences if the LLM emits them despite json_object mode
  const fencedMatch = withoutThinking.match(
    /^```(?:json)?\s*([\s\S]*?)\s*```$/i
  );
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }
  return withoutThinking;
}

export function normalizeQuizPayload(rawPayload: unknown): unknown {
  if (!rawPayload || typeof rawPayload !== "object") {
    return rawPayload;
  }

  const record = rawPayload as Record<string, unknown>;
  if (!Array.isArray(record.questions)) {
    return rawPayload;
  }

  const normalizedQuestions = record.questions.map((item, index) => {
    if (!item || typeof item !== "object") {
      return item;
    }

    const q = { ...(item as Record<string, unknown>) };
    q.id = index + 1;

    if (typeof q.correctOptionId === "string") {
      q.correctOptionId = q.correctOptionId.trim().toUpperCase();
    }

    if (Array.isArray(q.options)) {
      q.options = q.options.map((opt) => {
        if (!opt || typeof opt !== "object") {
          return opt;
        }
        const o = { ...(opt as Record<string, unknown>) };
        if (typeof o.id === "string") {
          o.id = o.id.trim().toUpperCase();
        }
        return o;
      });
    }

    return q;
  });

  return {
    ...record,
    questions: normalizedQuestions,
  };
}

function formatZodErrors(
  issues: Array<{ path: PropertyKey[]; message: string }>
): string {
  return issues
    .slice(0, 8)
    .map((issue) => {
      const pathStr =
        issue.path.length > 0 ? issue.path.map(String).join(".") : "root";
      return `- ${pathStr}: ${issue.message}`;
    })
    .join("\n");
}

function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 429 || (status >= 500 && status <= 599);
}

export interface GenerateWithGroqOptions {
  fetchFn?: typeof fetch;
  timeoutMs?: number;
  model?: string;
}

export async function generateQuizWithGroq(
  request: GenerateQuizRequest,
  apiKey: string,
  options: GenerateWithGroqOptions = {}
): Promise<Quiz> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    throw new GroqApiError("GROQ_API_KEY is missing.", {
      status: 401,
      code: "MISSING_API_KEY",
      retryable: false,
    });
  }

  const fetchFn = options.fetchFn ?? fetch;
  const timeoutMs = options.timeoutMs ?? REQUEST_TIMEOUT_MS;
  const modelCandidates = buildModelCandidates(options.model);
  let modelIndex = 0;

  const { systemPrompt, userPrompt } = renderPromptTemplates({
    topic: request.topic,
    difficulty: request.difficulty,
    questionCount: request.questionCount,
    language: request.language,
  });

  const strictPayloadSchema = createCountValidatedQuizPayloadSchema(
    request.questionCount
  );

  const messages: GroqChatMessage[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];

  let lastErrorMessage = "Unknown Groq generation failure.";
  let attempts = 0;

  while (attempts < MAX_ATTEMPTS) {
    const activeModel = modelCandidates[modelIndex] ?? DEFAULT_GROQ_MODEL;
    const temperature =
      RETRY_TEMPERATURES[attempts] ??
      RETRY_TEMPERATURES[RETRY_TEMPERATURES.length - 1];

    const requestBody: Record<string, unknown> = {
      model: activeModel,
      messages,
      temperature,
      max_completion_tokens: 8192,
      response_format: { type: "json_object" },
    };

    if (activeModel.includes("gpt-oss")) {
      requestBody.reasoning_effort = "low";
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    let response: Response;
    try {
      response = await fetchFn(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cleanKey}`,
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });
    } catch (err) {
      clearTimeout(timer);
      attempts += 1;
      const isAbort = err instanceof Error && err.name === "AbortError";
      lastErrorMessage = isAbort
        ? `Groq API request timed out after ${timeoutMs}ms (attempt ${attempts}/${MAX_ATTEMPTS}).`
        : `Network error calling Groq API: ${err instanceof Error ? err.message : String(err)}`;

      if (attempts < MAX_ATTEMPTS) {
        continue;
      }
      throw new GroqApiError(lastErrorMessage, {
        status: 504,
        code: isAbort ? "GROQ_TIMEOUT" : "GROQ_NETWORK_ERROR",
        retryable: true,
      });
    } finally {
      clearTimeout(timer);
    }

    if (!response.ok) {
      let providerMessage = `HTTP ${response.status}`;
      try {
        const errJson = (await response.json()) as GroqChatResponse;
        if (errJson?.error?.message) {
          providerMessage = errJson.error.message;
        }
      } catch {
        // Ignore body parse failure on error responses
      }

      // Automatically fall back to the next active Groq model on 404 (e.g. deprecated model ID)
      if (response.status === 404 && modelIndex + 1 < modelCandidates.length) {
        const nextModel = modelCandidates[modelIndex + 1];
        console.warn(
          `[groq] Model "${activeModel}" unavailable (404: ${providerMessage}). Falling back to "${nextModel}".`
        );
        modelIndex += 1;
        continue;
      }

      if (!isRetryableHttpStatus(response.status)) {
        throw new GroqApiError(
          `Groq API rejected request (${response.status}): ${providerMessage}`,
          {
            status: response.status === 401 ? 401 : 502,
            code: response.status === 401 ? "INVALID_GROQ_KEY" : "GROQ_REJECTED",
            retryable: false,
          }
        );
      }

      attempts += 1;
      lastErrorMessage = `Groq API temporary error (${response.status}): ${providerMessage}`;
      if (attempts < MAX_ATTEMPTS) {
        continue;
      }
      throw new GroqApiError(lastErrorMessage, {
        status: response.status === 429 ? 429 : 502,
        code: response.status === 429 ? "GROQ_RATE_LIMIT" : "GROQ_UPSTREAM_ERROR",
        retryable: true,
      });
    }

    attempts += 1;
    const completion = (await response.json()) as GroqChatResponse;
    const rawContent = completion.choices?.[0]?.message?.content;

    if (!rawContent || typeof rawContent !== "string") {
      lastErrorMessage = `Groq returned an empty message content on attempt ${attempts}.`;
      messages.push({
        role: "user",
        content: `Your previous response had empty content. Return ONLY a valid JSON object matching the schema with exactly ${request.questionCount} questions.`,
      });
      continue;
    }

    const cleanedJson = extractJsonString(rawContent);

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(cleanedJson);
    } catch (parseErr) {
      const parseReason =
        parseErr instanceof Error ? parseErr.message : String(parseErr);
      lastErrorMessage = `Malformed JSON on attempt ${attempts}: ${parseReason}`;
      console.warn(`[groq] ${lastErrorMessage}`);

      messages.push({ role: "assistant", content: rawContent });
      messages.push({
        role: "user",
        content: `Your previous output was NOT valid JSON (${parseReason}). Fix all syntax errors and return ONLY a single valid JSON object with exactly ${request.questionCount} questions in ${request.language}.`,
      });
      continue;
    }

    const normalized = normalizeQuizPayload(parsedJson);
    const validated = strictPayloadSchema.safeParse(normalized);

    if (!validated.success) {
      const formattedIssues = formatZodErrors(validated.error.issues);
      lastErrorMessage = `Schema validation failed on attempt ${attempts}:\n${formattedIssues}`;
      console.warn(`[groq] ${lastErrorMessage}`);

      messages.push({ role: "assistant", content: rawContent });
      messages.push({
        role: "user",
        content: `Your JSON failed schema validation with these issues:\n${formattedIssues}\n\nRegenerate the complete JSON object fixing every issue above. Ensure exactly ${request.questionCount} questions with sequential ids 1..${request.questionCount}, 4 distinct options (A, B, C, D), and all text in ${request.language}.`,
      });
      continue;
    }

    return {
      id: `quiz-${crypto.randomUUID()}`,
      title: validated.data.title,
      description: validated.data.description,
      topic: request.topic,
      difficulty: request.difficulty,
      language: request.language,
      questionCount: request.questionCount,
      generatedAt: new Date().toISOString(),
      source: "groq",
      model: activeModel,
      attempts,
      questions: validated.data.questions,
    };
  }

  throw new GroqApiError(
    `Failed to generate a schema-valid quiz after ${MAX_ATTEMPTS} attempts. Last error: ${lastErrorMessage}`,
    {
      status: 502,
      code: "GROQ_MALFORMED_OUTPUT",
      retryable: true,
    }
  );
}
