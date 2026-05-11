import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["system", "user", "assistant"]),
        content: z.string().min(1),
      }),
    )
    .min(1),
});

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable: ${name}`);
  return v;
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const { messages } = bodySchema.parse(json);

    // Provider-agnostic, OpenAI-compatible chat endpoint defaults.
    // Configure these in Vercel / .env.local (do NOT hardcode secrets).
    const baseUrl =
      process.env.AI_API_BASE_URL ?? "https://api.z.ai/api/paas/v4";
    const apiKey = requiredEnv("AI_API_KEY");
    const model = process.env.AI_MODEL ?? "glm-5.1";

    const system = {
      role: "system" as const,
      content:
        "You are Musaib Lone, the developer of this portfolio website. Answer questions concisely and professionally. Focus on Danish's services (web development, web design, SEO, full-stack apps, server management) in Kashmir (Srinagar, Anantnag). If asked for contact, direct them to the contact section.",
    };

    const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
    const upstream = await fetch(`${normalizedBaseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [system, ...messages],
        temperature: 0.4,
      }),
    });

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      return NextResponse.json(
        {
          error: "Upstream AI request failed.",
          status: upstream.status,
          details: text.slice(0, 600),
        },
        { status: 502 },
      );
    }

    const data = (await upstream.json()) as any;
    const reply: string | undefined = data?.choices?.[0]?.message?.content;
    if (!reply) {
      return NextResponse.json(
        { error: "AI provider returned no message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "Bad request" },
      { status: 400 },
    );
  }
}

