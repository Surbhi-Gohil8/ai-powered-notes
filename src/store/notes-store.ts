import { create } from "zustand";
import type { Note } from "@/types";

interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  search: string;
  activeTag: string | null;
  showArchived: boolean;
  loading: boolean;
  saving: boolean;
  setNotes: (notes: Note[]) => void;
  setSelectedNote: (note: Note | null) => void;
  updateNoteInList: (note: Note) => void;
  removeNoteFromList: (id: string) => void;
  setSearch: (search: string) => void;
  setActiveTag: (tag: string | null) => void;
  setShowArchived: (show: boolean) => void;
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  selectedNote: null,
  search: "",
  activeTag: null,
  showArchived: false,
  loading: false,
  saving: false,
  setNotes: (notes) => set({ notes }),
  setSelectedNote: (selectedNote) => set({ selectedNote }),
  updateNoteInList: (note) =>
    set((state) => ({
      notes: state.notes.map((n) => (n._id === note._id ? note : n)),
      selectedNote:
        state.selectedNote?._id === note._id ? note : state.selectedNote,
    })),
  removeNoteFromList: (id) =>
    set((state) => ({
      notes: state.notes.filter((n) => n._id !== id),
      selectedNote:
        state.selectedNote?._id === id ? null : state.selectedNote,
    })),
  setSearch: (search) => set({ search }),
  setActiveTag: (activeTag) => set({ activeTag }),
  setShowArchived: (showArchived) => set({ showArchived }),
  setLoading: (loading) => set({ loading }),
  setSaving: (saving) => set({ saving }),
}));
