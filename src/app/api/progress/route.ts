import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";
import { CharacterCategory } from "@/types";

const VALID_CATEGORIES: CharacterCategory[] = ["capital", "small", "number"];

function isValidCategory(value: unknown): value is CharacterCategory {
  return (
    typeof value === "string" &&
    VALID_CATEGORIES.includes(value as CharacterCategory)
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const deviceId = searchParams.get("deviceId")?.trim();
  const category = searchParams.get("category")?.trim();

  if (!deviceId) {
    return NextResponse.json(
      { error: "deviceId is required" },
      { status: 400 }
    );
  }

  if (category && !isValidCategory(category)) {
    return NextResponse.json(
      { error: "Invalid category" },
      { status: 400 }
    );
  }

  try {
    if (category) {
      const progress = await prisma.deviceProgress.findUnique({
        where: {
          deviceId_category: { deviceId, category },
        },
      });
      return NextResponse.json({ progress: progress ?? null });
    }

    const progressList = await prisma.deviceProgress.findMany({
      where: { deviceId },
    });
    return NextResponse.json({ progress: progressList });
  } catch (error) {
    console.error("Failed to fetch progress:", error);
    return NextResponse.json(
      { error: "Unable to load progress" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { deviceId, category, lastCompletedCharacter, currentIndex } =
    body as Record<string, unknown>;

  if (typeof deviceId !== "string" || deviceId.trim().length === 0) {
    return NextResponse.json(
      { error: "deviceId must be a non-empty string" },
      { status: 400 }
    );
  }

  if (!isValidCategory(category)) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }

  if (
    typeof currentIndex !== "number" ||
    !Number.isInteger(currentIndex) ||
    currentIndex < 0
  ) {
    return NextResponse.json(
      { error: "currentIndex must be a non-negative integer" },
      { status: 400 }
    );
  }

  if (
    lastCompletedCharacter !== undefined &&
    lastCompletedCharacter !== null &&
    typeof lastCompletedCharacter !== "string"
  ) {
    return NextResponse.json(
      { error: "lastCompletedCharacter must be a string or null" },
      { status: 400 }
    );
  }

  try {
    const progress = await prisma.deviceProgress.upsert({
      where: {
        deviceId_category: {
          deviceId: deviceId.trim(),
          category,
        },
      },
      update: {
        lastCompletedCharacter: lastCompletedCharacter ?? null,
        currentIndex,
      },
      create: {
        deviceId: deviceId.trim(),
        category,
        lastCompletedCharacter: lastCompletedCharacter ?? null,
        currentIndex,
      },
    });

    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Failed to save progress:", error);
    return NextResponse.json(
      { error: "Unable to save progress" },
      { status: 500 }
    );
  }
}
