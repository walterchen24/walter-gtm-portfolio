"use client";

import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  getText: () => string;
  idleLabel?: string;
};

type Status = "idle" | "copied" | "error";

const RESET_DELAY_MS = 2000;
const SUCCESS_ANNOUNCEMENT = "Brief copied to clipboard";
const FAILURE_MESSAGE = "Copy failed. Select the text manually.";

export default function CopyButton({ getText, idleLabel = "Copy" }: CopyButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleClick() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    try {
      await navigator.clipboard.writeText(getText());
    } catch {
      setStatus("error");
      return;
    }
    setStatus("copied");
    timeoutRef.current = setTimeout(() => setStatus("idle"), RESET_DELAY_MS);
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleClick}
        className="rounded border border-line px-3 py-1.5 text-sm text-ink motion-safe:transition-colors hover:border-accent hover:text-accent"
      >
        {status === "copied" ? "Copied" : idleLabel}
      </button>
      <span aria-live="polite" className="sr-only">
        {status === "copied" ? SUCCESS_ANNOUNCEMENT : ""}
      </span>
      {status === "error" && (
        <span role="alert" className="text-sm text-ink-muted">
          {FAILURE_MESSAGE}
        </span>
      )}
    </div>
  );
}
