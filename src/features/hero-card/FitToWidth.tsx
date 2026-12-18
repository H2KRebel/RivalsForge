"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function FitToWidth({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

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
