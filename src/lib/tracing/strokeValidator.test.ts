import assert from "node:assert/strict";
import { ALL_CHARACTERS } from "@/data/characters";
import { validateStrokeAttempt } from "./strokeValidator";

export function runStrokeValidatorTests(): void {
  assert.equal(ALL_CHARACTERS.length, 62, "Expected all 62 characters");

  for (const char of ALL_CHARACTERS) {
    for (const stroke of char.strokes) {
      // 1. Valid tracing following checkpoints
      const validPoints =
        stroke.checkpoints.length >= 2
          ? stroke.checkpoints
          : [stroke.startPoint, stroke.endPoint];
      const validResult = validateStrokeAttempt(validPoints, stroke);
      assert.equal(
        validResult.valid,
        true,
        `Expected valid trace for ${char.symbol} (${stroke.id}), got ${validResult.reason}`
      );

      // 2. Wrong starting point
      const wrongStart = [
        { x: (stroke.startPoint.x + 150) % 300, y: (stroke.startPoint.y + 150) % 300 },
        ...validPoints.slice(1),
      ];
      const wrongStartResult = validateStrokeAttempt(wrongStart, stroke);
      assert.equal(
        wrongStartResult.valid,
        false,
        `Expected wrong-start rejection for ${char.symbol} (${stroke.id})`
      );

      // 3. Incomplete stroke (only 2 points near start)
      const incomplete = [stroke.startPoint, { x: stroke.startPoint.x + 2, y: stroke.startPoint.y + 2 }];
      if (stroke.checkpoints.length > 2) {
        const incompleteResult = validateStrokeAttempt(incomplete, stroke);
        assert.equal(
          incompleteResult.valid,
          false,
          `Expected incomplete rejection for ${char.symbol} (${stroke.id})`
        );
      }

      // 4. Random scribble off-path
      const scribble = [
        stroke.startPoint,
        { x: 10, y: 10 },
        { x: 290, y: 10 },
        { x: 10, y: 290 },
        { x: 290, y: 290 },
      ];
      const scribbleResult = validateStrokeAttempt(scribble, stroke);
      assert.equal(
        scribbleResult.valid,
        false,
        `Expected off-path rejection for ${char.symbol} (${stroke.id})`
      );
    }
  }
}
