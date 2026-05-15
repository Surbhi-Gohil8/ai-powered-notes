import type { INote } from "@/models/Note";
import type { IUser } from "@/models/User";
import type { Note, User } from "@/types";

export function serializeUser(user: IUser): User {
  return {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
  };
}

export function serializeNote(note: INote): Note {
  return {
    _id: note._id.toString(),
    userId: note.userId.toString(),
    title: note.title,
    content: note.content,
    tags: note.tags,
    category: note.category,
    archived: note.archived,
    isPublic: note.isPublic,
    publicSlug: note.publicSlug,
    summary: note.summary,
    actionItems: note.actionItems,
    suggestedTitle: note.suggestedTitle,
    aiUsageCount: note.aiUsageCount,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
  };
}
