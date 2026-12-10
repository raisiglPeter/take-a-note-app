import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { handleApiError } from "../../utils/handleApiError";
import NotesSearch from "../ui/NotesSearch";
import PopoverMenu from "../ui/PopoverMenu";
import Spinner from "../ui/Spinner";
import Button from "../ui/Button";

import "./Header.css";
import { HiOutlineMenu } from "react-icons/hi";

// import ToggleSwitch from "../ui/ToggleSwitch";

interface HeaderProps {
  searchQuery: string;
  isDrawerOpen: boolean;
  onToggleDrawer: () => void;
  onSearchChange: (query: string) => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  isDrawerOpen,
  onToggleDrawer,
}: HeaderProps) {
  const { user, signOut } = useAuth();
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

  const userInitial = user?.email?.charAt(0).toUpperCase() ?? "U";

  return (
    <header>
      <div className="headerLeft">
        <button
          type="button"
          className="hamburger-btn"
          onClick={onToggleDrawer}
          aria-label="Main menu"
          aria-expanded={isDrawerOpen}
        >
          <HiOutlineMenu />
        </button>
        <h3>Take-a-Note</h3>
      </div>
      <div className="headerMiddle">
        <NotesSearch
          initialQuery={searchQuery}
          onSearchSubmit={onSearchChange}
        />
      </div>
      <div className="headerRight">
        {loading ? (
          <Spinner size="30px" />
        ) : (
          <PopoverMenu
            align="right"
            trigger={<div className="avatarTrigger">{userInitial}</div>}
          >
            {user?.email && (
              <>
                <div className="popover-header">
                  Signed in as <br />
                  <strong>{user.email}</strong>
                </div>
                <div className="popover-divider" />
              </>
            )}

            {/* FIXME: implement toggleswitch */}
            {/* <div
              className="popover-item popover-item--between"
              onClick={(e) => {
                e.stopPropagation();
                onToggleTheme();
              }}
            >
              <span>Dark Mode</span>
              <ToggleSwitch
                checked={isDarkMode}
                onToggle={onToggleTheme}
                ariaLabel="Toggle dark mode"
              />
            </div> */}

            <Button variant="naked" onClick={() => console.log("Change Theme")}>
              Theme Toggle
            </Button>
            <Button
              variant="naked"
              onClick={() => console.log("Open Settings")}
            >
              Settings
            </Button>

            <div className="popover-divider" />

            <Button
              loading={loading}
              onClick={(e) => {
                e.stopPropagation();
                handleSignOut();
              }}
            >
              Sign Out
            </Button>
          </PopoverMenu>
        )}
      </div>
    </header>
  );
}
