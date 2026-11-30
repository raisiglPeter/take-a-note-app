import { Input } from "./Input";
import "./NotesSearch.css";

export default function NotesSearch() {
  return (
    <div className="notes-search-container">
      <Input placeholder="Take a note..." />
    </div>
  );
}
