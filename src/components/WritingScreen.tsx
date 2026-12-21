"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CelebrationScreen } from "@/components/CelebrationScreen";
import { CharacterDisplay } from "@/components/CharacterDisplay";
import { DemonstrationButton } from "@/components/DemonstrationButton";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { RetryButton } from "@/components/RetryButton";
import { SoundToggle } from "@/components/SoundToggle";
import { getCharactersByCategory } from "@/data/characters";
import { CATEGORY_META } from "@/data/characters/mockCharacters";
import { useSoundPreference } from "@/hooks/useSoundPreference";
import { playCheerfulChime } from "@/lib/audio/soundEffects";
import {
  fetchCategoryProgress,
  flushPendingProgress,
  getOrCreateDeviceId,
  saveCategoryProgress,
} from "@/lib/progress/progressClient";
import { CharacterCategory } from "@/types";

interface WritingScreenProps {
  category: CharacterCategory;
}

export function WritingScreen({ category }: WritingScreenProps) {
  const characters = getCharactersByCategory(category);
  const meta = CATEGORY_META[category];
  const { soundEnabled, toggleSound } = useSoundPreference();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedStrokeIds, setCompletedStrokeIds] = useState<string[]>([]);
  const [clearKey, setClearKey] = useState(0);
  const [demoKey, setDemoKey] = useState(1);
  const [isDemonstrating, setIsDemonstrating] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCategoryDone, setIsCategoryDone] = useState(false);

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completingRef = useRef(false);
  const deviceIdRef = useRef<string>("");

  useEffect(() => {
    const deviceId = getOrCreateDeviceId();
    deviceIdRef.current = deviceId;

    let cancelled = false;
    (async () => {
      await flushPendingProgress(category);
      const saved = await fetchCategoryProgress(deviceId, category);
      if (!cancelled && saved && saved.currentIndex > 0) {
        const clamped = Math.min(saved.currentIndex, characters.length - 1);
        setCurrentIndex(clamped);
      }
    })();

    return () => {
      cancelled = true;
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    };
  }, [category, characters.length]);

  const currentCharacter = characters[currentIndex];
  const activeStroke = currentCharacter.strokes[completedStrokeIds.length];

  const handleRetry = () => {
    if (isCompleting) return;
    setCompletedStrokeIds([]);
    setClearKey((prev) => prev + 1);
  };

  const handleStrokeComplete = (strokeId: string) => {
    if (completingRef.current || isCompleting || isCategoryDone) return;
    if (completedStrokeIds.includes(strokeId)) return;

    const next = [...completedStrokeIds, strokeId];
    setCompletedStrokeIds(next);

    if (next.length >= currentCharacter.strokes.length) {
      handleTestComplete();
    }
  };

  const handleReplayDemo = () => {
    if (isCompleting) return;
    setIsDemonstrating(true);
    setDemoKey((prev) => prev + 1);
  };

  const handleTestComplete = () => {
    if (completingRef.current || isCompleting || isCategoryDone) return;
    completingRef.current = true;
    setIsCompleting(true);
    playCheerfulChime(soundEnabled);

    const nextIndex =
      currentIndex + 1 < characters.length ? currentIndex + 1 : currentIndex;
    void saveCategoryProgress({
      deviceId: deviceIdRef.current || getOrCreateDeviceId(),
      category,
      lastCompletedCharacter: currentCharacter.id,
      currentIndex: nextIndex,
    });

    advanceTimerRef.current = setTimeout(() => {
      if (currentIndex + 1 < characters.length) {
        setCurrentIndex((prev) => prev + 1);
        setCompletedStrokeIds([]);
        setClearKey((prev) => prev + 1);
        setDemoKey((prev) => prev + 1);
        setIsDemonstrating(true);
        completingRef.current = false;
        setIsCompleting(false);
      } else {
        completingRef.current = false;
        setIsCompleting(false);
        setIsCategoryDone(true);
      }
    }, 2000);
  };

  const handleRestartCategory = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    completingRef.current = false;
    setCurrentIndex(0);
    setCompletedStrokeIds([]);
    setClearKey((prev) => prev + 1);
    setDemoKey((prev) => prev + 1);
    setIsDemonstrating(true);
    setIsCompleting(false);
    setIsCategoryDone(false);
  };

  if (isCategoryDone) {
    return (
      <div className="ll-writing-page">
        <CelebrationScreen
          mode="category"
          categoryTitle={meta.title}
          onRestart={handleRestartCategory}
        />
      </div>
    );
  }

  return (
    <div className="ll-writing-page">
      <header className="ll-writing-header">
        <Link href="/" className="ll-icon-btn ll-home-btn" aria-label="Go home">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"
              fill="currentColor"
            />
          </svg>
          <span className="ll-btn-label">Home</span>
        </Link>

        <div className="ll-writing-title-group">
          <span className="ll-category-pill">{meta.title}</span>
          <span className="ll-counter-pill">
            {currentIndex + 1} of {characters.length}
          </span>
        </div>

        <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />
      </header>

      <main className="ll-writing-main">
        <div
          key={currentCharacter.id}
          className="ll-writing-board ll-char-enter"
        >
          <CharacterDisplay
            character={currentCharacter}
            isDemonstrating={isDemonstrating}
            demoKey={demoKey}
            completedStrokeIds={completedStrokeIds}
          />
          <DrawingCanvas
            clearKey={clearKey}
            disabled={isCompleting}
            activeStroke={activeStroke}
            onStrokeComplete={handleStrokeComplete}
          />

          {isCompleting && <CelebrationScreen mode="character" />}
        </div>
      </main>

      <footer className="ll-writing-footer">
        <div className="ll-controls-row">
          <RetryButton onClick={handleRetry} disabled={isCompleting} />
          <DemonstrationButton
            onClick={handleReplayDemo}
            disabled={isCompleting}
          />
          <button
            type="button"
            className="ll-action-btn ll-test-complete-btn"
            onClick={handleTestComplete}
            disabled={
              isCompleting ||
              completedStrokeIds.length < currentCharacter.strokes.length
            }
          >
            Done
          </button>
        </div>
        <ProgressIndicator
          current={currentIndex + 1}
          total={characters.length}
        />
      </footer>
    </div>
  );
}
