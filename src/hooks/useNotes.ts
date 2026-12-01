import { useQuery } from "@tanstack/react-query";
import { useAuth } from "./useAuth";
import { notesKeys } from "./notesKeys";
import { notesService } from "../services/notesService";

export function useNotes() {
  const { user } = useAuth();

  return useQuery({
    queryKey: notesKeys.list(user?.id),
    queryFn: notesService.fetchNotes,
    enabled: Boolean(user),
  });
}
