import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { getAuthFromRequest } from "@/lib/auth";
import { generatePublicSlug } from "@/lib/utils";
import { serializeNote } from "@/utils/serialize";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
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

    return NextResponse.json({ note: serializeNote(note) });
  } catch (err) {
    console.error("Get note error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    await connectDB();

    const note = await Note.findOne({ _id: id, userId: auth.userId });
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    if (body.title !== undefined) note.title = body.title.trim() || "Untitled Note";
    if (body.content !== undefined) note.content = body.content;
    if (body.tags !== undefined) note.tags = body.tags;
    if (body.category !== undefined) note.category = body.category.trim();
    if (body.archived !== undefined) note.archived = body.archived;

    if (body.isPublic !== undefined) {
      note.isPublic = body.isPublic;
      if (body.isPublic && !note.publicSlug) {
        note.publicSlug = generatePublicSlug(note.title);
      }
      if (!body.isPublic) {
        note.publicSlug = undefined;
      }
    }

    await note.save();
    return NextResponse.json({ note: serializeNote(note) });
  } catch (err) {
    console.error("Update note error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await connectDB();

    const note = await Note.findOneAndDelete({ _id: id, userId: auth.userId });
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Note deleted" });
  } catch (err) {
    console.error("Delete note error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
