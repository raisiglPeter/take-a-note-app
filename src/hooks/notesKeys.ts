export const notesKeys = {
  all: ["notes"] as const,
  list: (userId?: string) => [...notesKeys.all, userId] as const,
};
