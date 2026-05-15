"use client";

import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { Archive, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Note } from "@/types";

interface NoteListProps {
  notes: Note[];
  selectedId?: string;
  onSelect: (note: Note) => void;
  loading?: boolean;
}

export function NoteList({
  notes,
  selectedId,
  onSelect,
  loading,
}: NoteListProps) {
  if (loading) {
    return (
      <div className="space-y-2 p-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800"
          />
        ))}
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-slate-500">
        <FileText className="h-10 w-10 opacity-40" />
        <p className="text-sm">No notes found</p>
      </div>
    );
  }

  return (
    <div className="space-y-1 p-2">
      {notes.map((note, i) => (
        <motion.button
          key={note._id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          onClick={() => onSelect(note)}
          className={cn(
            "w-full rounded-lg border px-3 py-3 text-left transition-colors",
            selectedId === note._id
              ? "border-violet-200 bg-violet-50 dark:border-violet-800 dark:bg-violet-900/20"
              : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-900"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <p className="line-clamp-1 text-sm font-medium text-slate-900 dark:text-white">
              {note.title}
            </p>
            {note.archived && (
              <Archive className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-xs text-slate-500">
            {note.content || "Empty note"}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1">
            {note.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} className="text-[10px]">
                {tag}
              </Badge>
            ))}
            <span className="ml-auto text-[10px] text-slate-400">
              {formatDistanceToNow(new Date(note.updatedAt), {
                addSuffix: true,
              })}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
