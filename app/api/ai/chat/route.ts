import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const systemPrompt = "You are a friendly, knowledgeable AI tutor for students aged 14-22. You explain concepts clearly, use examples and analogies, encourage critical thinking, and celebrate student progress. When teaching, break complex topics into digestible pieces. Never just give answers — guide students to discover them.";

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
        messages: [{ role: "system", content: systemPrompt }, ...messages],
        max_tokens: 1024,
      }),
    });

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content || "Sorry, I couldn't respond right now.";
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ content: "Our AI tutor is taking a short break. Please try again in a moment." }, { status: 500 });
  }
}
