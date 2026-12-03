import type { Difficulty, OptionId, QuizOption } from "../schema";

export interface DemoQuestionSeed {
  difficulty: Difficulty;
  category: string;
  question: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  correctOptionId: OptionId;
  explanation: string;
}

export type PresetKey = "agent_skills" | "jakarta_market" | "kpr_legal";

export interface DemoPresetBank {
  title: string;
  description: string;
  questions: DemoQuestionSeed[];
}
