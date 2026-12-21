"use client";

import Link from "next/link";
import { CharacterCategory } from "@/types";

interface CategoryCardProps {
  category: CharacterCategory;
  title: string;
  subtitle: string;
  visualText: string;
  accentClass: string;
}

export function CategoryCard({
  category,
  title,
  subtitle,
  visualText,
  accentClass,
}: CategoryCardProps) {
  return (
    <Link
      href={`/write/${category}`}
      className={`ll-category-card ${accentClass}`}
    >
      <div className="ll-card-visual" aria-hidden="true">
        <span>{visualText}</span>
      </div>
      <div className="ll-card-content">
        <h2 className="ll-card-title">{title}</h2>
        <p className="ll-card-subtitle">{subtitle}</p>
      </div>
      <div className="ll-card-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Link>
  );
}
