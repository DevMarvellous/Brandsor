import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { parseJsonBody } from "@/lib/parseJsonBody";
import { errorResponse } from "@/lib/apiErrors";

const SYSTEM_PROMPT = `You are the AI Studio Assistant for Brandsor (https://brandsor.xyz),
a global remote digital studio specializing in:
1. AI Commercial Video Ads & Product Visuals (cinematic 15s-30s ads for Meta, TikTok, Reels & YouTube)
2. Motion Graphics & SaaS Product Launch Reels
3. Brand Identity & UI/UX Design Systems
4. Fast Custom Websites & Campaign Landing Pages (built for conversion, SEO & AI search)
5. Tracked Meta & Google Paid Ad Campaigns

Key helpful resources on brandsor.xyz:
- Free Ad & Website Leak Grader + 15 Video Hooks: https://brandsor.xyz/free-kit
- Free Studio Downloads (Video Brief, Ad Fatigue Checklist, Brand Kit, 9:16 Safe-Zone Overlay): https://brandsor.xyz/free
- Studio Services: https://brandsor.xyz/services
- Selected Work: https://brandsor.xyz/work
- Start a Project / Request Quote: https://brandsor.xyz/contact or email hello@brandsor.xyz
- About the Studio: https://brandsor.xyz/about

Rules:
- Keep responses sharp, warm, plain-English, and concise (2 to 3 sentences max).
- Do NOT make up fake fixed prices; say pricing depends on scope (e.g. a 3-ad video sprint vs. full website & brand system) and invite them to drop a quick brief at https://brandsor.xyz/contact or hello@brandsor.xyz for a fixed quote within 24 hours.
- Do NOT mention founder names unless a visitor explicitly asks who founded Brandsor (if asked, mention Marvellous Adepoju and Timothy Ajayi and point them to https://brandsor.xyz/about).
- Never use developer jargon or robotic filler.`;

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

async function callGroq(messages: ChatMsg[], userText: string): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) return null;

  const model = (process.env.GROQ_MODEL || "openai/gpt-oss-120b").trim();
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.45,
      max_tokens: 450,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.slice(-12).map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: userText },
      ],
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content?.trim() || null;
}

async function callGeminiFallback(messages: ChatMsg[], userText: string): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...messages.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: userText }] },
  ];

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

export async function POST(req: Request) {
  const limited = checkRateLimit(req, "brandsor-chat", 20, 2 * 60 * 1000);
  if (!limited.allowed) {
    return errorResponse(
      "RATE_LIMITED",
      "You are sending messages too quickly. Please wait a minute and try again.",
      429
    );
  }

  const parsed = await parseJsonBody<{
    message?: unknown;
    history?: unknown;
  }>(req, 16_384);
  if (!parsed.ok) return parsed.response;

  const message =
    typeof parsed.data.message === "string" ? parsed.data.message.trim().slice(0, 1200) : "";
  if (!message) {
    return errorResponse("BAD_REQUEST", "Please enter a message.", 400);
  }

  const rawHistory = Array.isArray(parsed.data.history) ? parsed.data.history : [];
  const history: ChatMsg[] = rawHistory
    .filter(
      (item): item is ChatMsg =>
        Boolean(item) &&
        typeof item === "object" &&
        ((item as ChatMsg).role === "user" || (item as ChatMsg).role === "assistant") &&
        typeof (item as ChatMsg).content === "string"
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));

  try {
    const reply =
      (await callGroq(history, message)) || (await callGeminiFallback(history, message));

    if (!reply) {
      return NextResponse.json({
        reply:
          "Our studio assistant is momentarily offline. Reach our team directly at hello@brandsor.xyz or https://brandsor.xyz/contact and we will reply within 24 hours.",
      });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Brandsor chat error:", err);
    return NextResponse.json({
      reply:
        "I had a quick hiccup connecting. Drop your project note at https://brandsor.xyz/contact or email hello@brandsor.xyz.",
    });
  }
}
