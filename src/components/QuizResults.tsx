"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  PlusCircle,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { OptionId, Quiz } from "@/lib/schema";
import { evaluateQuiz } from "@/lib/scoring";
import { ExportBar } from "./ExportBar";

interface QuizResultsProps {
  quiz: Quiz;
  answers: Record<number, OptionId>;
  elapsedSeconds: number;
  onRetakeQuiz: () => void;
  onBuildAnother: () => void;
}

type ReviewFilter = "all" | "incorrect" | "correct";

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function QuizResults({
  quiz,
  answers,
  elapsedSeconds,
  onRetakeQuiz,
  onBuildAnother,
}: QuizResultsProps) {
  const [filter, setFilter] = useState<ReviewFilter>("all");

  const evaluation = useMemo(
    () => evaluateQuiz(quiz, answers),
    [quiz, answers]
  );

  const resultByQuestionId = useMemo(() => {
    return new Map(evaluation.questionResults.map((r) => [r.questionId, r]));
  }, [evaluation.questionResults]);

  const filteredQuestions = quiz.questions.filter((q) => {
    const res = resultByQuestionId.get(q.id);
    if (filter === "incorrect") return !res?.isCorrect;
    if (filter === "correct") return Boolean(res?.isCorrect);
    return true;
  });

  const incorrectCount =
    evaluation.totalQuestions - evaluation.correctCount;

  return (
    <div className="space-y-6">
      {/* Score Hero Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-5">
            <div
              className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-4 ${
                evaluation.passed
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-amber-400 bg-amber-50 text-amber-800"
              }`}
            >
              <span className="text-2xl font-extrabold leading-none">
                {evaluation.percentage}%
              </span>
              <span className="mt-1 text-[11px] font-bold uppercase tracking-wider">
                {evaluation.tier}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF2FC] px-2.5 py-0.5 text-xs font-bold text-[#254993]">
                  <Award className="h-3.5 w-3.5" />
                  {evaluation.correctCount} / {evaluation.totalQuestions} Correct
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(elapsedSeconds)}
                </span>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {quiz.title}
              </h1>
              <p className="text-sm text-slate-600">
                {evaluation.passed
                  ? "Passed 99 Group L&D readiness benchmark (≥ 70%). Review explanations below to reinforce key nuances."
                  : "Below the 70% readiness benchmark. Focus on the highlighted weak areas below and retake the assessment."}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={onRetakeQuiz}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#254993] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#1B3770]"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
            <button
              type="button"
              onClick={onBuildAnother}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <PlusCircle className="h-4 w-4" />
              New Quiz
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            HR &amp; L&amp;D Export
          </span>
          <ExportBar quiz={quiz} compact />
        </div>
      </section>

      {/* Category & Weak-Area Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Category &amp; Weak-Area Breakdown
            </h2>
            <p className="text-xs text-slate-500">
              Categories scoring below 70% are flagged as L&amp;D coaching
              priorities.
            </p>
          </div>
        </div>

        {evaluation.weakAreas.length > 0 ? (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">
                Priority Weak Areas (
                {evaluation.weakAreas.map((w) => w.category).join(", ")})
              </p>
              <p className="mt-0.5 text-xs text-amber-800 sm:text-sm">
                Recommend reviewing explanations for missed questions in these
                topics before client-facing assessments.
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">All Categories Mastered (≥ 70%)</p>
              <p className="mt-0.5 text-xs text-emerald-800 sm:text-sm">
                No weak areas detected across any tested Indonesian property
                domain category.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {evaluation.categoryBreakdown.map((cat) => (
            <div
              key={cat.category}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {cat.category}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                    cat.isWeakArea
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {cat.correct}/{cat.total} ({cat.percentage}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full transition-all ${
                    cat.isWeakArea ? "bg-amber-500" : "bg-[#254993]"
                  }`}
                  style={{ width: `${cat.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Answer Review */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-lg font-extrabold text-slate-900">
            Detailed Explanations &amp; Answer Key
          </h2>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
            {(
              [
                { id: "all", label: `All (${evaluation.totalQuestions})` },
                { id: "incorrect", label: `Incorrect (${incorrectCount})` },
                {
                  id: "correct",
                  label: `Correct (${evaluation.correctCount})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  filter === tab.id
                    ? "bg-[#254993] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No questions match this filter.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const res = resultByQuestionId.get(q.id);
            const isCorrect = Boolean(res?.isCorrect);
            const userSelected = res?.selectedOptionId ?? null;

            return (
              <article
                key={q.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs sm:p-6 ${
                  isCorrect ? "border-emerald-200" : "border-rose-200"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Q{q.id} · Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                        <XCircle className="h-3.5 w-3.5" />
                        Q{q.id} ·{" "}
                        {userSelected ? `Answered ${userSelected}` : "Unanswered"}
                      </span>
                    )}
                  </div>
                  <span className="rounded-full bg-[#EDF2FC] px-3 py-0.5 text-xs font-semibold text-[#254993]">
                    {q.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  {q.question}
                </h3>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt) => {
                    const isRightOption = opt.id === q.correctOptionId;
                    const isUserWrongChoice =
                      opt.id === userSelected && !isRightOption;

                    return (
                      <div
                        key={opt.id}
                        className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                          isRightOption
                            ? "border-emerald-300 bg-emerald-50/80 font-semibold text-emerald-950"
                            : isUserWrongChoice
                              ? "border-rose-300 bg-rose-50/80 text-rose-900"
                              : "border-slate-200 bg-slate-50/40 text-slate-600"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-extrabold ${
                            isRightOption
                              ? "bg-emerald-600 text-white"
                              : isUserWrongChoice
                                ? "bg-rose-600 text-white"
                                : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="flex-1 pt-0.5">{opt.text}</span>
                        {isRightOption && (
                          <span className="shrink-0 text-xs font-bold text-emerald-700">
                            Correct Answer
                          </span>
                        )}
                        {isUserWrongChoice && (
                          <span className="shrink-0 text-xs font-bold text-rose-700">
                            Your Choice
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-[#C7D6F5] bg-[#EDF2FC]/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#254993]">
                    99 Group L&amp;D Explanation
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800">
                    {q.explanation}
                  </p>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
