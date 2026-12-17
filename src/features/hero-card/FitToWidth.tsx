"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Shrinks fixed-width content (the 600px card) to fit narrow screens. Only
// this wrapper is scaled, so the card itself keeps its real size for export.
export function FitToWidth({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    // Runs on mount and whenever the space or the card's size changes.
    const observer = new ResizeObserver(() => {
      const next = Math.min(1, outer.clientWidth / inner.offsetWidth);
      setScale(next);
      setHeight(inner.offsetHeight * next);
    });
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  const shrunk = scale < 1;

  return (
    <div
      ref={outerRef}
      className="overflow-hidden"
      // A transform doesn't change layout size, so set the shrunk height here.
      style={shrunk ? { height } : undefined}
    >
      <div
        ref={innerRef}
        className="w-max origin-top-left"
        style={shrunk ? { transform: `scale(${scale})` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
