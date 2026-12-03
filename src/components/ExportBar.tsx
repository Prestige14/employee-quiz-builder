"use client";

import { useState } from "react";
import { Check, Copy, Download, FileCode2, FileText } from "lucide-react";
import {
  formatQuizToJson,
  formatQuizToMarkdown,
  slugifyTopic,
} from "@/lib/export";
import type { Quiz } from "@/lib/schema";

interface ExportBarProps {
  quiz: Quiz;
  compact?: boolean;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ExportBar({ quiz, compact = false }: ExportBarProps) {
  const [copied, setCopied] = useState(false);

  const baseName = slugifyTopic(quiz.topic);

  const handleExportJson = () => {
    triggerDownload(
      `${baseName}-${quiz.difficulty.toLowerCase()}.json`,
      formatQuizToJson(quiz),
      "application/json"
    );
  };

  const handleExportMarkdown = () => {
    triggerDownload(
      `${baseName}-${quiz.difficulty.toLowerCase()}.md`,
      formatQuizToMarkdown(quiz),
      "text/markdown"
    );
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(formatQuizToMarkdown(quiz));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      handleExportMarkdown();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleExportJson}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 shadow-xs transition hover:border-[#254993]/40 hover:bg-[#EDF2FC] hover:text-[#254993] ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs sm:text-sm"
        }`}
      >
        <FileCode2 className="h-3.5 w-3.5" />
        Export JSON
      </button>

      <button
        type="button"
        onClick={handleExportMarkdown}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-700 shadow-xs transition hover:border-[#254993]/40 hover:bg-[#EDF2FC] hover:text-[#254993] ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs sm:text-sm"
        }`}
      >
        <Download className="h-3.5 w-3.5" />
        Export Markdown
      </button>

      <button
        type="button"
        onClick={handleCopyMarkdown}
        className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold shadow-xs transition ${
          copied
            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
            : "border-[#C7D6F5] bg-[#EDF2FC] text-[#254993] hover:bg-[#dfe8fa]"
        } ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs sm:text-sm"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copied Markdown!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <FileText className="hidden h-3.5 w-3.5 sm:inline" />
            Copy Markdown
          </>
        )}
      </button>
    </div>
  );
}
