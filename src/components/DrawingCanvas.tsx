"use client";

import { useRef, useState } from "react";
import {
  isPointNearStroke,
  validateStrokeAttempt,
} from "@/lib/tracing/strokeValidator";
import { Point, Stroke } from "@/types";

interface DrawingCanvasProps {
  clearKey: number;
  disabled?: boolean;
  activeStroke?: Stroke;
  onStrokeComplete?: (strokeId: string) => void;
  onStrokeInvalid?: (reason?: string) => void;
}

export function DrawingCanvas({
  clearKey,
  disabled = false,
  activeStroke,
  onStrokeComplete,
  onStrokeInvalid,
}: DrawingCanvasProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pointsRef = useRef<Point[]>([]);
  const [paths, setPaths] = useState<string[]>([]);
  const [activePoints, setActivePoints] = useState<Point[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isOffPath, setIsOffPath] = useState(false);

  const getRelativePoint = (
    e: React.PointerEvent<SVGSVGElement>
  ): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (ctm) {
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        ctm.inverse()
      );
      return { x: pt.x, y: pt.y };
    }
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * 300,
      y: ((e.clientY - rect.top) / rect.height) * 300,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getRelativePoint(e);
    if (!pt) return;
    setIsDrawing(true);
    pointsRef.current = [pt];
    setActivePoints([pt]);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing || disabled) return;
    const pt = getRelativePoint(e);
    if (!pt) return;
    if (activeStroke) {
      setIsOffPath(!isPointNearStroke(pt, activeStroke));
    }
    pointsRef.current = [...pointsRef.current, pt];
    setActivePoints(pointsRef.current);
  };

  const finishStroke = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setIsOffPath(false);
    const points = pointsRef.current;
    pointsRef.current = [];
    if (points.length > 0) {
      if (activeStroke) {
        const result = validateStrokeAttempt(points, activeStroke);
        if (result.valid) {
          const d = points
            .map(
              (p, idx) =>
                `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
            )
            .join(" ");
          setPaths((prev) => [...prev, d]);
          onStrokeComplete?.(activeStroke.id);
        } else {
          onStrokeInvalid?.(result.reason);
        }
      } else {
        const d = points
          .map(
            (p, idx) =>
              `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
          )
          .join(" ");
        setPaths((prev) => [...prev, d]);
      }
    }
    setActivePoints([]);
  };

  const activePathD =
    activePoints.length > 0
      ? activePoints
          .map(
            (p, idx) =>
              `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
          )
          .join(" ")
      : "";

  return (
    <svg
      key={clearKey}
      ref={svgRef}
      className="ll-drawing-canvas"
      style={{ touchAction: "none" }}
      viewBox="0 0 300 300"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishStroke}
      onPointerCancel={finishStroke}
      aria-label="Tracing canvas"
    >
      {paths.map((d, idx) => (
        <path key={idx} d={d} className="ll-user-stroke" />
      ))}
      {activePathD && (
        <path
          d={activePathD}
          className={`ll-user-stroke ll-user-stroke-active${
            isOffPath ? " ll-user-stroke-offpath" : ""
          }`}
        />
      )}
    </svg>
  );
}
