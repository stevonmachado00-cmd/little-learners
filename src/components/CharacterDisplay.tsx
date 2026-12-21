"use client";

import { Character } from "@/types";

interface CharacterDisplayProps {
  character: Character;
  isDemonstrating: boolean;
  demoKey: number;
  completedStrokeIds?: string[];
}

export function CharacterDisplay({
  character,
  isDemonstrating,
  demoKey,
  completedStrokeIds = [],
}: CharacterDisplayProps) {
  return (
    <svg
      key={`${character.id}-${demoKey}`}
      className="ll-character-svg"
      viewBox={character.viewBox}
      aria-label={`Character ${character.symbol}`}
    >
      <defs>
        <marker
          id="ll-arrow-head"
          markerWidth="6"
          markerHeight="6"
          refX="4.5"
          refY="3"
          orient="auto"
        >
          <path
            d="M 1 1 L 4.5 3 L 1 5"
            fill="none"
            stroke="#ff7b54"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {/* Subtle writing guide lines */}
      <line
        x1="24"
        y1="150"
        x2="276"
        y2="150"
        className="ll-guide-midline"
      />

      {/* Faint background watermark of the character */}
      <text
        x="150"
        y="215"
        textAnchor="middle"
        className="ll-character-watermark"
      >
        {character.symbol}
      </text>

      {/* Dotted stroke paths */}
      {character.strokes.map((stroke) => {
        const isCompleted = completedStrokeIds.includes(stroke.id);
        return (
          <path
            key={stroke.id}
            d={stroke.path}
            className={isCompleted ? "ll-stroke-completed" : "ll-stroke-dotted"}
          />
        );
      })}

      {/* Sequential demonstration animation */}
      {isDemonstrating &&
        character.strokes.map((stroke, index) => (
          <path
            key={`demo-${stroke.id}-${demoKey}`}
            d={stroke.path}
            className="ll-stroke-demo"
            style={{
              animationDelay: `${index * 0.85}s`,
            }}
          />
        ))}

      {/* Starting dot & stroke number indicator for the active stroke */}
      {character.strokes
        .filter((stroke) => !completedStrokeIds.includes(stroke.id))
        .slice(0, 1)
        .map((stroke) => (
          <g key={`start-${stroke.id}`} className="ll-stroke-badge">
            <circle
              cx={stroke.startPoint.x}
              cy={stroke.startPoint.y}
              r="14"
              className="ll-start-dot"
            />
            <text
              x={stroke.startPoint.x}
              y={stroke.startPoint.y + 5}
              textAnchor="middle"
              className="ll-start-number"
            >
              {stroke.order}
            </text>
          </g>
        ))}
    </svg>
  );
}
