import type { OptionId, Quiz } from "./schema";

export type PerformanceTier =
  | "Expert"
  | "Proficient"
  | "Developing"
  | "Needs Focus";

export interface CategoryScore {
  category: string;
  correct: number;
  total: number;
  percentage: number;
  isWeakArea: boolean;
}

export interface QuestionEvaluation {
  questionId: number;
  category: string;
  selectedOptionId: OptionId | null;
  correctOptionId: OptionId;
  isCorrect: boolean;
}

export interface QuizEvaluation {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  tier: PerformanceTier;
  categoryBreakdown: CategoryScore[];
  weakAreas: CategoryScore[];
  questionResults: QuestionEvaluation[];
}

export function getPerformanceTier(percentage: number): PerformanceTier {
  if (percentage >= 90) return "Expert";
  if (percentage >= 70) return "Proficient";
  if (percentage >= 50) return "Developing";
  return "Needs Focus";
}

export function evaluateQuiz(
  quiz: Quiz,
  answers: Record<number, OptionId | undefined>
): QuizEvaluation {
  const categoryStats = new Map<string, { correct: number; total: number }>();
  const questionResults: QuestionEvaluation[] = [];
  let correctCount = 0;

  for (const q of quiz.questions) {
    const selected = answers[q.id] ?? null;
    const isCorrect = selected === q.correctOptionId;
    if (isCorrect) {
      correctCount += 1;
    }

    const existing = categoryStats.get(q.category) ?? { correct: 0, total: 0 };
    existing.total += 1;
    if (isCorrect) {
      existing.correct += 1;
    }
    categoryStats.set(q.category, existing);

    questionResults.push({
      questionId: q.id,
      category: q.category,
      selectedOptionId: selected,
      correctOptionId: q.correctOptionId,
      isCorrect,
    });
  }

  const totalQuestions = quiz.questions.length;
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const categoryBreakdown: CategoryScore[] = Array.from(
    categoryStats.entries()
  )
    .map(([category, stats]) => {
      const catPct = Math.round((stats.correct / stats.total) * 100);
      return {
        category,
        correct: stats.correct,
        total: stats.total,
        percentage: catPct,
        isWeakArea: catPct < 70,
      };
    })
    .sort((a, b) => a.percentage - b.percentage || a.category.localeCompare(b.category));

  const weakAreas = categoryBreakdown.filter((c) => c.isWeakArea);

  return {
    correctCount,
    totalQuestions,
    percentage,
    passed: percentage >= 70,
    tier: getPerformanceTier(percentage),
    categoryBreakdown,
    weakAreas,
    questionResults,
  };
}
