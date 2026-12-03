"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Globe,
  Layers,
  Loader2,
  Minus,
  Plus,
  Sparkles,
  TestTube2,
} from "lucide-react";
import {
  DIFFICULTIES,
  LANGUAGES,
  PRESET_TOPICS,
  type Difficulty,
  type Language,
  type Quiz,
} from "@/lib/schema";

interface QuizGeneratorFormProps {
  groqConfigured: boolean | null;
  model: string;
  onQuizGenerated: (quiz: Quiz) => void;
}

const DIFFICULTY_META: Record<
  Difficulty,
  { label: string; hint: string }
> = {
  Junior: {
    label: "Junior",
    hint: "Onboarding, core terms & SOPs",
  },
  Mid: {
    label: "Mid",
    hint: "Applied scenarios & client objections",
  },
  Senior: {
    label: "Senior",
    hint: "Market strategy, legal & yield edge cases",
  },
};

export function QuizGeneratorForm({
  groqConfigured,
  model,
  onQuizGenerated,
}: QuizGeneratorFormProps) {
  const [topic, setTopic] = useState<string>(PRESET_TOPICS[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>("Mid");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [language, setLanguage] = useState<Language>("English");
  const [forceDemo, setForceDemo] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [canFallbackDemo, setCanFallbackDemo] = useState<boolean>(false);

  const submitGenerate = async (overrideForceDemo?: boolean) => {
    const trimmedTopic = topic.trim();
    if (trimmedTopic.length < 3) {
      setErrorMsg("Please enter a quiz topic with at least 3 characters.");
      setCanFallbackDemo(false);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setCanFallbackDemo(false);

    try {
      const response = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: trimmedTopic,
          difficulty,
          questionCount,
          language,
          forceDemo: overrideForceDemo ?? forceDemo,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(
          data?.error ?? "Unable to generate quiz. Please try again."
        );
        setCanFallbackDemo(Boolean(data?.canFallbackToDemo));
        return;
      }

      onQuizGenerated(data as Quiz);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Network error while generating quiz."
      );
      setCanFallbackDemo(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitGenerate();
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#254993] via-[#214184] to-[#162D5E] p-6 text-white shadow-md sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-blue-50 backdrop-blur-xs">
            <BookOpen className="h-3.5 w-3.5" />
            99 Group &amp; Rumah123 L&amp;D Assessment Engine
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Build Indonesian Property Industry Quizzes in Seconds
          </h1>
          <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
            Generate structured, role-calibrated assessments on Indonesian real
            estate, KPR &amp; land legalities, Jakarta market trends, and modern
            proptech agent skills — ready for live testing or HR/L&amp;D export.
          </p>
        </div>
      </section>

      {/* Demo Mode Notice */}
      {groqConfigured === false && (
        <div className="flex items-start gap-3 rounded-xl border border-[#C7D6F5] bg-[#EDF2FC] px-4 py-3.5 text-sm text-[#1B3770]">
          <TestTube2 className="mt-0.5 h-5 w-5 shrink-0 text-[#254993]" />
          <div>
            <p className="font-semibold">
              Built-in Demo Mode Active (No GROQ_API_KEY detected)
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
              You can test the full quiz generation, interactive runner,
              weak-area analytics, and JSON/Markdown exports immediately using
              curated 99 Group / Rumah123 Indonesian property banks in English
              and Bahasa Indonesia. Add <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-xs">GROQ_API_KEY</code> in{" "}
              <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-xs">.env.local</code>{" "}
              to enable live <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-xs">{model}</code> generation.
            </p>
          </div>
        </div>
      )}

      {/* Generator Card */}
      <form
        onSubmit={handleFormSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <div className="space-y-6">
          {/* Topic Input + Preset Chips */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="quiz-topic"
                className="text-sm font-bold text-slate-900"
              >
                Quiz Topic
              </label>
              <span className="text-xs font-medium text-slate-400">
                {topic.length} / 200
              </span>
            </div>
            <input
              id="quiz-topic"
              type="text"
              value={topic}
              maxLength={200}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Top skills of a property agent in 2025, or KPR Syariah vs Konvensional"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-2xs transition placeholder:text-slate-400 focus:border-[#254993] focus:outline-none focus:ring-3 focus:ring-[#254993]/15 sm:text-base"
              disabled={isLoading}
            />

            <div className="mt-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick Presets
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_TOPICS.map((preset) => {
                  const isActive = topic.trim() === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      disabled={isLoading}
                      onClick={() => setTopic(preset)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "border-[#254993] bg-[#254993] text-white shadow-xs"
                          : "border-[#C7D6F5] bg-[#EDF2FC] text-[#254993] hover:border-[#254993] hover:bg-[#dfe8fa]"
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Difficulty Selector */}
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#254993]" />
              <span className="text-sm font-bold text-slate-900">
                Difficulty Calibration
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DIFFICULTIES.map((level) => {
                const selected = difficulty === level;
                const meta = DIFFICULTY_META[level];
                return (
                  <button
                    key={level}
                    type="button"
                    disabled={isLoading}
                    onClick={() => setDifficulty(level)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? "border-[#254993] bg-[#EDF2FC] ring-2 ring-[#254993]/20"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`text-sm font-bold ${
                          selected ? "text-[#254993]" : "text-slate-900"
                        }`}
                      >
                        {meta.label}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          selected ? "bg-[#254993]" : "bg-slate-200"
                        }`}
                      />
                    </div>
                    <span className="mt-1 text-xs text-slate-600">
                      {meta.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Count + Language Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Question Count */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="mb-3 flex items-center justify-between">
                <label
                  htmlFor="question-count"
                  className="text-sm font-bold text-slate-900"
                >
                  Question Count
                </label>
                <span className="rounded-lg bg-[#254993] px-2.5 py-1 text-xs font-bold text-white">
                  {questionCount} Questions
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease question count"
                  disabled={isLoading || questionCount <= 5}
                  onClick={() => setQuestionCount((c) => Math.max(5, c - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  id="question-count"
                  type="range"
                  min={5}
                  max={15}
                  step={1}
                  value={questionCount}
                  disabled={isLoading}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="brand-slider h-2 w-full cursor-pointer rounded-lg bg-slate-200"
                />
                <button
                  type="button"
                  aria-label="Increase question count"
                  disabled={isLoading || questionCount >= 15}
                  onClick={() => setQuestionCount((c) => Math.min(15, c + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
                <span>5 (Quick Check)</span>
                <span>10 (Standard)</span>
                <span>15 (Deep Exam)</span>
              </div>
            </div>

            {/* Language Selector */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#254993]" />
                <span className="text-sm font-bold text-slate-900">
                  Quiz Language
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {LANGUAGES.map((lang) => {
                  const selected = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      disabled={isLoading}
                      onClick={() => setLanguage(lang)}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                        selected
                          ? "border-[#254993] bg-[#254993] text-white shadow-xs"
                          : "border-slate-300 bg-white text-slate-700 hover:border-[#254993]/50"
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Indonesian property terms (SHM, HGB, AJB, BPHTB, KPR) stay
                authoritative in both languages.
              </p>
            </div>
          </div>

          {/* Optional Demo Preview Toggle when Groq Key is Present */}
          {groqConfigured === true && (
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm">
              <span className="font-medium text-slate-700">
                Preview using built-in Demo Mode instead of live Groq API
              </span>
              <input
                type="checkbox"
                checked={forceDemo}
                onChange={(e) => setForceDemo(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#254993]"
              />
            </label>
          )}

          {/* Error Display */}
          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div className="flex-1 space-y-2">
                  <p className="font-semibold">Generation Failed</p>
                  <p className="text-xs leading-relaxed text-rose-700 sm:text-sm">
                    {errorMsg}
                  </p>
                  {canFallbackDemo && (
                    <button
                      type="button"
                      onClick={() => void submitGenerate(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#254993] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1B3770]"
                    >
                      <TestTube2 className="h-3.5 w-3.5" />
                      Generate Using Demo Mode Instead
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              Validated with Zod strict JSON schema &amp; automatic malformed-JSON
              retry.
            </p>
            <button
              type="submit"
              disabled={isLoading || topic.trim().length < 3}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#254993] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1B3770] focus:outline-none focus:ring-4 focus:ring-[#254993]/25 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {groqConfigured && !forceDemo
                    ? `Generating with Groq (${model})...`
                    : "Preparing Quiz..."}
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Employee Quiz
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
