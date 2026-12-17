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

import ToggleSwitch from "../ui/ToggleSwitch";

interface HeaderProps {
  searchQuery: string;
  isDrawerOpen: boolean;
  onToggleDrawer: () => void;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  isDrawerOpen,
  onToggleDrawer,
  isDarkMode = false,
  onToggleTheme,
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
      <div className="header-left">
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
      <div className="header-middle">
        <NotesSearch
          initialQuery={searchQuery}
          onSearchSubmit={onSearchChange}
        />
      </div>
      <div className="header-right">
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

            {/* TODO: FIXME: we need to make the toggleswitch fit the rest of the popover-items including the styling for hover / disabled. Also maybe switch the place of the switch and the text */}

            <div className="popover-item" onClick={(e) => e.stopPropagation()}>
              <ToggleSwitch
                options={["Light Mode", "Dark Mode"]}
                checked={isDarkMode}
                onToggle={onToggleTheme}
              />
            </div>

            <Button
              variant="naked"
              onClick={() => console.log("Open Settings")}
            >
              Settings
            </Button>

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
