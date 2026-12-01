import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useCreateNote,
  useDeleteNote,
  useUpdateNote,
} from "../../hooks/useNoteMutations";
import { useNotes } from "../../hooks/useNotes";
import type { Note } from "../../types/supabase.types";

import Header from "./Header";
import Main from "./Main";

import "./AppLayout.css";

export default function AppLayout() {
  const { data: notes = [], isPending, isError } = useNotes();
  const { mutate: createNote, isPending: isCreatingNote } = useCreateNote();
  const { mutate: deleteNote } = useDeleteNote();
  const { mutate: updateNote } = useUpdateNote();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";

  const handleSearchChange = (query: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (query.trim()) {
      nextParams.set("q", query);
    } else {
      nextParams.delete("q");
    }

    setSearchParams(nextParams, { replace: true });
  };

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return notes;

    return notes.filter((note: Note) =>
      [
        note.title,
        note.content,
        ...(note.metadata.tags ?? []),
        ...(note.metadata.items ?? []).map((item) => item.text),
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [notes, searchQuery]);

  return (
    <div className="appLayout">
      <Header searchQuery={searchQuery} onSearchChange={handleSearchChange} />
      <Main
        notes={filteredNotes}
        isPending={isPending}
        isError={isError}
        onDeleteNote={deleteNote}
        onUpdateNote={({ id, updates }) => updateNote({ id, updates })}
        isCreatingNote={isCreatingNote}
        onCreateNote={(note, onSuccess) =>
          createNote(note, { onSuccess })
        }
      />
    </div>
  );
}
