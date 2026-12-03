import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_GROQ_MODEL,
  GROQ_API_URL,
  GROQ_MODEL,
  GroqApiError,
  extractJsonString,
  generateQuizWithGroq,
} from "@/lib/groq";
import type { GenerateQuizRequest } from "@/lib/schema";

function makeValidPayload(count: number) {
  return {
    title: "Jakarta Property Market Assessment",
    description:
      "Evaluates 99 Group employees on Jakarta submarket demand, TOD trends, and KPR drivers.",
    questions: Array.from({ length: count }, (_, idx) => ({
      id: idx + 1,
      question: `Sample Jakarta real estate question number ${idx + 1} regarding KPR and SHM?`,
      category: idx % 2 === 0 ? "Jakarta Market" : "Legal & KPR",
      options: [
        { id: "A", text: `First distinct option for Q${idx + 1}` },
        { id: "B", text: `Second distinct option for Q${idx + 1}` },
        { id: "C", text: `Third distinct option for Q${idx + 1}` },
        { id: "D", text: `Fourth distinct option for Q${idx + 1}` },
      ],
      correctOptionId: (["A", "B", "C", "D"] as const)[idx % 4],
      explanation: `Detailed Indonesian property explanation for question ${idx + 1} clarifying why the answer is accurate.`,
    })),
  };
}

const SAMPLE_REQUEST: GenerateQuizRequest = {
  topic: "Property Market updates in Jakarta",
  difficulty: "Mid",
  questionCount: 5,
  language: "English",
  forceDemo: false,
};

function makeGroqResponse(content: string, status = 200): Response {
  return new Response(
    JSON.stringify({
      choices: [{ message: { content } }],
    }),
    {
      status,
      headers: { "Content-Type": "application/json" },
    }
  );
}

describe("Groq quiz generation & automatic retry", () => {
  it("strips accidental <think> blocks and markdown code fences in extractJsonString", () => {
    const raw = '<think>planning json...</think>\n```json\n{"title": "Test"}\n```';
    expect(extractJsonString(raw)).toBe('{"title": "Test"}');
  });

  it("sends openai/gpt-oss-120b + max_completion_tokens + reasoning_effort + json_object and succeeds on attempt 1", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(makeGroqResponse(JSON.stringify(makeValidPayload(5))));

    const quiz = await generateQuizWithGroq(SAMPLE_REQUEST, "gsk_test_key", {
      fetchFn: fetchMock,
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(GROQ_API_URL);

    const parsedBody = JSON.parse(String(init?.body));
    expect(parsedBody.model).toBe(DEFAULT_GROQ_MODEL);
    expect(parsedBody.model).toBe(GROQ_MODEL);
    expect(parsedBody.max_completion_tokens).toBe(8192);
    expect(parsedBody.reasoning_effort).toBe("low");
    expect(parsedBody.response_format).toEqual({ type: "json_object" });

    expect(quiz.source).toBe("groq");
    expect(quiz.model).toBe("openai/gpt-oss-120b");
    expect(quiz.attempts).toBe(1);
    expect(quiz.questions).toHaveLength(5);
  });

  it("automatically falls back to active Groq model when primary model returns 404", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: {
              message:
                "The model `llama-3.3-70b-versatile` does not exist or you do not have access to it.",
              code: "model_not_found",
            },
          }),
          { status: 404, headers: { "Content-Type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(makeGroqResponse(JSON.stringify(makeValidPayload(5))));

    const quiz = await generateQuizWithGroq(SAMPLE_REQUEST, "gsk_test_key", {
      fetchFn: fetchMock,
      model: "llama-3.3-70b-versatile",
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const firstBody = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    const secondBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));

    expect(firstBody.model).toBe("llama-3.3-70b-versatile");
    expect(secondBody.model).toBe("openai/gpt-oss-120b");
    expect(quiz.model).toBe("openai/gpt-oss-120b");
    expect(quiz.attempts).toBe(1);
    expect(quiz.questions).toHaveLength(5);
  });

  it("automatically retries on malformed JSON and succeeds on attempt 2", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(makeGroqResponse('{"title": "Broken JSON", "questions": ['))
      .mockResolvedValueOnce(makeGroqResponse(JSON.stringify(makeValidPayload(5))));

    const quiz = await generateQuizWithGroq(SAMPLE_REQUEST, "gsk_test_key", {
      fetchFn: fetchMock,
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(quiz.attempts).toBe(2);
    expect(quiz.questions).toHaveLength(5);

    const secondBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    const lastUserMessage = secondBody.messages[secondBody.messages.length - 1];
    expect(lastUserMessage.role).toBe("user");
    expect(lastUserMessage.content).toContain("NOT valid JSON");
  });

  it("automatically retries on Zod schema/count mismatch and succeeds on attempt 2", async () => {
    const wrongCountPayload = makeValidPayload(3); // Expected 5, returned 3
    const validPayload = makeValidPayload(5);

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(makeGroqResponse(JSON.stringify(wrongCountPayload)))
      .mockResolvedValueOnce(makeGroqResponse(JSON.stringify(validPayload)));

    const quiz = await generateQuizWithGroq(SAMPLE_REQUEST, "gsk_test_key", {
      fetchFn: fetchMock,
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(quiz.attempts).toBe(2);
    expect(quiz.questions).toHaveLength(5);

    const secondBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    const lastUserMessage = secondBody.messages[secondBody.messages.length - 1];
    expect(lastUserMessage.content).toContain("schema validation");
  });

  it("throws GroqApiError after 3 consecutive malformed outputs", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockImplementation(async () => makeGroqResponse("{not-valid-json"));

    await expect(
      generateQuizWithGroq(SAMPLE_REQUEST, "gsk_test_key", {
        fetchFn: fetchMock,
      })
    ).rejects.toThrowError(GroqApiError);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("fails immediately without retrying on 401 unauthorized key", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: { message: "Invalid API Key" } }),
        { status: 401 }
      )
    );

    await expect(
      generateQuizWithGroq(SAMPLE_REQUEST, "gsk_bad_key", {
        fetchFn: fetchMock,
      })
    ).rejects.toMatchObject({ status: 401, code: "INVALID_GROQ_KEY" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
