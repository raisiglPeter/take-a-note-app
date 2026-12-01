import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type SubmitEvent,
} from "react";
import { Input } from "./Input";
import type { CreateNoteInput } from "../../types/supabase.types";

import "./AddNote.css";

interface AddNoteProps {
  isCreating: boolean;
  onCreateNote: (note: CreateNoteInput, onSuccess: () => void) => void;
}

export default function AddNote({ isCreating, onCreateNote }: AddNoteProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleId = useId();
  const contentId = useId();
  const formId = useId();
  const composerRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(false);
  const restoreFocusOnClose = useRef(false);

  useEffect(() => {
    if (isExpanded) {
      titleInputRef.current?.focus();
    } else if (wasExpanded.current && restoreFocusOnClose.current) {
      triggerRef.current?.focus();
      restoreFocusOnClose.current = false;
    }

    wasExpanded.current = isExpanded;
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      const composer = composerRef.current;
      if (
        composer &&
        event.target instanceof Node &&
        !composer.contains(event.target)
      ) {
        restoreFocusOnClose.current = false;
        setIsExpanded(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isExpanded]);

  const closeComposer = () => {
    restoreFocusOnClose.current = true;
    setTitle("");
    setContent("");
    setIsExpanded(false);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isCreating || (!title.trim() && !content.trim())) return;

    onCreateNote(
      {
        title: title.trim(),
        content,
        type: "text",
        theme: "default",
        metadata: {},
      },
      closeComposer,
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === "Escape" && !isCreating) {
      event.preventDefault();
      closeComposer();
    }
  };

  return (
    <div
      ref={composerRef}
      className={`add-note${isExpanded ? " add-note--expanded" : ""}`}
    >
      {!isExpanded && (
        <button
          ref={triggerRef}
          className="add-note-trigger"
          type="button"
          aria-controls={formId}
          aria-label="Create a note"
          onClick={() => setIsExpanded(true)}
        >
          Take a note...
        </button>
      )}
      <div id={formId}>
        {isExpanded && (
          <form
            className="add-note-form"
            aria-label="Create a note"
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
          >
            <label className="visually-hidden" htmlFor={titleId}>
              Title
            </label>
            <Input
              ref={titleInputRef}
              id={titleId}
              name="title"
              className="add-note-title no-border"
              aria-label="Title"
              placeholder="Title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              disabled={isCreating}
            />
            <label className="visually-hidden" htmlFor={contentId}>
              Note content
            </label>
            <textarea
              id={contentId}
              name="content"
              className="add-note-content"
              aria-label="Note content"
              placeholder="Take a note..."
              value={content}
              onChange={(event) => setContent(event.target.value)}
              disabled={isCreating}
              rows={3}
            />
            <div className="add-note-actions">
              <button
                type="button"
                onClick={closeComposer}
                disabled={isCreating}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isCreating || (!title.trim() && !content.trim())}
              >
                {isCreating ? "Adding..." : "Add note"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
