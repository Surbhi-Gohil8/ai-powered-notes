"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  Trash2,
  Archive,
  Globe,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAutosave } from "@/hooks/use-autosave";
import type { Note } from "@/types";

interface NoteEditorProps {
  note: Note;
  saving: boolean;
  onUpdate: (id: string, data: Partial<Note>) => Promise<Note>;
  onDelete: (id: string) => Promise<void>;
  onSummarize: (id: string) => Promise<void>;
}

export function NoteEditor({
  note,
  saving,
  onUpdate,
  onDelete,
  onSummarize,
}: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tagsInput, setTagsInput] = useState(note.tags.join(", "));
  const [category, setCategory] = useState(note.category);
  const [summarizing, setSummarizing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setTagsInput(note.tags.join(", "));
    setCategory(note.category);
  }, [note._id, note.title, note.content, note.tags, note.category]);

  const savePayload = {
    title,
    content,
    tags: tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    category,
  };

  useAutosave(savePayload, async (data) => {
    await onUpdate(note._id, data);
  });

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      await onSummarize(note._id);
    } finally {
      setSummarizing(false);
    }
  };

  const toggleArchive = () => onUpdate(note._id, { archived: !note.archived });
  const togglePublic = () => onUpdate(note._id, { isPublic: !note.isPublic });

  const publicUrl =
    note.publicSlug && note.isPublic
      ? `${process.env.NEXT_PUBLIC_APP_URL || ""}/public/${note.publicSlug}`
      : null;

  const copyLink = async () => {
    if (!publicUrl) return;
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="max-w-md border-0 text-lg font-semibold shadow-none focus-visible:ring-0"
          placeholder="Note title"
        />
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {saving && (
            <span className="text-xs text-slate-400">Saving...</span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleSummarize}
            disabled={summarizing}
          >
            <Sparkles className="h-4 w-4" />
            {summarizing ? "Analyzing..." : "AI Summarize"}
          </Button>
          <Button variant="outline" size="sm" onClick={toggleArchive}>
            <Archive className="h-4 w-4" />
            {note.archived ? "Unarchive" : "Archive"}
          </Button>
          <Button variant="outline" size="sm" onClick={togglePublic}>
            <Globe className="h-4 w-4" />
            {note.isPublic ? "Private" : "Share"}
          </Button>
          {publicUrl && (
            <Button variant="ghost" size="sm" onClick={copyLink}>
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          )}
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(note._id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid flex-1 gap-0 overflow-hidden lg:grid-cols-[1fr_320px]">
        <div className="overflow-y-auto p-6">
          <div className="mb-4 grid gap-3 sm:grid-cols-2">
            <Input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
            />
            <Input
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="Tags (comma separated)"
            />
          </div>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[400px] resize-none border-0 text-base shadow-none focus-visible:ring-0"
            placeholder="Start writing your note..."
          />
        </div>

        <div className="overflow-y-auto border-l border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/30">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-violet-500" />
            AI Insights
          </h3>
          {note.summary ? (
            <div className="space-y-4">
              <div>
                <p className="mb-1 text-xs font-medium uppercase text-slate-500">
                  Summary
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {note.summary}
                </p>
              </div>
              {note.suggestedTitle && (
                <div>
                  <p className="mb-1 text-xs font-medium uppercase text-slate-500">
                    Suggested title
                  </p>
                  <p className="text-sm font-medium text-violet-600">
                    {note.suggestedTitle}
                  </p>
                </div>
              )}
              {note.actionItems && note.actionItems.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium uppercase text-slate-500">
                    Action items
                  </p>
                  <ul className="space-y-2">
                    {note.actionItems.map((item, i) => (
                      <li
                        key={i}
                        className="rounded-lg bg-white px-3 py-2 text-sm dark:bg-slate-800"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap gap-1">
                {note.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Run AI Summarize to generate summary, action items, and title
              suggestions.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
