import fs from "node:fs";
import path from "node:path";
import type { Difficulty, Language } from "./schema";

export interface PromptTemplates {
  systemPromptTemplate: string;
  userPromptTemplate: string;
}

export interface RenderedPrompts {
  systemPrompt: string;
  userPrompt: string;
}

const PROMPT_FILE_PATH = path.join(
  process.cwd(),
  "prompts",
  "quiz_generator_prompt.md"
);

const SYSTEM_START = "<!-- SYSTEM_PROMPT_START -->";
const SYSTEM_END = "<!-- SYSTEM_PROMPT_END -->";
const USER_START = "<!-- USER_PROMPT_START -->";
const USER_END = "<!-- USER_PROMPT_END -->";

let cachedTemplates: PromptTemplates | null = null;

function extractSection(
  source: string,
  startMarker: string,
  endMarker: string,
  label: string
): string {
  const startRegex = new RegExp(`^${startMarker}\\s*$`, "m");
  const endRegex = new RegExp(`^${endMarker}\\s*$`, "m");

  const startMatch = startRegex.exec(source);
  const endMatch = endRegex.exec(source);

  if (
    !startMatch ||
    !endMatch ||
    endMatch.index <= startMatch.index + startMatch[0].length
  ) {
    throw new Error(
      `Failed to locate ${label} markers (${startMarker} ... ${endMarker}) in prompts/quiz_generator_prompt.md`
    );
  }

  const content = source
    .slice(startMatch.index + startMatch[0].length, endMatch.index)
    .trim();

  if (!content) {
    throw new Error(
      `${label} section in prompts/quiz_generator_prompt.md is empty.`
    );
  }

  return content;
}

export function getPromptTemplates(): PromptTemplates {
  if (cachedTemplates) {
    return cachedTemplates;
  }

  const rawMarkdown = fs.readFileSync(PROMPT_FILE_PATH, "utf-8");

  const systemPromptTemplate = extractSection(
    rawMarkdown,
    SYSTEM_START,
    SYSTEM_END,
    "System Prompt"
  );
  const userPromptTemplate = extractSection(
    rawMarkdown,
    USER_START,
    USER_END,
    "User Prompt"
  );

  cachedTemplates = {
    systemPromptTemplate,
    userPromptTemplate,
  };

  return cachedTemplates;
}

export function clearPromptTemplateCache(): void {
  cachedTemplates = null;
}

function applyPlaceholders(
  template: string,
  vars: {
    topic: string;
    difficulty: Difficulty;
    questionCount: number;
    language: Language;
  }
): string {
  return template
    .replaceAll("{{topic}}", vars.topic)
    .replaceAll("{{difficulty}}", vars.difficulty)
    .replaceAll("{{questionCount}}", String(vars.questionCount))
    .replaceAll("{{language}}", vars.language);
}

export function renderPromptTemplates(vars: {
  topic: string;
  difficulty: Difficulty;
  questionCount: number;
  language: Language;
}): RenderedPrompts {
  const { systemPromptTemplate, userPromptTemplate } = getPromptTemplates();

  return {
    systemPrompt: applyPlaceholders(systemPromptTemplate, vars),
    userPrompt: applyPlaceholders(userPromptTemplate, vars),
  };
}
