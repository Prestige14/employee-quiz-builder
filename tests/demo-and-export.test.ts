import { describe, expect, it } from "vitest";
import { generateDemoQuiz } from "@/lib/demo-quizzes";
import { formatQuizToJson, formatQuizToMarkdown, slugifyTopic } from "@/lib/export";
import { PRESET_TOPICS, QuizSchema, type OptionId } from "@/lib/schema";
import { evaluateQuiz } from "@/lib/scoring";

describe("Demo mode, scoring, and export helpers", () => {
  it("generates schema-valid quizzes for all 3 presets in both English and Bahasa Indonesia", () => {
    for (const topic of PRESET_TOPICS) {
      for (const language of ["English", "Bahasa Indonesia"] as const) {
        const quiz = generateDemoQuiz({
          topic,
          difficulty: "Mid",
          questionCount: 10,
          language,
          forceDemo: true,
        });

        expect(() => QuizSchema.parse(quiz)).not.toThrow();
        expect(quiz.source).toBe("demo");
        expect(quiz.questions).toHaveLength(10);
        expect(quiz.language).toBe(language);
      }
    }
  });

  it("supports min (5) and max (15) question counts and custom topics", () => {
    const shortQuiz = generateDemoQuiz({
      topic: "PropTech CRM Funnel Metrics",
      difficulty: "Junior",
      questionCount: 5,
      language: "English",
      forceDemo: true,
    });
    expect(shortQuiz.questions).toHaveLength(5);

    const longQuiz = generateDemoQuiz({
      topic: "Strategi Pemasaran Apartemen TOD Jabodetabek",
      difficulty: "Senior",
      questionCount: 15,
      language: "Bahasa Indonesia",
      forceDemo: true,
    });
    expect(longQuiz.questions).toHaveLength(15);
    expect(longQuiz.questions[14].id).toBe(15);
  });

  it("computes accurate scores and identifies weak-area categories (< 70%)", () => {
    const quiz = generateDemoQuiz({
      topic: PRESET_TOPICS[2],
      difficulty: "Mid",
      questionCount: 8,
      language: "English",
      forceDemo: true,
    });

    const firstCategory = quiz.questions[0].category;
    const answers: Record<number, OptionId> = {};

    for (const q of quiz.questions) {
      if (q.category === firstCategory) {
        // Deliberately select an incorrect option for firstCategory
        const wrong = q.options.find((o) => o.id !== q.correctOptionId)!;
        answers[q.id] = wrong.id;
      } else {
        answers[q.id] = q.correctOptionId;
      }
    }

    const result = evaluateQuiz(quiz, answers);
    expect(result.totalQuestions).toBe(8);
    expect(result.weakAreas.some((w) => w.category === firstCategory)).toBe(
      true
    );
    expect(
      result.weakAreas.find((w) => w.category === firstCategory)?.percentage
    ).toBe(0);
  });

  it("formats clean JSON and HR/L&D Markdown exports", () => {
    const quiz = generateDemoQuiz({
      topic: PRESET_TOPICS[0],
      difficulty: "Junior",
      questionCount: 5,
      language: "English",
      forceDemo: true,
    });

    const jsonOut = formatQuizToJson(quiz);
    expect(() => QuizSchema.parse(JSON.parse(jsonOut))).not.toThrow();

    const mdOut = formatQuizToMarkdown(quiz);
    expect(mdOut).toContain(`# ${quiz.title}`);
    expect(mdOut).toContain("## Questions");
    expect(mdOut).toContain("## Answer Key & Explanations");
    expect(slugifyTopic(PRESET_TOPICS[0])).toBe(
      "top-skills-of-a-property-agent-in-2025"
    );
  });
});
