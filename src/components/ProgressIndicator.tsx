"use client";

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="ll-progress-wrap" aria-label={`Progress: ${current} of ${total}`}>
      <div className="ll-progress-track">
        <div
          className="ll-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="ll-progress-text">
        {current} of {total}
      </span>
    </div>
  );
}
