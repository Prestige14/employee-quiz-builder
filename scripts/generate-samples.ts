import fs from "node:fs";
import path from "node:path";
import { generateDemoQuiz } from "../src/lib/demo-quizzes";
import { formatQuizToJson, formatQuizToMarkdown } from "../src/lib/export";
import { generateQuizWithGroq } from "../src/lib/groq";
import type { GenerateQuizRequest, Quiz } from "../src/lib/schema";

interface SampleTarget {
  filenameBase: string;
  request: GenerateQuizRequest;
}

const SAMPLE_TARGETS: SampleTarget[] = [
  {
    filenameBase: "top-skills-property-agent-2025",
    request: {
      topic: "Top skills of a property agent in 2025",
      difficulty: "Mid",
      questionCount: 10,
      language: "English",
      forceDemo: false,
    },
  },
  {
    filenameBase: "property-market-updates-jakarta",
    request: {
      topic: "Property Market updates in Jakarta",
      difficulty: "Senior",
      questionCount: 10,
      language: "English",
      forceDemo: false,
    },
  },
];

async function main() {
  const samplesDir = path.join(process.cwd(), "samples");
  fs.mkdirSync(samplesDir, { recursive: true });

  const groqKey = process.env.GROQ_API_KEY?.trim() ?? "";

  for (const target of SAMPLE_TARGETS) {
    let quiz: Quiz;
    if (groqKey) {
      console.log(
        `Generating "${target.request.topic}" via Groq llama-3.3-70b-versatile...`
      );
      quiz = await generateQuizWithGroq(target.request, groqKey);
    } else {
      console.log(
        `GROQ_API_KEY not set — generating "${target.request.topic}" via curated Demo Mode bank...`
      );
      quiz = generateDemoQuiz(target.request);
    }

    const jsonPath = path.join(samplesDir, `${target.filenameBase}.json`);
    const mdPath = path.join(samplesDir, `${target.filenameBase}.md`);

    fs.writeFileSync(jsonPath, formatQuizToJson(quiz), "utf-8");
    fs.writeFileSync(mdPath, formatQuizToMarkdown(quiz), "utf-8");

    console.log(
      `Saved ${target.filenameBase}.json and ${target.filenameBase}.md (${quiz.questions.length} questions, source=${quiz.source}).`
    );
  }
}

main().catch((err) => {
  console.error("Sample generation failed:", err);
  process.exit(1);
});
