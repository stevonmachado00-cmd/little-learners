"use client";

interface RetryButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function RetryButton({ onClick, disabled = false }: RetryButtonProps) {
  return (
    <button
      type="button"
      className="ll-action-btn ll-retry-btn"
      onClick={onClick}
      disabled={disabled}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path
          d="M3 12a9 9 0 1 0 3-6.7L3 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 3v5h5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Try Again</span>
    </button>
  );
}
