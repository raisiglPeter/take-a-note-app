import { useEffect, type ReactNode } from "react";
import "./SideDrawer.css";

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function SideDrawer({
  isOpen,
  onClose,
  children,
}: SideDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      )}

      <aside
        className={`side-drawer ${isOpen ? "side-drawer--open" : ""}`}
        aria-hidden={!isOpen}
      >
        <nav className="side-drawer__nav">{children}</nav>
      </aside>
    </>
  );
}
