import { useDeleteNote, useUpdateNote } from "../../hooks/useNoteMutations";
import { useNotes } from "../../hooks/useNotes";
import NotesGrid from "./NotesGrid";
import Spinner from "./Spinner";
import NotesSearch from "./NotesSearch";

import "./NotesContainer.css";

export default function NotesContainer() {
  const { data: notes = [], isPending, isError, refetch } = useNotes();
  const { mutate: deleteNote } = useDeleteNote();
  const { mutate: updateNote } = useUpdateNote();

  if (isPending) {
    return <Spinner message="Loading..." />;
  }

  if (isError && notes.length === 0) {
    return (
      <div className="notes-loading" role="alert">
        <p>Unable to load notes.</p>
        <button type="button" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="notes-container">
      <NotesSearch />
      <NotesGrid
        notes={notes}
        onDeleteNote={deleteNote}
        onUpdateNote={(id, updates) => updateNote({ id, updates })}
      />
    </section>
  );
}
