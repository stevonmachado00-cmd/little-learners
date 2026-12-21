"use client";

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ enabled, onToggle }: SoundToggleProps) {
  return (
    <button
      type="button"
      className={`ll-icon-btn ll-sound-toggle ${
        enabled ? "ll-sound-on" : "ll-sound-off"
      }`}
      onClick={onToggle}
      aria-label={enabled ? "Mute sound" : "Enable sound"}
      title={enabled ? "Sound On" : "Sound Off"}
    >
      {enabled ? (
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            d="M11 5L6 9H2v6h4l5 4V5z"
            fill="currentColor"
          />
          <path
            d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            d="M11 5L6 9H2v6h4l5 4V5z"
            fill="currentColor"
          />
          <path
            d="M22 9l-6 6M16 9l6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span className="ll-btn-label">{enabled ? "Sound On" : "Sound Off"}</span>
    </button>
  );
}
