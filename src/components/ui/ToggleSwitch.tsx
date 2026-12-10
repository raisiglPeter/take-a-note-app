import "./ToggleSwitch.css";

interface ToggleSwitchProps {
  checked: boolean;
  onToggle: () => void;
  options?: [string, string];
  ariaLabel?: string;
}

function ToggleSwitch({
  checked,
  onToggle,
  options,
  ariaLabel,
}: ToggleSwitchProps) {
  return (
    <div className="toggle-switch-container">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel ?? options?.join(" / ")}
        onClick={onToggle}
        className={`toggle-track ${checked ? "toggle-track-on" : ""}`}
      >
        <span className={`toggle-thumb ${checked ? "toggle-thumbOn" : ""}`} />
      </button>
      {options && (
        <span className="toggle-label">
          {checked ? options[1] : options[0]}
        </span>
      )}
    </div>
  );
}

export default ToggleSwitch;
