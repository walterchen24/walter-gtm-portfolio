"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Horizontal-scroll container for diagrams. Shows the scroll cue only when
 * the content actually overflows, at any viewport width, instead of guessing
 * from a breakpoint.
 */
export default function ScrollRegion({ children }: { children: ReactNode }) {
  const regionRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const check = () => setOverflowing(el.scrollWidth > el.clientWidth + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={regionRef}
        tabIndex={0}
        aria-label="Scrollable diagram"
        className="overflow-x-auto"
      >
        {children}
      </div>
      {overflowing && (
        <p className="mt-3 text-xs text-ink-muted">Scroll for full diagram →</p>
      )}
    </>
  );
}
