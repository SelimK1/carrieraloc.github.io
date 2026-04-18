import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { topic, numQuestions, difficulty, questionTypes } = await req.json();

  const systemPrompt = `You are a quiz generator. Return ONLY valid JSON with this exact structure: { "questions": [{ "id": 1, "question": "string", "type": "multiple_choice", "options": ["A","B","C","D"], "correctAnswer": "A", "explanation": "string" }] }. Generate ${numQuestions} ${difficulty} questions about "${topic}". Use types from: ${questionTypes.join(", ")}. For true_false omit options. For short_answer omit options and use a short 1-3 word correctAnswer.`;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "Carrierra",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct:free",
        messages: [{ role: "user", content: systemPrompt }],
        max_tokens: 2048,
      }),
    });

    const data = await res.json();
    const raw = data.choices?.[0]?.message?.content || "{}";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : { questions: [] };
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({ questions: [] }, { status: 500 });
  }
}
