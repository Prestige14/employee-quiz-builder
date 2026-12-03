import type { Quiz } from "./schema";

export function slugifyTopic(topic: string): string {
  const slug = topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "property-quiz";
}

export function formatQuizToJson(quiz: Quiz): string {
  return `${JSON.stringify(quiz, null, 2)}\n`;
}

export function formatQuizToMarkdown(quiz: Quiz): string {
  const sourceLabel =
    quiz.source === "groq"
      ? `Groq AI (${quiz.model})`
      : `Built-in Demo Mode (${quiz.model})`;

  const lines: string[] = [
    `# ${quiz.title}`,
    "",
    `| Metadata | Value |`,
    `| :--- | :--- |`,
    `| **Topic** | ${quiz.topic} |`,
    `| **Difficulty** | ${quiz.difficulty} |`,
    `| **Language** | ${quiz.language} |`,
    `| **Question Count** | ${quiz.questionCount} |`,
    `| **Generator** | ${sourceLabel} |`,
    `| **Generated At** | ${quiz.generatedAt} |`,
    "",
    quiz.description,
    "",
    "---",
    "",
    "## Questions",
    "",
  ];

  for (const q of quiz.questions) {
    lines.push(`### ${q.id}. ${q.question}`);
    lines.push("");
    lines.push(`*Category: ${q.category}*`);
    lines.push("");
    for (const opt of q.options) {
      lines.push(`- **${opt.id}.** ${opt.text}`);
    }
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## Answer Key & Explanations");
  lines.push("");

  for (const q of quiz.questions) {
    const correctOption = q.options.find((o) => o.id === q.correctOptionId);
    const correctText = correctOption ? ` — ${correctOption.text}` : "";
    lines.push(`### Question ${q.id}: **${q.correctOptionId}**${correctText}`);
    lines.push("");
    lines.push(`- **Category:** ${q.category}`);
    lines.push(`- **Explanation:** ${q.explanation}`);
    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}
