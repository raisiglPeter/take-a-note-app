import { useState, type SubmitEvent } from "react";
import { FiDelete } from "react-icons/fi";
import { HiOutlineSearch } from "react-icons/hi";
import { Input } from "./Input";

import "./NotesSearch.css";

interface NotesSearchProps {
  initialQuery: string;
  onSearchSubmit: (query: string) => void;
}

// TODO: need to implement mobile search

export default function NotesSearch({
  initialQuery = "",
  onSearchSubmit,
}: NotesSearchProps) {
  const [inputValue, setInputValue] = useState(initialQuery ?? "");

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onSearchSubmit(inputValue);
  }

  function handleClear() {
    setInputValue("");
    onSearchSubmit("");
  }

  return (
    <form className="notes-search-container" onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Search notes..."
        className="notes-search-padding"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button className="search-submit-button" type="submit">
        <HiOutlineSearch />
      </button>
      {inputValue && (
        <button
          className="search-cancel-button"
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <FiDelete />
        </button>
      )}
    </form>
  );
}
