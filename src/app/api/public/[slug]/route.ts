import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { serializeNote } from "@/utils/serialize";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const { slug } = await params;
    await connectDB();

    const note = await Note.findOne({ publicSlug: slug, isPublic: true });
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    const serialized = serializeNote(note);
    return NextResponse.json({
      note: {
        title: serialized.title,
        content: serialized.content,
        tags: serialized.tags,
        category: serialized.category,
        summary: serialized.summary,
        actionItems: serialized.actionItems,
        updatedAt: serialized.updatedAt,
      },
    });
  } catch (err) {
    console.error("Public note error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
