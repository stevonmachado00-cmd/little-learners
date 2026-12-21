import { Point, Stroke } from "@/types";

export interface TracingConfig {
  /** Max distance (in SVG 300x300 units) allowed from stroke.startPoint */
  startTolerance: number;
  /** Max distance allowed from each checkpoint to count as hit */
  checkpointTolerance: number;
  /** Max distance from any checkpoint before a point is considered off-path */
  offPathTolerance: number;
  /** Minimum fraction of checkpoints that must be hit in order (0..1) */
  minCoverageRatio: number;
  /** Minimum fraction of user points that must stay near the stroke path (0..1) */
  minOnPathRatio: number;
}

export const DEFAULT_TRACING_CONFIG: TracingConfig = {
  startTolerance: 42,
  checkpointTolerance: 45,
  offPathTolerance: 60,
  minCoverageRatio: 0.7,
  minOnPathRatio: 0.6,
};

export interface StrokeValidationResult {
  valid: boolean;
  reason?:
    | "too-short"
    | "wrong-start"
    | "off-path"
    | "incomplete"
    | "wrong-direction";
  coverage: number;
  onPathRatio: number;
}

export function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/**
 * Checks whether a pointer coordinate is reasonably close to any checkpoint
 * of the given stroke, used for real-time gentle visual guidance.
 */
export function isPointNearStroke(
  point: Point,
  stroke: Stroke,
  tolerance = DEFAULT_TRACING_CONFIG.offPathTolerance
): boolean {
  const targets =
    stroke.checkpoints.length > 0
      ? stroke.checkpoints
      : [stroke.startPoint, stroke.endPoint];
  return targets.some((cp) => distance(point, cp) <= tolerance);
}

/**
 * Validates a user's traced points against an expected Stroke using
 * starting-point proximity, sequential checkpoint coverage, and path adherence.
 */
export function validateStrokeAttempt(
  points: Point[],
  stroke: Stroke,
  overrides?: Partial<TracingConfig>
): StrokeValidationResult {
  const config: TracingConfig = { ...DEFAULT_TRACING_CONFIG, ...overrides };

  if (points.length < 2) {
    return {
      valid: false,
      reason: "too-short",
      coverage: 0,
      onPathRatio: 0,
    };
  }

  const startDist = distance(points[0], stroke.startPoint);
  if (startDist > config.startTolerance) {
    return {
      valid: false,
      reason: "wrong-start",
      coverage: 0,
      onPathRatio: 0,
    };
  }

  const checkpoints =
    stroke.checkpoints.length > 0
      ? stroke.checkpoints
      : [stroke.startPoint, stroke.endPoint];

  let nextIdx = 0;
  let onPathCount = 0;

  for (const pt of points) {
    if (isPointNearStroke(pt, stroke, config.offPathTolerance)) {
      onPathCount++;
    }

    // Advance sequentially through checkpoints (allow skipping at most 1 for fast swipes)
    if (nextIdx < checkpoints.length) {
      if (distance(pt, checkpoints[nextIdx]) <= config.checkpointTolerance) {
        nextIdx++;
      } else if (
        nextIdx + 1 < checkpoints.length &&
        distance(pt, checkpoints[nextIdx + 1]) <= config.checkpointTolerance
      ) {
        nextIdx += 2;
      }
    }
  }

  const coverage = nextIdx / checkpoints.length;
  const onPathRatio = onPathCount / points.length;

  if (onPathRatio < config.minOnPathRatio) {
    return {
      valid: false,
      reason: "off-path",
      coverage,
      onPathRatio,
    };
  }

  if (coverage < config.minCoverageRatio) {
    return {
      valid: false,
      reason: "incomplete",
      coverage,
      onPathRatio,
    };
  }

  return {
    valid: true,
    coverage,
    onPathRatio,
  };
}
