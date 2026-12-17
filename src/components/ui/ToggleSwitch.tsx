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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel ?? options?.join(" / ")}
      onClick={onToggle}
      className="toggle-switch-container"
    >
      <span className={`toggle-track ${checked ? "toggle-track-on" : ""}`}>
        <span className={`toggle-thumb ${checked ? "toggle-thumbOn" : ""}`} />
      </span>
      {options && (
        <span className="toggle-label">
          {checked ? options[1] : options[0]}
        </span>
      )}
    </button>
  );
}

export default ToggleSwitch;
