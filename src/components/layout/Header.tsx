import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { handleApiError } from "../../utils/handleApiError";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";
import NotesSearch from "../ui/NotesSearch";

import "./Header.css";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      toast.success("Signed Out Successfully!");
    } catch (error: unknown) {
      handleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header>
      <div className="headerLeft">
        <h2>Take-a-Note</h2>
      </div>
      <div className="headerMiddle">
        <NotesSearch
          initialQuery={searchQuery}
          onSearchSubmit={onSearchChange}
        />
      </div>
      <div className="headerRight">
        <div className="account-section">
          {loading ? (
            <Spinner size="30px" />
          ) : (
            <Button
              width="fit-content"
              disabled={loading}
              onClick={handleSignOut}
            >
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
