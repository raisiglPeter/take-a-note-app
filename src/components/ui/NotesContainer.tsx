import AddNote from "./AddNote";
import NotesGrid from "./NotesGrid";
import Spinner from "./Spinner";

import type {
  CreateNoteInput,
  Note,
  NoteUpdate,
} from "../../types/supabase.types";

import "./NotesContainer.css";

interface NotesContainerProps {
  notes: Note[];
  isPending: boolean;
  isError: boolean;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (payload: { id: string; updates: NoteUpdate }) => void;
  isCreatingNote: boolean;
  onCreateNote: (
    note: CreateNoteInput,
    onSuccess: () => void,
  ) => void;
}

export default function NotesContainer({
  notes,
  isPending,
  isError,
  onDeleteNote,
  onUpdateNote,
  isCreatingNote,
  onCreateNote,
}: NotesContainerProps) {
  return (
    <section className="notes-container" aria-label="Notes">
      <AddNote isCreating={isCreatingNote} onCreateNote={onCreateNote} />
      {isPending ? (
        <Spinner message="Loading..." />
      ) : isError && notes.length === 0 ? (
        <div className="notes-loading" role="alert">
          <p>Unable to load notes.</p>
        </div>
      ) : (
        <NotesGrid
          notes={notes}
          onDeleteNote={onDeleteNote}
          onUpdateNote={(id, updates) => onUpdateNote({ id, updates })}
        />
      )}
    </section>
  );
}
