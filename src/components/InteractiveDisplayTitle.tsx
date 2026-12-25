"use client";

import { useReducedMotion } from "./useReducedMotion";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface LineConfig {
  text: string;
  accent?: boolean;
  validIndices: number[];
}

const LINES: LineConfig[] = [
  {
    text: "IBRA KHALID",
    accent: false,
    validIndices: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10],
  },
  {
    text: "LONDANG",
    accent: true,
    validIndices: [0, 1, 2, 3, 4, 5, 6],
  },
];

export function InteractiveDisplayTitle() {
  const title = useRef<HTMLHeadingElement>(null);
  const visible = useInView(title);
  const shouldReduceMotion = useReducedMotion();

  // Independent autonomous active index for each line (like a graphic design vector sweep)
  const [autoIdx0, setAutoIdx0] = useState(0);
  const [autoIdx1, setAutoIdx1] = useState(4);

  // User pointer override (takes immediate priority over autonomous glide)
  const [hoverTarget, setHoverTarget] = useState<{
    line: number;
    char: number;
  } | null>(null);
  const [boxMetrics, setBoxMetrics] = useState<
    Record<number, { char: string; w: number; h: number }>
  >({});
  const [pointerOffset, setPointerOffset] = useState<{
    x: number;
    y: number;
    r: number;
    dx: number;
    dy: number;
  }>({ x: 0, y: 0, r: 0, dx: 0, dy: 0 });

  const spanRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  // Autonomous smooth glide on Line 1 & Line 2 when not hovered
  useEffect(() => {
    if (!visible || shouldReduceMotion || hoverTarget !== null) return;

    const timer0 = window.setInterval(() => {
      setAutoIdx0((prev) => (prev + 1) % LINES[0].validIndices.length);
    }, 1350);

    const timer1 = window.setInterval(() => {
      setAutoIdx1((prev) => (prev - 1 + LINES[1].validIndices.length) % LINES[1].validIndices.length);
    }, 1650);

    return () => {
      window.clearInterval(timer0);
      window.clearInterval(timer1);
    };
  }, [visible, shouldReduceMotion, hoverTarget]);

  const activeChar0 =
    hoverTarget?.line === 0
      ? hoverTarget.char
      : LINES[0].validIndices[autoIdx0];
  const activeChar1 =
    hoverTarget?.line === 1
      ? hoverTarget.char
      : LINES[1].validIndices[autoIdx1];

  // Measure active glyph dimensions so the vector readout shows real pixel dimensions
  useEffect(() => {
    const next: Record<number, { char: string; w: number; h: number }> = {};
    [
      { line: 0, charIdx: activeChar0 },
      { line: 1, charIdx: activeChar1 },
    ].forEach(({ line, charIdx }) => {
      const el = spanRefs.current[`${line}-${charIdx}`];
      if (el) {
        const rect = el.getBoundingClientRect();
        next[line] = {
          char: LINES[line].text[charIdx] ?? "",
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        };
      }
    });
    setBoxMetrics(next);
  }, [activeChar0, activeChar1]);

  const handleEnter = (lineIdx: number, charIdx: number) => {
    setHoverTarget({ line: lineIdx, char: charIdx });
  };

  const handleMove = (
    lineIdx: number,
    charIdx: number,
    e: React.PointerEvent<HTMLSpanElement>
  ) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    if (hoverTarget?.line !== lineIdx || hoverTarget?.char !== charIdx) {
      setHoverTarget({ line: lineIdx, char: charIdx });
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setPointerOffset({
      x: nx * 6,
      y: ny * 6 - 4,
      r: nx * 4.5,
      dx: Math.round(nx * 16),
      dy: Math.round(ny * 16),
    });
  };

  const handleLeaveContainer = () => {
    setHoverTarget(null);
    setPointerOffset({ x: 0, y: 0, r: 0, dx: 0, dy: 0 });
  };

  return (
    <h1
      ref={title}
      aria-label="Ibra Khalid Londang"
      onPointerLeave={handleLeaveContainer}
      className="mt-6 select-none text-[clamp(2.2rem,11.2vw,3.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] md:mt-8 md:text-[clamp(2.55rem,6.5vw,5.2rem)]"
    >
      {LINES.map((line, lineIdx) => {
        const activeCharForLine = lineIdx === 0 ? activeChar0 : activeChar1;
        const isLineHovered = hoverTarget?.line === lineIdx;
        const strokeColor = line.accent ? "var(--accent)" : "var(--ink-primary)";
        const boxBorderClass = line.accent
          ? "border-accent/90"
          : "border-ink/85";
        const handleBgClass = line.accent ? "bg-accent" : "bg-ink";
        const readoutColorClass = line.accent
          ? "text-accent"
          : "text-ink/85";
        const metrics = boxMetrics[lineIdx];

        return (
          <span
            key={line.text}
            aria-hidden="true"
            className={`block ${
              line.accent ? "text-accent" : "text-ink"
            }`}
          >
            {line.text.split("").map((char, charIdx) => {
              if (char === " ") {
                return (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className="inline-block w-[0.26em]"
                  >
                    &nbsp;
                  </span>
                );
              }

              const key = `${lineIdx}-${charIdx}`;
              const isActive = activeCharForLine === charIdx;
              const isNeighbor = Math.abs(activeCharForLine - charIdx) === 1;
              const isHoveredThis =
                isLineHovered && hoverTarget?.char === charIdx;

              return (
                <motion.span
                  key={key}
                  ref={(el) => {
                    spanRefs.current[key] = el;
                  }}
                  onPointerEnter={() => handleEnter(lineIdx, charIdx)}
                  onPointerMove={(e) => handleMove(lineIdx, charIdx, e)}
                  onClick={() => handleEnter(lineIdx, charIdx)}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : isHoveredThis
                        ? {
                            x: pointerOffset.x,
                            y: pointerOffset.y || -4,
                            rotate: pointerOffset.r,
                          }
                        : isActive
                          ? { x: 0, y: -3, rotate: 0 }
                          : isNeighbor
                            ? { x: 0, y: -1.5, rotate: 0 }
                            : { x: 0, y: 0, rotate: 0 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 22,
                    mass: 0.65,
                  }}
                  style={
                    isActive
                      ? {
                          color: line.accent ? "var(--accent)" : "var(--ink-secondary)",
                          WebkitTextStroke: `1.5px ${strokeColor}`,
                        }
                      : undefined
                  }
                  className="relative inline-block cursor-crosshair px-[0.015em] transition-colors duration-200"
                >
                  {/* Smoothly gliding vector bounding box with corner anchor handles */}
                  {isActive && (
                    <motion.span
                      layoutId={`vector-box-line-${lineIdx}`}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 26,
                      }}
                      aria-hidden="true"
                      className={`pointer-events-none absolute block -inset-x-[2px] -inset-y-[1px] border border-dashed md:-inset-x-[3px] md:-inset-y-[2px] ${boxBorderClass}`}
                    >
                      <span
                        className={`absolute -left-[2.5px] -top-[2.5px] h-[4px] w-[4px] md:-left-[3px] md:-top-[3px] md:h-[5px] md:w-[5px] ${handleBgClass}`}
                      />
                      <span
                        className={`absolute -right-[2.5px] -top-[2.5px] h-[4px] w-[4px] md:-right-[3px] md:-top-[3px] md:h-[5px] md:w-[5px] ${handleBgClass}`}
                      />
                      <span
                        className={`absolute -bottom-[2.5px] -left-[2.5px] h-[4px] w-[4px] md:-bottom-[3px] md:-left-[3px] md:h-[5px] md:w-[5px] ${handleBgClass}`}
                      />
                      <span
                        className={`absolute -bottom-[2.5px] -right-[2.5px] h-[4px] w-[4px] md:-bottom-[3px] md:-right-[3px] md:h-[5px] md:w-[5px] ${handleBgClass}`}
                      />
                      {lineIdx === 0 && metrics && (
                        <span
                          className={`absolute -top-5 left-0 whitespace-nowrap font-mono text-[9px] font-normal tracking-normal md:-top-6 md:text-[10px] ${readoutColorClass}`}
                        >
                          {isHoveredThis
                            ? `${pointerOffset.dx}, ${pointerOffset.dy}`
                            : `${metrics.char}  ${metrics.w} × ${metrics.h}`}
                        </span>
                      )}
                    </motion.span>
                  )}
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
