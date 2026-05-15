import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";
import { getAuthFromRequest } from "@/lib/auth";
import { serializeNote } from "@/utils/serialize";

export async function GET(request: Request) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim();
    const tag = searchParams.get("tag")?.trim();
    const archived = searchParams.get("archived") === "true";
    const sort = searchParams.get("sort") || "updatedAt";

    await connectDB();

    const filter: Record<string, unknown> = {
      userId: new mongoose.Types.ObjectId(auth.userId),
      archived,
    };

    if (tag) filter.tags = tag;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const sortField = sort === "createdAt" ? "createdAt" : "updatedAt";

    const notes = await Note.find(filter).sort({ [sortField]: -1 });
    return NextResponse.json({ notes: notes.map(serializeNote) });
  } catch (err) {
    console.error("Get notes error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const auth = await getAuthFromRequest(request);
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    await connectDB();

    const note = await Note.create({
      userId: new mongoose.Types.ObjectId(auth.userId),
      title: body.title?.trim() || "Untitled Note",
      content: body.content || "",
      tags: body.tags || [],
      category: body.category?.trim() || "General",
    });

    return NextResponse.json(
      { note: serializeNote(note) },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create note error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
