import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { question, subject, gradeLevel, helpType } = await req.json();

  const systemPrompt = `You are a patient, encouraging educational tutor. Help students understand concepts without just giving answers. Break down complex problems into simple steps. Use clear language appropriate for ${gradeLevel} students. Format responses with numbered steps when solving problems. Subject: ${subject}. Help type: ${helpType}.`;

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
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question },
        ],
        max_tokens: 1024,
      }),
    });

    const data = await res.json();
    const answer = data.choices?.[0]?.message?.content || "No response received.";
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: "Our AI tutor is taking a short break. Please try again in a moment." }, { status: 500 });
  }
}
