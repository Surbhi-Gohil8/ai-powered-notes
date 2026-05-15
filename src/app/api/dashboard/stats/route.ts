import { NextResponse } from "next/server";
import { format, subDays, startOfDay } from "date-fns";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { getAuthFromRequest } from "@/lib/auth";
import { generateProductivityInsights } from "@/services/ai.service";
import { serializeNote } from "@/utils/serialize";

export async function GET(request: Request) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const notes = await Note.find({
      userId: auth.userId,
      archived: false,
    }).sort({ updatedAt: -1 });

    const tagMap = new Map<string, number>();
    let aiUsageTotal = 0;

    for (const note of notes) {
      aiUsageTotal += note.aiUsageCount;
      for (const tag of note.tags) {
        tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
      }
    }

    const topTags = [...tagMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag, count]) => ({ tag, count }));

    const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
      const day = startOfDay(subDays(new Date(), 6 - i));
      const nextDay = startOfDay(subDays(new Date(), 5 - i));
      const count = notes.filter(
        (n) => n.updatedAt >= day && n.updatedAt < nextDay
      ).length;
      return { day: format(day, "EEE"), count };
    });

    const insights = await generateProductivityInsights(
      notes.map((n) => ({
        title: n.title,
        content: n.content,
        tags: n.tags,
      }))
    );

    return NextResponse.json({
      totalNotes: notes.length,
      aiUsageTotal,
      weeklyActivity,
      topTags,
      recentNotes: notes.slice(0, 5).map(serializeNote),
      insights,
    });
  } catch (err) {
    console.error("Dashboard stats error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
