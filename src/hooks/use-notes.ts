"use client";

import { useCallback } from "react";
import { useNotesStore } from "@/store/notes-store";
import { apiFetch } from "@/services/api";
import type { Note, AISummaryResponse } from "@/types";

export function useNotes() {
  const store = useNotesStore();

  const fetchNotes = useCallback(async () => {
    const state = useNotesStore.getState();
    const params = new URLSearchParams();
    if (state.search) params.set("search", state.search);
    if (state.activeTag) params.set("tag", state.activeTag);
    if (state.showArchived) params.set("archived", "true");

    state.setLoading(true);
    try {
      const data = await apiFetch<{ notes: Note[] }>(
        `/api/notes?${params.toString()}`
      );
      state.setNotes(data.notes);
      if (!state.selectedNote && data.notes.length > 0) {
        state.setSelectedNote(data.notes[0]);
      }
    } finally {
      state.setLoading(false);
    }
  }, []);

  const createNote = async () => {
    const data = await apiFetch<{ note: Note }>("/api/notes", {
      method: "POST",
      body: JSON.stringify({ title: "Untitled Note", content: "" }),
    });
    store.setNotes([data.note, ...store.notes]);
    return data.note;
  };

  const updateNote = async (id: string, updates: Partial<Note>) => {
    store.setSaving(true);
    try {
      const data = await apiFetch<{ note: Note }>(`/api/notes/${id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });
      store.updateNoteInList(data.note);
      return data.note;
    } finally {
      store.setSaving(false);
    }
  };

  const deleteNote = async (id: string) => {
    await apiFetch(`/api/notes/${id}`, { method: "DELETE" });
    store.removeNoteFromList(id);
  };

  const summarizeNote = async (id: string) => {
    const data = await apiFetch<AISummaryResponse & { note: Note }>(
      `/api/notes/${id}/summarize`,
      { method: "POST" }
    );
    store.updateNoteInList(data.note);
    return data;
  };

  return {
    ...store,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    summarizeNote,
  };
}
