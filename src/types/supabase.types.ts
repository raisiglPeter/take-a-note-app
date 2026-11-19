export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface NoteMetadata {
  isPinned?: boolean;
  tags?: string[];
  items?: ChecklistItem[];
  imageUrls?: string[];
}

export type NoteType = "text" | "checklist";

/*  Notes  */

// A note as it exists in the database / comes back from Supabase.
export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  type: NoteType;
  theme: string;
  metadata: NoteMetadata;
  created_at: string;
  updated_at: string;
}

// What the client sends to create a note. The DB (or service) fills in
// id, user_id and timestamps.
export type CreateNoteInput = Omit<
  Note,
  "id" | "user_id" | "created_at" | "updated_at"
>;

// What the client may change on an existing note.
export type NoteUpdate = Partial<
  Pick<Note, "title" | "content" | "type" | "theme" | "metadata">
>;

/*  Progress tracking  */

export interface ProgressCategory {
  id: string;
  user_id: string;
  name: string; // e.g., Personal Project, Work, Reading, Drank Water etc
  unit_label: string; // e.g., "30 mins"
  target_blocks: number; // e.g., 4 squares
  color?: string;
  created_at: string;
}

export type CreateProgressCategoryInput = Omit<
  ProgressCategory,
  "id" | "user_id" | "created_at"
>;

export interface ProgressEntry {
  id: string;
  user_id: string;
  category_id: string; // Links to ProgressCategory
  entry_date: string; // YYYY-MM-DD
  completed_blocks: number; // e.g., 2 out of 4 squares checked
  created_at: string;
}

export type CreateProgressEntryInput = Omit<
  ProgressEntry,
  "id" | "user_id" | "created_at"
>;
