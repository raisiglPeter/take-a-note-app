import type { Note } from "../../types/supabase.types";
import type { IconType } from "react-icons";
import {
  AiFillAlert,
  AiFillFileAdd,
  AiOutlineBgColors,
  AiOutlineMore,
} from "react-icons/ai";

import "./NoteCard.css";

interface NoteCardProps {
  note: Note;
  onSelect: (id: string) => void;
}

interface CardActionProps {
  label: string;
  icon: IconType;
  onClick: () => void;
}

function CardAction({ label, icon: Icon, onClick }: CardActionProps) {
  return (
    <button
      type="button"
      className="note-card-footer-icon"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Icon aria-hidden="true" focusable="false" />
    </button>
  );
}

export default function NoteCard({ note, onSelect }: NoteCardProps) {
  // TODO: handlers
  const handleAddImage = () => {};
  const handleChangeColor = () => {};
  const handleRemind = () => {};
  const handleMore = () => {};

  return (
    <article className={`note-card theme-${note.theme || "default"}`}>
      <button
        type="button"
        className="note-card-open"
        aria-label={`Open note: ${note.title || "Untitled note"}`}
        onClick={() => onSelect(note.id)}
      />
      <h3 className="note-card-title">{note.title}</h3>
      <p className="note-card-content">{note.content}</p>

      <div className="note-card-footer" role="group" aria-label="Note actions">
        <CardAction
          label="Add image"
          icon={AiFillFileAdd}
          onClick={handleAddImage}
        />
        <CardAction
          label="Change color"
          icon={AiOutlineBgColors}
          onClick={handleChangeColor}
        />
        <CardAction
          label="Remind me"
          icon={AiFillAlert}
          onClick={handleRemind}
        />
        <CardAction
          label="More options"
          icon={AiOutlineMore}
          onClick={handleMore}
        />
      </div>
    </article>
  );
}
