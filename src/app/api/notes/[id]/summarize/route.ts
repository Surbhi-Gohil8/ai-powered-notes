import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { getAuthFromRequest } from "@/lib/auth";
import { generateNoteInsights } from "@/services/ai.service";
import { serializeNote } from "@/utils/serialize";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await connectDB();

    const note = await Note.findOne({ _id: id, userId: auth.userId });
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    const insights = await generateNoteInsights(note.title, note.content);

    note.summary = insights.summary;
    note.actionItems = insights.action_items;
    note.suggestedTitle = insights.suggested_title;
    note.aiUsageCount += 1;
    await note.save();

    return NextResponse.json({
      summary: insights.summary,
      action_items: insights.action_items,
      suggested_title: insights.suggested_title,
      note: serializeNote(note),
    });
  } catch (err) {
    console.error("Summarize error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
