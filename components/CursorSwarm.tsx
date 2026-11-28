"use client";

import { useEffect, useState } from "react";

type CursorPosition = {
  x: number;
  y: number;
};

type TargetBox = CursorPosition & {
  width: number;
  height: number;
  id: string;
};

type CursorSwarmProps = {
  targetIds: string[];
  active: boolean;
  faded: boolean;
  paused: boolean;
};

const COLORS = ["#70e6dc", "#b197e5", "#82b5d3", "#d69ab6", "#d8c5f4", "#b5f3ed"];
const LABELS = ["type", "copy", "layout", "color", "motion", "pixels"];
const BOOT_POSITIONS: CursorPosition[] = [
  { x: 46, y: 44 }, { x: 53, y: 43 }, { x: 56, y: 48 }, { x: 52, y: 56 },
  { x: 45, y: 57 }, { x: 41, y: 50 }, { x: 48, y: 40 }, { x: 58, y: 42 },
  { x: 60, y: 53 }, { x: 54, y: 60 }, { x: 43, y: 61 }, { x: 38, y: 53 },
  { x: 41, y: 42 }, { x: 49, y: 37 }, { x: 57, y: 38 }, { x: 62, y: 47 },
  { x: 58, y: 59 }, { x: 47, y: 63 },
];

export default function CursorSwarm({ targetIds, active, faded, paused }: CursorSwarmProps) {
  const [positions, setPositions] = useState<CursorPosition[]>(BOOT_POSITIONS);
  const [positionsArePercent, setPositionsArePercent] = useState(true);
  const [boxes, setBoxes] = useState<TargetBox[]>([]);
  const targetKey = targetIds.join("|");

  useEffect(() => {
    if (!active || targetIds.length === 0) {
      if (!faded) {
        setPositions(BOOT_POSITIONS);
        setPositionsArePercent(true);
      }
      setBoxes([]);
      return;
    }

    setPositionsArePercent(false);
    let frameId = 0;
    const updatePositions = () => {
      const nextBoxes = targetIds.flatMap((id) => {
        const element = document.getElementById(id);
        if (!element) return [];
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return [];
        return [{ id, x: rect.left, y: rect.top, width: rect.width, height: rect.height }];
      });
      setBoxes(nextBoxes);

      if (nextBoxes.length === 0) return;
      const nextPositions = BOOT_POSITIONS.map((_, index) => {
        const targetIndex = index % nextBoxes.length;
        const box = nextBoxes[targetIndex];
        const localIndex = Math.floor(index / nextBoxes.length);
        const columns = Math.max(2, Math.ceil(Math.sqrt(18 / nextBoxes.length)));
        const column = localIndex % columns;
        const row = Math.floor(localIndex / columns);
        const xRatio = 0.16 + (column / Math.max(columns - 1, 1)) * 0.68;
        const yRatio = 0.18 + (row / Math.max(Math.ceil(18 / nextBoxes.length / columns), 1)) * 0.58;
        return {
          x: Math.min(window.innerWidth - 10, Math.max(10, box.x + box.width * xRatio)),
          y: Math.min(window.innerHeight - 10, Math.max(10, box.y + box.height * yRatio)),
        };
      });
      setPositions(nextPositions);
    };
    const scheduleUpdate = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updatePositions);
    };

    updatePositions();
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
    };
  }, [active, faded, targetKey, targetIds]);

  return (
    <div className={`cursor-layer${active ? " cursor-layer-active" : ""}${faded ? " cursor-layer-faded" : ""}${paused ? " cursor-layer-paused" : ""}`} aria-hidden="true">
      <div className="measurement-layer">
        {boxes.map((box) => (
          <div
            className="measurement-box"
            key={box.id}
            style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
          >
            <span>{Math.round(box.width)} × {Math.round(box.height)}</span>
          </div>
        ))}
      </div>
      {positions.map((position, index) => (
        <div
          className="cursor-agent"
          key={index}
          style={{
            left: positionsArePercent ? `${position.x}%` : position.x,
            top: positionsArePercent ? `${position.y}%` : position.y,
            color: COLORS[index % COLORS.length],
            transitionDelay: `${(index % 6) * 35}ms`,
          }}
        >
          <svg viewBox="0 0 18 23" focusable="false">
            <path d="M2 1.5 16 14l-6.4.9-2.7 6.2L2 1.5Z" fill="currentColor" stroke="#111310" strokeWidth="1.25" />
          </svg>
          {index % 3 === 0 && <small>{LABELS[index % LABELS.length]}</small>}
        </div>
      ))}
    </div>
  );
}
