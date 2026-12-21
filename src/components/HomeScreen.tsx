"use client";

import { CategoryCard } from "@/components/CategoryCard";
import { SoundToggle } from "@/components/SoundToggle";
import { useSoundPreference } from "@/hooks/useSoundPreference";

export function HomeScreen() {
  const { soundEnabled, toggleSound } = useSoundPreference();

  return (
    <div className="ll-home-page">
      <header className="ll-home-header">
        <div className="ll-brand">
          <span className="ll-brand-badge" aria-hidden="true">
            ★
          </span>
          <span className="ll-brand-name">Little Learners</span>
        </div>
        <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
      </header>

      <main className="ll-home-main">
        <div className="ll-home-hero">
          <h1 className="ll-home-title">Let&apos;s Practice Writing!</h1>
          <p className="ll-home-subtitle">Pick a card to start tracing</p>
        </div>

        <section className="ll-category-grid" aria-label="Learning categories">
          <CategoryCard
            category="capital"
            title="Capital Letters"
            subtitle="Let's learn A to Z!"
            visualText="ABC"
            accentClass="ll-card-capital"
          />
          <CategoryCard
            category="small"
            title="Small Letters"
            subtitle="Let's learn a to z!"
            visualText="abc"
            accentClass="ll-card-small"
          />
          <CategoryCard
            category="number"
            title="Numbers"
            subtitle="Let's learn 0 to 9!"
            visualText="123"
            accentClass="ll-card-number"
          />
        </section>
      </main>
    </div>
  );
}
