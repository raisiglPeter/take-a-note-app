import "./ToggleSwitch.css";

interface ToggleSwitchProps {
  notesVisible: boolean;
  onToggle: () => void;
}

function ToggleSwitch({ notesVisible, onToggle }: ToggleSwitchProps) {
  return (
    <div className="toggle-switch-container">
      <button
        type="button"
        role="switch"
        aria-checked={notesVisible}
        onClick={onToggle}
        className={`toggle-track ${!notesVisible ? "toggle-track-on" : ""}`}
      >
        <span
          className={`toggle-thumb ${!notesVisible ? "toggle-thumbOn" : ""}`}
        />
      </button>
      <span className="toggle-label">
        {notesVisible ? "Notes" : "Progress"}
      </span>
    </div>
  );
}

export default ToggleSwitch;
