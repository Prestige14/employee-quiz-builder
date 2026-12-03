"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { QuizGeneratorForm } from "@/components/QuizGeneratorForm";
import { QuizResults } from "@/components/QuizResults";
import { QuizRunner } from "@/components/QuizRunner";
import type { OptionId, Quiz } from "@/lib/schema";

type AppView = "builder" | "runner" | "results";

export default function HomePage() {
  const [groqConfigured, setGroqConfigured] = useState<boolean | null>(null);
  const [modelName, setModelName] = useState<string>("openai/gpt-oss-120b");

  const [view, setView] = useState<AppView>("builder");
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, OptionId>>({});
  const [startedAtMs, setStartedAtMs] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  useEffect(() => {
    let active = true;
    fetch("/api/config")
      .then((res) => res.json())
      .then((data: { groqConfigured?: boolean; model?: string }) => {
        if (!active) return;
        setGroqConfigured(Boolean(data.groqConfigured));
        if (data.model) setModelName(data.model);
      })
      .catch(() => {
        if (!active) return;
        setGroqConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleQuizGenerated = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setAnswers({});
    setStartedAtMs(Date.now());
    setElapsedSeconds(0);
    setView("runner");
    scrollTop();
  };

  const handleSelectAnswer = (questionId: number, optionId: OptionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleFinishQuiz = () => {
    const duration =
      startedAtMs > 0
        ? Math.max(1, Math.round((Date.now() - startedAtMs) / 1000))
        : 1;
    setElapsedSeconds(duration);
    setView("results");
    scrollTop();
  };

  const handleRetakeQuiz = () => {
    setAnswers({});
    setStartedAtMs(Date.now());
    setElapsedSeconds(0);
    setView("runner");
    scrollTop();
  };

  const handleResetHome = () => {
    setView("builder");
    scrollTop();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        groqConfigured={groqConfigured}
        model={modelName}
        onResetHome={handleResetHome}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {view === "builder" && (
          <QuizGeneratorForm
            groqConfigured={groqConfigured}
            model={modelName}
            onQuizGenerated={handleQuizGenerated}
          />
        )}

        {view === "runner" && activeQuiz && (
          <QuizRunner
            quiz={activeQuiz}
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
            onFinishQuiz={handleFinishQuiz}
            onStartNewQuiz={handleResetHome}
          />
        )}

        {view === "results" && activeQuiz && (
          <QuizResults
            quiz={activeQuiz}
            answers={answers}
            elapsedSeconds={elapsedSeconds}
            onRetakeQuiz={handleRetakeQuiz}
            onBuildAnother={handleResetHome}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        99 Group Employee Quiz Builder · Rumah123 Indonesian Property L&amp;D
        Toolkit
      </footer>
    </div>
  );
}
