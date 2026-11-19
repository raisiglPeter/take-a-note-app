import { supabase } from "../lib/supabaseClient";
import type {
  CreateNoteInput,
  Note,
  NoteUpdate,
} from "../types/supabase.types";

export const notesService = {
  async fetchNotes(): Promise<Note[]> {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  },

  async createNote(note: CreateNoteInput): Promise<Note> {
    const { data, error } = await supabase
      .from("notes")
      .insert(note)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  async updateNote(id: string, updates: NoteUpdate): Promise<Note> {
    const { data, error } = await supabase
      .from("notes")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  },

  async deleteNote(id: string): Promise<void> {
    const { error } = await supabase.from("notes").delete().eq("id", id);

    if (error) {
      throw error;
    }
  },
};
