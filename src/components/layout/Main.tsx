import { useState } from "react";
import NotesContainer from "../ui/NotesContainer";
import ProgressContainer from "../ui/ProgressContainer";

import "./Main.css";
import ToggleSwitch from "../ui/ToggleSwitch";
import type {
  CreateNoteInput,
  Note,
  NoteUpdate,
} from "../../types/supabase.types";

interface MainProps {
  notes: Note[];
  isPending: boolean;
  isError: boolean;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (payload: { id: string; updates: NoteUpdate }) => void;
  isCreatingNote: boolean;
  onCreateNote: (note: CreateNoteInput, onSuccess: () => void) => void;
}

export default function Main({
  notes,
  isPending,
  isError,
  onDeleteNote,
  onUpdateNote,
  isCreatingNote,
  onCreateNote,
}: MainProps) {
  const [displayNotes, setDisplayNotes] = useState(true);
  return (
    <main>
      <div className="filter-and-sort">
        <ToggleSwitch
          options={["Notes", "Progress"]}
          checked={!displayNotes}
          onToggle={() => setDisplayNotes((prev) => !prev)}
        />
      </div>
      {displayNotes ? (
        <NotesContainer
          notes={notes}
          isPending={isPending}
          isError={isError}
          onDeleteNote={onDeleteNote}
          onUpdateNote={onUpdateNote}
          isCreatingNote={isCreatingNote}
          onCreateNote={onCreateNote}
        />
      ) : (
        <ProgressContainer />
      )}
    </main>
  );
}
