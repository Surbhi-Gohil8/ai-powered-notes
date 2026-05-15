import type { AISummaryResponse } from "@/types";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

function getGroqConfig() {
  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
  return { apiKey, model };
}

async function callGroq(
  systemPrompt: string,
  userPrompt: string
): Promise<string | null> {
  const { apiKey, model } = getGroqConfig();
  if (!apiKey) return null;

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
    }),
  });

  if (!response.ok) {
    console.error("Groq API error:", await response.text());
    return null;
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? null;
}

function extractFromContent(content: string): AISummaryResponse {
  const lines = content
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const firstLine = lines[0] ?? "Untitled note";
  const summary =
    content.length > 200
      ? `${content.slice(0, 197)}...`
      : content || "Empty note with no content yet.";

  const actionItems = lines
    .filter((l) => /^[-*•]|\d+\.|todo|action/i.test(l))
    .slice(0, 5)
    .map((l) => l.replace(/^[-*•\d.]+\s*/, ""));

  if (actionItems.length === 0 && lines.length > 1) {
    actionItems.push(
      "Review and refine note content",
      "Add tags for better organization"
    );
  }

  return {
    summary,
    action_items: actionItems.length ? actionItems : ["Follow up on this note"],
    suggested_title:
      firstLine.length > 60 ? `${firstLine.slice(0, 57)}...` : firstLine,
  };
}

export async function generateNoteInsights(
  title: string,
  content: string
): Promise<AISummaryResponse> {
  const fallback = () => extractFromContent(`${title}\n${content}`);

  try {
    const raw = await callGroq(
      "You analyze notes and return JSON only with keys: summary (string), action_items (string array), suggested_title (string). Be concise.",
      `Title: ${title}\n\nContent:\n${content}`
    );

    if (!raw) return fallback();

    const parsed = JSON.parse(raw) as AISummaryResponse;
    return {
      summary: parsed.summary || fallback().summary,
      action_items: parsed.action_items?.length
        ? parsed.action_items
        : fallback().action_items,
      suggested_title: parsed.suggested_title || title || "Untitled Note",
    };
  } catch {
    return fallback();
  }
}

export async function generateProductivityInsights(notes: {
  title: string;
  content: string;
  tags: string[];
}[]): Promise<string[]> {
  if (notes.length === 0) {
    return ["Create your first note to unlock AI productivity insights."];
  }

  const staticFallback = () => {
    const tagCount = notes.flatMap((n) => n.tags).length;
    return [
      `You have ${notes.length} active notes.`,
      tagCount > 0
        ? "Your tags help organize related ideas — keep using them."
        : "Try adding tags to improve discoverability.",
      "Use AI summarize on longer notes to extract action items quickly.",
    ];
  };

  if (!getGroqConfig().apiKey) {
    return staticFallback();
  }

  try {
    const raw = await callGroq(
      'Return JSON with key "insights": an array of exactly 3 short productivity insight strings based on the user notes metadata.',
      JSON.stringify(
        notes.slice(0, 10).map((n) => ({
          title: n.title,
          tags: n.tags,
          preview: n.content.slice(0, 100),
        }))
      )
    );

    if (!raw) return staticFallback();

    const parsed = JSON.parse(raw) as {
      insights?: string[];
      items?: string[];
      tips?: string[];
    };
    const insights = parsed.insights ?? parsed.items ?? parsed.tips;
    if (Array.isArray(insights) && insights.length > 0) {
      return insights.slice(0, 3);
    }
  } catch {
    // use static fallback
  }

  return staticFallback();
}
