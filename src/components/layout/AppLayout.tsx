import { useMemo, useState, useEffect } from "react";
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
import SideDrawer from "../ui/SideDrawer";

export default function AppLayout() {
  const { data: notes = [], isPending, isError } = useNotes();
  const { mutate: createNote, isPending: isCreatingNote } = useCreateNote();
  const { mutate: deleteNote } = useDeleteNote();
  const { mutate: updateNote } = useUpdateNote();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDarkMode]);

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

  function changeTheme() {
    setIsDarkMode((prev) => !prev);
  }

  return (
    <div className="appLayout">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
        isDarkMode={isDarkMode}
        onToggleTheme={changeTheme}
      />
      <SideDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
        <button
          type="button"
          className="drawer-item drawer-item--active"
          onClick={() => setIsDrawerOpen(false)}
        >
          Notes
        </button>
        <button
          type="button"
          className="drawer-item"
          onClick={() => setIsDrawerOpen(false)}
        >
          Archive
        </button>
        <button
          type="button"
          className="drawer-item"
          onClick={() => setIsDrawerOpen(false)}
        >
          Trash
        </button>
      </SideDrawer>
      <Main
        notes={filteredNotes}
        isPending={isPending}
        isError={isError}
        onDeleteNote={deleteNote}
        onUpdateNote={({ id, updates }) => updateNote({ id, updates })}
        isCreatingNote={isCreatingNote}
        onCreateNote={(note, onSuccess) => createNote(note, { onSuccess })}
      />
    </div>
  );
}
