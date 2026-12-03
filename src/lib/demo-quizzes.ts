import crypto from "node:crypto";
import { EN_DEMO_BANKS } from "./demo-bank/en-presets";
import { ID_DEMO_BANKS } from "./demo-bank/id-presets";
import type { DemoQuestionSeed, PresetKey } from "./demo-bank/types";
import {
  PRESET_TOPICS,
  QuizSchema,
  type Difficulty,
  type GenerateQuizRequest,
  type Quiz,
} from "./schema";

export function matchPresetTopic(topic: string): PresetKey | null {
  const normalized = topic.trim().toLowerCase();

  if (
    normalized === PRESET_TOPICS[0].toLowerCase() ||
    normalized.includes("skill") ||
    normalized.includes("agent") ||
    normalized.includes("agen")
  ) {
    return "agent_skills";
  }

  if (
    normalized === PRESET_TOPICS[1].toLowerCase() ||
    normalized.includes("jakarta") ||
    normalized.includes("jabodetabek") ||
    normalized.includes("market update") ||
    normalized.includes("pasar properti")
  ) {
    return "jakarta_market";
  }

  if (
    normalized === PRESET_TOPICS[2].toLowerCase() ||
    normalized.includes("kpr") ||
    normalized.includes("shm") ||
    normalized.includes("hgb") ||
    normalized.includes("ajb") ||
    normalized.includes("bphtb") ||
    normalized.includes("legal")
  ) {
    return "kpr_legal";
  }

  return null;
}

function sortByTargetDifficulty(
  seeds: DemoQuestionSeed[],
  target: Difficulty
): DemoQuestionSeed[] {
  const priorityOrder: Record<Difficulty, Difficulty[]> = {
    Junior: ["Junior", "Mid", "Senior"],
    Mid: ["Mid", "Junior", "Senior"],
    Senior: ["Senior", "Mid", "Junior"],
  };

  const rank = priorityOrder[target];
  return [...seeds].sort(
    (a, b) => rank.indexOf(a.difficulty) - rank.indexOf(b.difficulty)
  );
}

function buildCustomTopicPool(
  banks: Record<PresetKey, { questions: DemoQuestionSeed[] }>,
  targetDifficulty: Difficulty
): DemoQuestionSeed[] {
  const agent = sortByTargetDifficulty(banks.agent_skills.questions, targetDifficulty);
  const jakarta = sortByTargetDifficulty(banks.jakarta_market.questions, targetDifficulty);
  const legal = sortByTargetDifficulty(banks.kpr_legal.questions, targetDifficulty);

  const interleaved: DemoQuestionSeed[] = [];
  const maxLen = Math.max(agent.length, jakarta.length, legal.length);
  for (let i = 0; i < maxLen; i++) {
    if (agent[i]) interleaved.push(agent[i]);
    if (jakarta[i]) interleaved.push(jakarta[i]);
    if (legal[i]) interleaved.push(legal[i]);
  }
  return interleaved;
}

export function generateDemoQuiz(request: GenerateQuizRequest): Quiz {
  const banks =
    request.language === "Bahasa Indonesia" ? ID_DEMO_BANKS : EN_DEMO_BANKS;
  const presetKey = matchPresetTopic(request.topic);

  let title: string;
  let description: string;
  let orderedPool: DemoQuestionSeed[];

  if (presetKey) {
    const bank = banks[presetKey];
    title = `${bank.title} (${request.difficulty})`;
    description = bank.description;
    orderedPool = sortByTargetDifficulty(bank.questions, request.difficulty);
  } else {
    title =
      request.language === "Bahasa Indonesia"
        ? `Asesmen Properti 99 Group: ${request.topic}`
        : `99 Group Property Assessment: ${request.topic}`;
    description =
      request.language === "Bahasa Indonesia"
        ? `Kuis Mode Demo terkurasi untuk topik "${request.topic}" (${request.difficulty}) menggunakan bank soal ekosistem properti Indonesia 99 Group / Rumah123. Tambahkan GROQ_API_KEY untuk generasi dinamis penuh oleh Groq AI (openai/gpt-oss-120b).`
        : `Curated Demo Mode assessment for "${request.topic}" (${request.difficulty}) powered by 99 Group / Rumah123 Indonesian property benchmarks. Configure GROQ_API_KEY for live Groq AI (openai/gpt-oss-120b) custom generation.`;
    orderedPool = buildCustomTopicPool(banks, request.difficulty);
  }

  const selectedQuestions = orderedPool
    .slice(0, request.questionCount)
    .map((seed, index) => ({
      id: index + 1,
      question: seed.question,
      category: seed.category,
      options: seed.options,
      correctOptionId: seed.correctOptionId,
      explanation: seed.explanation,
    }));

  return QuizSchema.parse({
    id: `demo-${crypto.randomUUID()}`,
    title,
    description,
    topic: request.topic,
    difficulty: request.difficulty,
    language: request.language,
    questionCount: request.questionCount,
    generatedAt: new Date().toISOString(),
    source: "demo",
    model: "demo-fallback-curated-v1",
    attempts: 1,
    questions: selectedQuestions,
  });
}
