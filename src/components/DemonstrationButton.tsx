"use client";

interface DemonstrationButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function DemonstrationButton({
  onClick,
  disabled = false,
}: DemonstrationButtonProps) {
  return (
    <button
      type="button"
      className="ll-action-btn ll-demo-btn"
      onClick={onClick}
      disabled={disabled}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M8 5v14l11-7z" fill="currentColor" />
      </svg>
      <span>Show Me</span>
    </button>
  );
}
