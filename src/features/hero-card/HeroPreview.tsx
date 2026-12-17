"use client";

import { Download } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { useBuilderStore } from "@/features/builder/store";
import { downloadCardPng, toFileName } from "./exportCard";
import { HeroCard } from "./HeroCard";

type Status = "idle" | "exporting" | "invalid" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  exporting: "",
  invalid: "Fill in the fields marked * before exporting.",
  failed: "The export didn't work. Please try again.",
};

// The live card (read from the store) and its Export PNG button.
export function HeroPreview() {
  const headingId = useId();
  const hero = useBuilderStore((state) => state.hero);
  const { trigger } = useFormContext<Hero>();
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleExport() {
    // Same rules as the form; jumps to the first field that needs fixing.
    const valid = await trigger(undefined, { shouldFocus: true });
    if (!valid) {
      setStatus("invalid");
      return;
    }
    if (!cardRef.current) return;

    setStatus("exporting");
    try {
      await downloadCardPng(cardRef.current, toFileName(hero.name));
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 id={headingId} className="text-lg font-semibold">
          Preview
        </h2>
        <button
          type="button"
          onClick={handleExport}
          disabled={status === "exporting"}
          className="flex items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-sm font-semibold text-page hover:brightness-110 disabled:opacity-60"
        >
          <Download aria-hidden="true" className="size-4" />
          {status === "exporting" ? "Exporting…" : "Export PNG"}
        </button>
      </div>
      <p role="status" className="text-sm text-red-400 empty:hidden">
        {MESSAGES[status]}
      </p>
      <div className="max-w-full overflow-x-auto">
        <HeroCard hero={hero} ref={cardRef} />
      </div>
    </section>
  );
}
