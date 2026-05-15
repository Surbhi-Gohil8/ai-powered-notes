import mongoose, { Schema, type Model } from "mongoose";

export interface INote {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  tags: string[];
  category: string;
  archived: boolean;
  isPublic: boolean;
  publicSlug?: string;
  summary?: string;
  actionItems?: string[];
  suggestedTitle?: string;
  aiUsageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "Untitled Note", trim: true },
    content: { type: String, default: "" },
    tags: { type: [String], default: [] },
    category: { type: String, default: "General", trim: true },
    archived: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: false },
    publicSlug: { type: String, sparse: true, unique: true },
    summary: { type: String },
    actionItems: { type: [String], default: [] },
    suggestedTitle: { type: String },
    aiUsageCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

NoteSchema.index({ userId: 1, updatedAt: -1 });
NoteSchema.index({ userId: 1, tags: 1 });
NoteSchema.index({ publicSlug: 1 });

export const Note: Model<INote> =
  mongoose.models.Note ?? mongoose.model<INote>("Note", NoteSchema);
