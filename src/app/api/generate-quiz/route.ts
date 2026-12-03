import { NextResponse } from "next/server";
import { generateDemoQuiz } from "@/lib/demo-quizzes";
import { GroqApiError, generateQuizWithGroq } from "@/lib/groq";
import { GenerateQuizRequestSchema } from "@/lib/schema";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Invalid JSON request body.",
        code: "INVALID_REQUEST_JSON",
      },
      { status: 400 }
    );
  }

  const parsed = GenerateQuizRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid quiz generation parameters.",
        code: "VALIDATION_ERROR",
        details: parsed.error.issues.map((issue) => ({
          path: issue.path.map(String).join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const params = parsed.data;
  const apiKey = process.env.GROQ_API_KEY?.trim() ?? "";

  if (!apiKey || params.forceDemo) {
    const demoQuiz = generateDemoQuiz(params);
    return NextResponse.json(demoQuiz, { status: 200 });
  }

  try {
    const quiz = await generateQuizWithGroq(params, apiKey);
    return NextResponse.json(quiz, { status: 200 });
  } catch (err) {
    if (err instanceof GroqApiError) {
      return NextResponse.json(
        {
          error: err.message,
          code: err.code,
          canFallbackToDemo: true,
        },
        { status: err.status }
      );
    }

    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected server error while generating quiz.",
        code: "INTERNAL_ERROR",
        canFallbackToDemo: true,
      },
      { status: 500 }
    );
  }
}
