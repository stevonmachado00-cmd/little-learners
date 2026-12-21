"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "little-learners-sound-enabled";

export function useSoundPreference() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        setSoundEnabled(saved === "true");
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return { soundEnabled, toggleSound };
}
