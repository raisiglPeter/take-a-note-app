import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { FiX } from "react-icons/fi";
import { HiOutlineArrowLeft, HiOutlineSearch } from "react-icons/hi";
import { Input } from "./Input";

import "./NotesSearch.css";

interface NotesSearchProps {
  initialQuery: string;
  onSearchSubmit: (query: string) => void;
}

export default function NotesSearch({
  initialQuery = "",
  onSearchSubmit,
}: NotesSearchProps) {
  const [inputValue, setInputValue] = useState(initialQuery ?? "");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isMobileOpen) {
      inputRef.current?.focus();
    }
  }, [isMobileOpen]);

  useEffect(() => {
    if (!isMobileOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        formRef.current &&
        event.target instanceof Node &&
        !formRef.current.contains(event.target)
      ) {
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, [isMobileOpen]);

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onSearchSubmit(inputValue);
    setIsMobileOpen(false);
  }

  function handleClear() {
    setInputValue("");
    onSearchSubmit("");
    inputRef.current?.focus();
  }

  return (
    <div className="notes-search-root">
      {/* Mobile-only button that opens the search bar */}
      <button
        type="button"
        className="mobile-open-search-button"
        aria-label="Open search"
        onClick={() => setIsMobileOpen(true)}
      >
        <HiOutlineSearch />
      </button>

      {/* Search Input element used for both mobile and desktop */}
      <form
        ref={formRef}
        className={`notes-search-container ${isMobileOpen ? "mobile-open" : ""}`}
        onSubmit={handleSubmit}
      >
        {isMobileOpen ? (
          <button
            type="button"
            className="search-left-button"
            aria-label="Close search"
            onClick={() => setIsMobileOpen(false)}
          >
            <HiOutlineArrowLeft />
          </button>
        ) : (
          <button
            type="submit"
            className="search-left-button"
            aria-label="Search notes"
          >
            <HiOutlineSearch />
          </button>
        )}

        <Input
          ref={inputRef}
          type="text"
          placeholder="Search"
          className="notes-search-padding"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        {inputValue && (
          <button
            type="button"
            className="search-clear-button"
            aria-label="Clear search"
            onClick={handleClear}
          >
            <FiX />
          </button>
        )}
      </form>
    </div>
  );
}
