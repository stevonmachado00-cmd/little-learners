import { CharacterCategory } from "@/types";

const DEVICE_ID_KEY = "ll_device_id";
const PENDING_PREFIX = "ll_pending_progress_";

export interface ProgressPayload {
  deviceId: string;
  category: CharacterCategory;
  lastCompletedCharacter: string | null;
  currentIndex: number;
}

export function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `ll-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

function getPendingKey(category: CharacterCategory): string {
  return `${PENDING_PREFIX}${category}`;
}

export async function fetchCategoryProgress(
  deviceId: string,
  category: CharacterCategory
): Promise<{ currentIndex: number; lastCompletedCharacter: string | null } | null> {
  if (!deviceId) return null;
  try {
    const res = await fetch(
      `/api/progress?deviceId=${encodeURIComponent(deviceId)}&category=${encodeURIComponent(category)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.progress) return null;
    return {
      currentIndex: data.progress.currentIndex ?? 0,
      lastCompletedCharacter: data.progress.lastCompletedCharacter ?? null,
    };
  } catch {
    return null;
  }
}

export async function saveCategoryProgress(
  payload: ProgressPayload
): Promise<boolean> {
  if (!payload.deviceId) return false;
  try {
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(getPendingKey(payload.category));
    }
    return true;
  } catch {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        getPendingKey(payload.category),
        JSON.stringify(payload)
      );
    }
    return false;
  }
}

export async function flushPendingProgress(
  category: CharacterCategory
): Promise<void> {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(getPendingKey(category));
  if (!raw) return;
  try {
    const payload = JSON.parse(raw) as ProgressPayload;
    await saveCategoryProgress(payload);
  } catch {
    // Ignore malformed cache
  }
}
