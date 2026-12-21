"use client";

import Link from "next/link";

interface CelebrationScreenProps {
  mode: "character" | "category";
  categoryTitle?: string;
  onRestart?: () => void;
}

const STARS = [
  { id: 1, className: "ll-star-1" },
  { id: 2, className: "ll-star-2" },
  { id: 3, className: "ll-star-3" },
  { id: 4, className: "ll-star-4" },
  { id: 5, className: "ll-star-5" },
];

export function CelebrationScreen({
  mode,
  categoryTitle,
  onRestart,
}: CelebrationScreenProps) {
  if (mode === "character") {
    return (
      <div className="ll-char-celebration" role="status" aria-live="polite">
        <div className="ll-stars-burst" aria-hidden="true">
          {STARS.map((star) => (
            <svg
              key={star.id}
              viewBox="0 0 24 24"
              className={`ll-star ${star.className}`}
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>
        <div className="ll-celebration-pill">Great Job!</div>
      </div>
    );
  }

  return (
    <div className="ll-category-celebration">
      <div className="ll-celebration-card">
        <div className="ll-stars-row" aria-hidden="true">
          {STARS.slice(0, 3).map((star) => (
            <svg
              key={star.id}
              viewBox="0 0 24 24"
              className={`ll-trophy-star ll-star-${star.id}`}
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>
        <h1 className="ll-celebration-title">Hooray! You Did It!</h1>
        <p className="ll-celebration-subtitle">
          You finished {categoryTitle ?? "this category"}!
        </p>
        <div className="ll-celebration-actions">
          <button
            type="button"
            className="ll-action-btn ll-demo-btn"
            onClick={onRestart}
          >
            Play Again
          </button>
          <Link href="/" className="ll-action-btn ll-home-link-btn">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
