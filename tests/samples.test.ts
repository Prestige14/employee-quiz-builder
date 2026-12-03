import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { QuizSchema } from "@/lib/schema";

const SAMPLE_BASES = [
  "top-skills-property-agent-2025",
  "property-market-updates-jakarta",
] as const;

describe("Saved sample quiz outputs (samples/)", () => {
  it.each(SAMPLE_BASES)(
    "validates %s.json against QuizSchema and verifies %s.md formatting",
    (baseName) => {
      const samplesDir = path.join(process.cwd(), "samples");
      const jsonPath = path.join(samplesDir, `${baseName}.json`);
      const mdPath = path.join(samplesDir, `${baseName}.md`);

      expect(fs.existsSync(jsonPath)).toBe(true);
      expect(fs.existsSync(mdPath)).toBe(true);

      const parsed = QuizSchema.parse(
        JSON.parse(fs.readFileSync(jsonPath, "utf-8"))
      );
      expect(parsed.questions).toHaveLength(10);

      const mdContent = fs.readFileSync(mdPath, "utf-8");
      expect(mdContent).toContain("## Questions");
      expect(mdContent).toContain("## Answer Key & Explanations");
      expect(mdContent).toContain(parsed.title);
    }
  );
});
