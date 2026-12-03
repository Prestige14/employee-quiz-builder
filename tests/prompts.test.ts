import { beforeEach, describe, expect, it } from "vitest";
import {
  clearPromptTemplateCache,
  getPromptTemplates,
  renderPromptTemplates,
} from "@/lib/prompts";

describe("Prompt templates (prompts/quiz_generator_prompt.md)", () => {
  beforeEach(() => {
    clearPromptTemplateCache();
  });

  it("loads both system and user prompt templates verbatim with required placeholders", () => {
    const { systemPromptTemplate, userPromptTemplate } = getPromptTemplates();

    expect(systemPromptTemplate).toContain("99 Group");
    expect(systemPromptTemplate).toContain("Rumah123");
    expect(systemPromptTemplate.toLowerCase()).toContain("json");
    expect(systemPromptTemplate).toContain("{{questionCount}}");
    expect(systemPromptTemplate).toContain("{{language}}");

    expect(userPromptTemplate).toContain("{{topic}}");
    expect(userPromptTemplate).toContain("{{difficulty}}");
    expect(userPromptTemplate).toContain("{{questionCount}}");
    expect(userPromptTemplate).toContain("{{language}}");
  });

  it("renders all placeholders cleanly with no unreplaced template variables", () => {
    const { systemPrompt, userPrompt } = renderPromptTemplates({
      topic: "KPR & Legalitas Properti: SHM, HGB, AJB, BPHTB",
      difficulty: "Senior",
      questionCount: 8,
      language: "Bahasa Indonesia",
    });

    expect(systemPrompt).not.toContain("{{");
    expect(userPrompt).not.toContain("{{");
    expect(userPrompt).toContain(
      "KPR & Legalitas Properti: SHM, HGB, AJB, BPHTB"
    );
    expect(userPrompt).toContain("Senior");
    expect(userPrompt).toContain("8");
    expect(userPrompt).toContain("Bahasa Indonesia");
  });
});
