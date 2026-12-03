import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();
    if (!Array.isArray(messages) || messages.length === 0) return NextResponse.json({ message: "Please send a message." }, { status: 400 });
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ message: "Add OPENAI_API_KEY to the environment to enable the assistant." }, { status: 503 });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a concise, friendly website assistant. Give practical answers and ask a clarifying question when needed." },
        ...messages.slice(-12).map((message: { role: "user" | "assistant"; content: string }) => ({ role: message.role, content: message.content }))
      ]
    });
    return NextResponse.json({ message: completion.choices[0]?.message?.content ?? "I couldn't answer that." });
  } catch { return NextResponse.json({ message: "The assistant is temporarily unavailable." }, { status: 500 }); }
}
