import { useState } from "react";
import type { Note, NoteUpdate } from "../../types/supabase.types";
import { isTempNote } from "../../hooks/useNoteMutations";
import NoteCard from "./NoteCard";
import NoteEditorModal from "./NoteEditorModal";

import "./NotesGrid.css";

interface NotesGridProps {
  notes: Note[];
  onDeleteNote: (id: string) => void;
  onUpdateNote: (id: string, updates: NoteUpdate) => void;
}

export default function NotesGrid({
  notes,
  onDeleteNote,
  onUpdateNote,
}: NotesGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNote = notes.find((note) => note.id === selectedId);

  const handleSelect = (id: string) => {
    if (isTempNote(id)) return;
    setSelectedId(id);
  };

  if (notes.length === 0) {
    return <div className="notes-empty">No notes to show.</div>;
  }

  return (
    <>
      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} onSelect={handleSelect} />
        ))}
      </div>

      {/* MODAL  */}
      {selectedNote && (
        <NoteEditorModal
          key={selectedNote.id}
          note={selectedNote}
          onClose={() => setSelectedId(null)}
          onUpdate={onUpdateNote}
          onDelete={onDeleteNote}
        />
      )}
    </>
  );
}
