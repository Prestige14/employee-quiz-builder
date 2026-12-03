"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  StepForward,
} from "lucide-react";
import type { OptionId, Quiz } from "@/lib/schema";
import { ExportBar } from "./ExportBar";

interface QuizRunnerProps {
  quiz: Quiz;
  answers: Record<number, OptionId>;
  onSelectAnswer: (questionId: number, optionId: OptionId) => void;
  onFinishQuiz: () => void;
  onStartNewQuiz: () => void;
}

type RunnerMode = "step" | "list";

export function QuizRunner({
  quiz,
  answers,
  onSelectAnswer,
  onFinishQuiz,
  onStartNewQuiz,
}: QuizRunnerProps) {
  const [mode, setMode] = useState<RunnerMode>("step");
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const total = quiz.questions.length;
  const answeredCount = quiz.questions.filter((q) => Boolean(answers[q.id])).length;
  const unansweredIds = quiz.questions
    .filter((q) => !answers[q.id])
    .map((q) => q.id);
  const progressPct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
  const activeQuestion = quiz.questions[currentIndex] ?? quiz.questions[0];

  return (
    <div className="space-y-5">
      {/* Quiz Overview + Export Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EDF2FC] px-2.5 py-0.5 text-xs font-bold text-[#254993]">
                {quiz.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {quiz.language}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {total} Questions
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  quiz.source === "groq"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {quiz.source === "groq"
                  ? `Groq (${quiz.model})`
                  : "Demo Mode"}
              </span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {quiz.title}
            </h1>
            <p className="max-w-3xl text-sm text-slate-600">
              {quiz.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <ExportBar quiz={quiz} compact />
            <button
              type="button"
              onClick={onStartNewQuiz}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#254993]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Configure a Different Quiz
            </button>
          </div>
        </div>

        {/* Mode Switcher + Progress */}
        <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setMode("step")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                mode === "step"
                  ? "bg-[#254993] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <StepForward className="h-3.5 w-3.5" />
              Step-by-Step
            </button>
            <button
              type="button"
              onClick={() => setMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                mode === "list"
                  ? "bg-[#254993] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Full List
            </button>
          </div>

          <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#254993] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="shrink-0 text-xs font-bold text-slate-700">
              {answeredCount} / {total} answered
            </span>
          </div>
        </div>

        {/* Question Jump Pills */}
        {mode === "step" && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {quiz.questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to question ${q.id}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition ${
                    isCurrent
                      ? "bg-[#254993] text-white ring-2 ring-[#254993]/25"
                      : isAnswered
                        ? "border border-[#C7D6F5] bg-[#EDF2FC] text-[#254993]"
                        : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Step-by-Step Mode */}
      {mode === "step" && activeQuestion && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Question {activeQuestion.id} of {total}
            </span>
            <span className="rounded-full bg-[#EDF2FC] px-3 py-1 text-xs font-semibold text-[#254993]">
              {activeQuestion.category}
            </span>
          </div>

          <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
            {activeQuestion.question}
          </h2>

          <div className="mt-5 space-y-3">
            {activeQuestion.options.map((opt) => {
              const selected = answers[activeQuestion.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectAnswer(activeQuestion.id, opt.id)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition ${
                    selected
                      ? "border-[#254993] bg-[#EDF2FC] ring-2 ring-[#254993]/15"
                      : "border-slate-200 bg-white hover:border-[#254993]/40 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                      selected
                        ? "bg-[#254993] text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span
                    className={`pt-0.5 text-sm leading-relaxed sm:text-base ${
                      selected ? "font-semibold text-slate-900" : "text-slate-700"
                    }`}
                  >
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step Navigation Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="flex items-center gap-2.5">
              {currentIndex < total - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(total - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#254993] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1B3770]"
                >
                  Next Question
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}

              {(currentIndex === total - 1 || answeredCount === total) && (
                <button
                  type="button"
                  onClick={onFinishQuiz}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Submit &amp; View Score
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full List Mode */}
      {mode === "list" && (
        <div className="space-y-4">
          {quiz.questions.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Question {q.id} of {total}
                </span>
                <span className="rounded-full bg-[#EDF2FC] px-3 py-0.5 text-xs font-semibold text-[#254993]">
                  {q.category}
                </span>
              </div>

              <h3 className="text-base font-bold leading-snug text-slate-900">
                {q.question}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, opt.id)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? "border-[#254993] bg-[#EDF2FC] ring-2 ring-[#254993]/15"
                          : "border-slate-200 bg-white hover:border-[#254993]/40 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-extrabold ${
                          selected
                            ? "bg-[#254993] text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {opt.id}
                      </span>
                      <span
                        className={`text-sm leading-relaxed ${
                          selected
                            ? "font-semibold text-slate-900"
                            : "text-slate-700"
                        }`}
                      >
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sticky Submit Bar */}
          <div className="sticky bottom-4 z-20 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#C7D6F5] bg-white/95 p-4 shadow-lg backdrop-blur-xs sm:flex-row">
            <div className="text-xs text-slate-600 sm:text-sm">
              {unansweredIds.length === 0 ? (
                <span className="font-semibold text-emerald-700">
                  All {total} questions answered — ready to grade!
                </span>
              ) : (
                <span>
                  <strong className="text-slate-900">
                    {unansweredIds.length}
                  </strong>{" "}
                  unanswered (Q{unansweredIds.slice(0, 5).join(", Q")}
                  {unansweredIds.length > 5 ? "..." : ""}) — you can still submit
                  anytime.
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onFinishQuiz}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#254993] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#1B3770] sm:w-auto"
            >
              <CheckCircle2 className="h-4 w-4" />
              Submit &amp; Grade Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
