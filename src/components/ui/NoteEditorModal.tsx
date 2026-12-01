import { useState } from "react";
import type { Note, NoteUpdate } from "../../types/supabase.types";
import Modal from "./Modal";

import "./NoteEditorModal.css";

interface NoteEditorModalProps {
  note: Note;
  onClose: () => void;
  onUpdate: (id: string, updates: NoteUpdate) => void;
  onDelete: (id: string) => void;
}

export default function NoteEditorModal({
  note,
  onClose,
  onUpdate,
  onDelete,
}: NoteEditorModalProps) {
  const [title, setTitle] = useState(note.title ?? "");
  const [content, setContent] = useState(note.content ?? "");

  // Save what changed, then close. Used for the Close button, Escape, AND backdrop click
  const handleClose = () => {
    const updates: NoteUpdate = {};
    if (title !== (note.title ?? "")) updates.title = title;
    if (content !== (note.content ?? "")) updates.content = content;

    if (Object.keys(updates).length > 0) onUpdate(note.id, updates);
    onClose();
  };

  const handleDelete = () => {
    onDelete(note.id);
    onClose();
  };

  return (
    <Modal isOpen onClose={handleClose} ariaLabel="Edit note">
      <div className={`note-editor theme-${note.theme || "default"}`}>
        <input
          className="note-editor-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          aria-label="Title"
        />
        <textarea
          className="note-editor-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Take a note..."
          aria-label="Note content"
          rows={8}
        />
        <div className="note-editor-actions">
          <button type="button" onClick={handleDelete}>
            Delete
          </button>
          <button type="button" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
