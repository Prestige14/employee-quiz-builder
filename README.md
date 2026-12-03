# 99 Group Employee Quiz Builder

An automated **Indonesian property industry quiz generator & L&D assessment studio** built for **99 Group** (**Rumah123** & **99.co Indonesia**) teams. Generate role-calibrated employee quizzes powered by **Groq (`openai/gpt-oss-120b`, replacing decommissioned `llama-3.3-70b-versatile`)** with strict Zod validation, automatic retry on malformed JSON, automatic model fallback on HTTP 404, built-in **Demo Mode**, interactive quiz taking, weak-area analytics, and HR-ready JSON/Markdown exports.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPrestige14%2F99group-employee-quiz-builder&env=GROQ_API_KEY&envDescription=Optional%20Groq%20API%20key%20for%20live%20Groq%20AI%20quiz%20generation.%20Leave%20empty%20to%20run%20in%20Demo%20Mode.)

---

## Core Features

1. **Quiz Generator Form (`#254993` Rumah123 / 99 Group Palette)**
   - Custom topic input + 3 quick preset chips:
     - `Top skills of a property agent in 2025`
     - `Property Market updates in Jakarta`
     - `KPR & Legalitas Properti: SHM, HGB, AJB, BPHTB`
   - Difficulty calibration (`Junior`, `Mid`, `Senior`), question count (`5–15`), and language (`English` / `Bahasa Indonesia`).
