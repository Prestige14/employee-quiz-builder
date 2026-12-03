import { NextResponse, connection } from "next/server";
import { getConfiguredGroqModel } from "@/lib/groq";

export async function GET() {
  await connection();
  const groqConfigured = Boolean(process.env.GROQ_API_KEY?.trim());
  return NextResponse.json({
    groqConfigured,
    model: getConfiguredGroqModel(),
  });
}
