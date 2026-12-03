import { z } from "zod";

export const DIFFICULTIES = ["Junior", "Mid", "Senior"] as const;
export const LANGUAGES = ["English", "Bahasa Indonesia"] as const;
export const OPTION_IDS = ["A", "B", "C", "D"] as const;

export const PRESET_TOPICS = [
  "Top skills of a property agent in 2025",
  "Property Market updates in Jakarta",
  "KPR & Legalitas Properti: SHM, HGB, AJB, BPHTB",
] as const;

export const DifficultySchema = z.enum(DIFFICULTIES);
export const LanguageSchema = z.enum(LANGUAGES);
export const OptionIdSchema = z.enum(OPTION_IDS);

export type Difficulty = z.infer<typeof DifficultySchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type OptionId = z.infer<typeof OptionIdSchema>;

export const GenerateQuizRequestSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, "Topic must be at least 3 characters.")
    .max(200, "Topic must be at most 200 characters."),
  difficulty: DifficultySchema,
  questionCount: z
    .number()
    .int("Question count must be a whole number.")
    .min(5, "Question count must be at least 5.")
    .max(15, "Question count must be at most 15."),
  language: LanguageSchema,
  forceDemo: z.boolean().optional().default(false),
});

export type GenerateQuizRequest = z.infer<typeof GenerateQuizRequestSchema>;
export type GenerateQuizInput = z.input<typeof GenerateQuizRequestSchema>;

export const QuizOptionSchema = z.object({
  id: OptionIdSchema,
  text: z.string().trim().min(1, "Option text cannot be empty."),
});

export type QuizOption = z.infer<typeof QuizOptionSchema>;

export const QuizQuestionSchema = z
  .object({
    id: z.number().int().positive(),
    question: z
      .string()
      .trim()
      .min(10, "Question text must be at least 10 characters."),
    category: z
      .string()
      .trim()
      .min(2, "Category must be at least 2 characters.")
      .max(60, "Category must be at most 60 characters."),
    options: z
      .array(QuizOptionSchema)
      .length(4, "Each question must have exactly 4 options (A, B, C, D)."),
    correctOptionId: OptionIdSchema,
    explanation: z
      .string()
      .trim()
      .min(20, "Explanation must be at least 20 characters."),
  })
  .superRefine((q, ctx) => {
    const ids = q.options.map((o) => o.id);
    if (
      ids[0] !== "A" ||
      ids[1] !== "B" ||
      ids[2] !== "C" ||
      ids[3] !== "D"
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["options"],
        message: "Options must be ordered strictly with IDs A, B, C, D.",
      });
    }

    const normalizedTexts = new Set(
      q.options.map((o) => o.text.trim().toLowerCase())
    );
    if (normalizedTexts.size !== 4) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["options"],
        message: "All 4 option texts must be distinct.",
      });
    }
  });

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const GeneratedQuizPayloadSchema = z.object({
  title: z.string().trim().min(3, "Quiz title must be at least 3 characters."),
  description: z
    .string()
    .trim()
    .min(10, "Quiz description must be at least 10 characters."),
  questions: z
    .array(QuizQuestionSchema)
    .min(5, "Quiz must contain at least 5 questions.")
    .max(15, "Quiz must contain at most 15 questions."),
});

export type GeneratedQuizPayload = z.infer<typeof GeneratedQuizPayloadSchema>;

export function createCountValidatedQuizPayloadSchema(expectedCount: number) {
  return GeneratedQuizPayloadSchema.superRefine((payload, ctx) => {
    if (payload.questions.length !== expectedCount) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["questions"],
        message: `Expected exactly ${expectedCount} questions, received ${payload.questions.length}.`,
      });
    }

    payload.questions.forEach((q, idx) => {
      if (q.id !== idx + 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["questions", idx, "id"],
          message: `Question at index ${idx} must have id ${idx + 1}, received ${q.id}.`,
        });
      }
    });
  });
}

export const QuizSourceSchema = z.enum(["groq", "demo"]);
export type QuizSource = z.infer<typeof QuizSourceSchema>;

export const QuizSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(3),
  description: z.string().min(10),
  topic: z.string().min(3),
  difficulty: DifficultySchema,
  language: LanguageSchema,
  questionCount: z.number().int().min(5).max(15),
  generatedAt: z.string().min(1),
  source: QuizSourceSchema,
  model: z.string().min(1),
  attempts: z.number().int().positive(),
  questions: z.array(QuizQuestionSchema).min(5).max(15),
});

export type Quiz = z.infer<typeof QuizSchema>;
