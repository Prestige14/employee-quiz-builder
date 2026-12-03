"use client";

import { Building2, Sparkles, TestTube2 } from "lucide-react";

interface HeaderProps {
  groqConfigured: boolean | null;
  model: string;
  onResetHome?: () => void;
}

export function Header({ groqConfigured, model, onResetHome }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#254993] text-white shadow-sm transition-transform group-hover:scale-[1.03]">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                99 Group Employee Quiz Builder
              </span>
              <span className="hidden rounded-md bg-[#EDF2FC] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#254993] sm:inline-block">
                Rumah123 L&amp;D
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Indonesian Property Knowledge &amp; Certification Studio
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {groqConfigured === null ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              Checking runtime...
            </span>
          ) : groqConfigured ? (
            <span
              title={`Connected to Groq (${model})`}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Groq AI Live ({model})
            </span>
          ) : (
            <span
              title="GROQ_API_KEY not set — Demo Mode active"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D6F5] bg-[#EDF2FC] px-3 py-1 text-xs font-semibold text-[#254993]"
            >
              <TestTube2 className="h-3.5 w-3.5" />
              Demo Mode Active
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
