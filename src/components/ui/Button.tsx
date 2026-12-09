import type { ButtonHTMLAttributes } from "react";
import "./Button.css";
import Spinner from "./Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "naked";
  width?: "full" | "fit-content";
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  width = "full",
  className = "",
  children,
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--${width}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} {...props} disabled={disabled || loading}>
      {children}
      {loading && <Spinner size="16px" />}
    </button>
  );
}
