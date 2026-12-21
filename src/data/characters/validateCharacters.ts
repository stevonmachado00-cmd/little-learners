import { Character, CharacterCategory, Point } from "@/types";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function isValidCoordinate(point: Point | undefined): boolean {
  if (!point) return false;
  return (
    typeof point.x === "number" &&
    typeof point.y === "number" &&
    Number.isFinite(point.x) &&
    Number.isFinite(point.y) &&
    point.x >= 0 &&
    point.x <= 300 &&
    point.y >= 0 &&
    point.y <= 300
  );
}

function isValidSvgPath(path: string): boolean {
  const trimmed = path.trim();
  return trimmed.length > 0 && /^[Mm]\s*-?\d/.test(trimmed);
}

export function validateCharacters(
  characters: Character[],
  expectedCategory?: CharacterCategory
): ValidationResult {
  const errors: string[] = [];
  const seenCharIds = new Set<string>();

  for (const char of characters) {
    if (seenCharIds.has(char.id)) {
      errors.push(`Duplicate character id: ${char.id}`);
    }
    seenCharIds.add(char.id);

    if (expectedCategory && char.category !== expectedCategory) {
      errors.push(
        `Character ${char.id} has category "${char.category}", expected "${expectedCategory}"`
      );
    }

    if (char.strokes.length === 0) {
      errors.push(`Character ${char.id} must have at least one stroke`);
    }

    if (char.totalStrokes !== char.strokes.length) {
      errors.push(
        `Character ${char.id} totalStrokes (${char.totalStrokes}) does not match strokes.length (${char.strokes.length})`
      );
    }

    const seenStrokeIds = new Set<string>();
    char.strokes.forEach((stroke, index) => {
      if (seenStrokeIds.has(stroke.id)) {
        errors.push(`Duplicate stroke id "${stroke.id}" in ${char.id}`);
      }
      seenStrokeIds.add(stroke.id);

      if (stroke.order !== index + 1) {
        errors.push(
          `Stroke "${stroke.id}" in ${char.id} has order ${stroke.order}, expected ${index + 1}`
        );
      }

      if (!isValidSvgPath(stroke.path)) {
        errors.push(`Stroke "${stroke.id}" in ${char.id} has invalid SVG path`);
      }

      if (!isValidCoordinate(stroke.startPoint)) {
        errors.push(
          `Stroke "${stroke.id}" in ${char.id} has invalid startPoint`
        );
      }

      if (!isValidCoordinate(stroke.endPoint)) {
        errors.push(
          `Stroke "${stroke.id}" in ${char.id} has invalid endPoint`
        );
      }

      if (!stroke.checkpoints || stroke.checkpoints.length < 2) {
        errors.push(
          `Stroke "${stroke.id}" in ${char.id} must have at least 2 checkpoints`
        );
      } else {
        stroke.checkpoints.forEach((cp, cpIdx) => {
          if (!isValidCoordinate(cp)) {
            errors.push(
              `Checkpoint ${cpIdx} in stroke "${stroke.id}" (${char.id}) is invalid`
            );
          }
        });
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
