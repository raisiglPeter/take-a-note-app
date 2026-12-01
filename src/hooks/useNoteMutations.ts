import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuth } from "./useAuth";
import { notesKeys } from "./notesKeys";
import { notesService } from "../services/notesService";

import type {
  CreateNoteInput,
  Note,
  NoteUpdate,
} from "../types/supabase.types";

// optimistic ID prefix, the UI checks them with isTempNote(), so the two can never drift apart.
const TEMP_ID_PREFIX = "temp-";

export const isTempNote = (id: string): boolean =>
  id.startsWith(TEMP_ID_PREFIX);

export function useUpdateNote() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = notesKeys.list(user?.id);

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: NoteUpdate }) =>
      notesService.updateNote(id, updates),
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey });
      const previousNotes = queryClient.getQueryData<Note[]>(queryKey);

      queryClient.setQueryData<Note[]>(queryKey, (notes = []) =>
        notes.map((note) => (note.id === id ? { ...note, ...updates } : note)),
      );

      return { previousNotes };
    },
    onError: (error, _variables, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(queryKey, context.previousNotes);
      }
      console.error("API error:", error);
      toast.error("Couldn't save your change");
    },
    // The refetch in onSettled brings in the server's version instead of having onSuccess overwrite quick successive changes
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });
}

export function useDeleteNote() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = notesKeys.list(user?.id);

  return useMutation({
    mutationFn: notesService.deleteNote,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey });
      const previousNotes = queryClient.getQueryData<Note[]>(queryKey);

      queryClient.setQueryData<Note[]>(queryKey, (notes = []) =>
        notes.filter((note) => note.id !== id),
      );

      return { previousNotes };
    },
    onError: (error, _id, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(queryKey, context.previousNotes);
      }
      console.error("API error:", error);
      toast.error("Couldn't delete the note");
    },
    onSuccess: () => toast.success("Note deleted."),
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });
}

export function useCreateNote() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = notesKeys.list(user?.id);

  return useMutation({
    mutationFn: (note: CreateNoteInput) => notesService.createNote(note),
    onMutate: async (note) => {
      // Throwing here skips the optimistic update and goes straight to onError
      if (!user) throw new Error("You must be signed in to create a note.");

      await queryClient.cancelQueries({ queryKey });

      const now = new Date().toISOString();
      const optimisticNote: Note = {
        ...note,
        id: `${TEMP_ID_PREFIX}${crypto.randomUUID()}`,
        user_id: user.id,
        created_at: now,
        updated_at: now,
      };

      queryClient.setQueryData<Note[]>(queryKey, (notes = []) => [
        optimisticNote,
        ...notes,
      ]);

      return { optimisticId: optimisticNote.id };
    },
    onError: (error, _note, context) => {
      // Remove only temp note
      if (context?.optimisticId) {
        queryClient.setQueryData<Note[]>(queryKey, (notes = []) =>
          notes.filter((note) => note.id !== context.optimisticId),
        );
      }
      console.error("API error:", error);
      toast.error("Couldn't create note.");
    },
    onSuccess: (createdNote, _note, context) => {
      // Swap the temp note for the real row immediately
      queryClient.setQueryData<Note[]>(queryKey, (notes = []) =>
        notes.map((note) =>
          note.id === context?.optimisticId ? createdNote : note,
        ),
      );
      toast.success("Note created.");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });
}