2. **Groq LLM Integration + Automatic Retry + Demo Mode**
   - Uses Groq REST API (`openai/gpt-oss-120b`, configurable via `GROQ_MODEL`) with `response_format: { type: "json_object" }`, `max_completion_tokens: 8192`, and `reasoning_effort: "low"`.
   - Automatically falls back to `openai/gpt-oss-20b` on HTTP 404 (`model_not_found`, e.g., following Groq's August 16, 2026 deprecation of `llama-3.3-70b-versatile`).
   - Loads canonical raw prompt templates directly from [`prompts/quiz_generator_prompt.md`](./prompts/quiz_generator_prompt.md).
   - Validates outputs with strict **Zod** schemas and automatically retries up to 3 attempts with corrective feedback if JSON syntax or schema/count validation fails.
   - Automatic **Demo Mode** fallback when `GROQ_API_KEY` is omitted so evaluators can test the complete UI immediately.
3. **Interactive Quiz Runner & Weak-Area Analytics**
   - Switch seamlessly between **Step-by-Step** (with question jump pills) and **Full List** modes.
   - Instant scoring, mastery tier (`Expert`, `Proficient`, `Developing`, `Needs Focus`), per-category accuracy bars, weak-area prioritization (`< 70%`), detailed explanation per question, and 1-click retake.
4. **HR / L&D Export & Sharing**
   - Download clean **JSON** or formatted **Markdown** (including metadata table, question sheet, and answer key with explanations), or copy Markdown directly to clipboard.

---

## Architecture

```mermaid
flowchart TD
    UI["Next.js Client UI<br/>(Form -> Runner -> Results)"] -->|"GET /api/config"| ConfigAPI["/api/config<br/>(Checks GROQ_API_KEY presence)"]
    UI -->|"POST /api/generate-quiz"| GenAPI["/api/generate-quiz<br/>(Zod Request Validation)"]

    GenAPI -->|"GROQ_API_KEY missing or forceDemo"| DemoEngine["Demo Mode Engine<br/>(src/lib/demo-quizzes.ts)<br/>Curated 99 Group EN/ID Bank"]
    GenAPI -->|"GROQ_API_KEY present"| PromptLoader["Prompt Loader<br/>(src/lib/prompts.ts)<br/>Reads prompts/quiz_generator_prompt.md"]

    PromptLoader --> GroqClient["Groq Client & Retry Loop<br/>(src/lib/groq.ts)<br/>openai/gpt-oss-120b + json_object"]
    GroqClient -->|"HTTPS POST"| GroqAPI["Groq Cloud API"]
    GroqAPI -->|"Raw JSON"| Validator{"JSON.parse +<br/>Zod Schema Check"}
    Validator -->|"Malformed JSON or<br/>Count/Schema Error (< 3x)"| GroqClient
    Validator -->|"Valid Quiz"| Response["Normalized Quiz JSON"]
    DemoEngine --> Response

    Response --> UI
    UI --> Scorer["Scoring & Weak-Area Engine<br/>(src/lib/scoring.ts)"]
    UI --> Exporter["JSON & Markdown Exporter<br/>(src/lib/export.ts)"]
```

---

## Repository Structure

```text
├── prompts/
│   └── quiz_generator_prompt.md   # Single source of truth for System & User prompts
├── samples/
│   ├── top-skills-property-agent-2025.json
│   ├── top-skills-property-agent-2025.md
│   ├── property-market-updates-jakarta.json
│   └── property-market-updates-jakarta.md
├── scripts/
│   └── generate-samples.ts        # Regenerates sample JSON + Markdown deliverables
├── src/
│   ├── app/
│   │   ├── api/config/route.ts    # Runtime status (never leaks API keys)
│   │   ├── api/generate-quiz/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ExportBar.tsx
│   │   ├── Header.tsx
│   │   ├── QuizGeneratorForm.tsx
│   │   ├── QuizResults.tsx
│   │   └── QuizRunner.tsx
│   └── lib/
│       ├── demo-bank/             # Curated EN & ID Indonesian property question banks
│       ├── demo-quizzes.ts
│       ├── export.ts
│       ├── groq.ts                # Groq API client + Zod validation + retry loop
│       ├── prompts.ts             # Parses prompts/quiz_generator_prompt.md at runtime
│       ├── schema.ts              # Zod request & response schemas
│       └── scoring.ts             # Score & category weak-area calculation
├── tests/                         # Vitest unit tests (prompts, Groq retry, demo, samples)
├── .env.example
└── next.config.ts                 # Includes prompts/quiz_generator_prompt.md in serverless trace
```

---

## Sample Outputs

Pre-generated sample quiz deliverables are stored in [`samples/`](./samples):

| Topic | Difficulty | Language | JSON | Markdown |
| :--- | :--- | :--- | :--- | :--- |
| Top skills of a property agent in 2025 | Mid (10 Qs) | English | [JSON](./samples/top-skills-property-agent-2025.json) | [Markdown](./samples/top-skills-property-agent-2025.md) |
| Property Market updates in Jakarta | Senior (10 Qs) | English | [JSON](./samples/property-market-updates-jakarta.json) | [Markdown](./samples/property-market-updates-jakarta.md) |

---

## Local Setup Guide

### Prerequisites
- **Node.js 20+** (tested on Node v24.11.1)
- **npm 10+**
- Optional: A free [Groq API Key](https://console.groq.com/keys) (if omitted, the app runs automatically in Demo Mode)

### 1. Install Dependencies
```bash
git clone https://github.com/Prestige14/99group-employee-quiz-builder.git
cd 99group-employee-quiz-builder
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```
Edit `.env.local` and optionally add your Groq key:
```env
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 4. Run Tests, Lint & Production Build
```bash
npm test          # Vitest unit tests (prompts, Groq retry/mocking, Demo Mode, samples)
npm run lint      # ESLint checks
npm run build     # Next.js TypeScript & production bundle verification
```

---

## 1-Click Vercel Deployment

1. Click the **Deploy with Vercel** button at the top of this README (or import `Prestige14/99group-employee-quiz-builder` in Vercel).
2. Add `GROQ_API_KEY` under **Environment Variables** (or leave blank to deploy in Demo Mode).
3. Deploy — `next.config.ts` already configures `outputFileTracingIncludes` so `prompts/quiz_generator_prompt.md` is packaged inside the `/api/generate-quiz` serverless function.
