"use client";

import { useEffect, useCallback } from "react";
import { Plus, Search, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NoteList } from "@/components/notes/note-list";
import { NoteEditor } from "@/components/notes/note-editor";
import { useNotes } from "@/hooks/use-notes";
export default function NotesPage() {
  const {
    notes,
    selectedNote,
    search,
    activeTag,
    showArchived,
    loading,
    saving,
    setSearch,
    setActiveTag,
    setShowArchived,
    setSelectedNote,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    summarizeNote,
  } = useNotes();

  const loadNotes = useCallback(() => {
    fetchNotes();
  }, [fetchNotes]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes, search, activeTag, showArchived]);

  const handleCreate = async () => {
    const note = await createNote();
    setSelectedNote(note);
  };

  const handleDelete = async (id: string) => {
    await deleteNote(id);
    if (notes.length > 1) {
      const next = notes.find((n) => n._id !== id);
      if (next) setSelectedNote(next);
    } else {
      setSelectedNote(null);
    }
  };

  const allTags = [...new Set(notes.flatMap((n) => n.tags))];

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Notes
        </h1>
        <div className="relative ml-auto max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="pl-9"
          />
        </div>
        <Button
          variant={showArchived ? "default" : "outline"}
          size="sm"
          onClick={() => setShowArchived(!showArchived)}
        >
          <Archive className="h-4 w-4" />
          {showArchived ? "Active" : "Archive"}
        </Button>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 border-b border-slate-100 px-4 py-2 dark:border-slate-800">
          <button
            onClick={() => setActiveTag(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              !activeTag
                ? "bg-violet-600 text-white"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                activeTag === tag
                  ? "bg-violet-600 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="grid flex-1 overflow-hidden lg:grid-cols-[300px_1fr]">
        <div className="overflow-y-auto border-r border-slate-200 dark:border-slate-800">
          <NoteList
            notes={notes}
            selectedId={selectedNote?._id}
            onSelect={setSelectedNote}
            loading={loading}
          />
        </div>
        <div className="overflow-hidden">
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              saving={saving}
              onUpdate={updateNote}
              onDelete={handleDelete}
              onSummarize={async (id) => {
                await summarizeNote(id);
              }}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-slate-500">
              <p>Select a note or create a new one</p>
              <Button onClick={handleCreate}>
                <Plus className="h-4 w-4" />
                Create Note
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
