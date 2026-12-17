"use client";

import { Download } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useFormContext, useFormState } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { useBuilderStore } from "@/features/builder/store";
import { downloadCardPng, toFileName } from "./exportCard";
import { FitToWidth } from "./FitToWidth";
import { HeroCard } from "./HeroCard";

type Status = "idle" | "exporting" | "invalid" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  exporting: "",
  invalid: "Fill in the fields marked * before exporting.",
  failed: "The export didn't work. Please try again.",
};

type Props = {
  // Called when Export finds fields to fix, so a hidden form can be shown.
  onInvalid?: () => void;
};

// The live card (read from the store) and its Export PNG button.
export function HeroPreview({ onInvalid }: Props) {
  const headingId = useId();
  const hero = useBuilderStore((state) => state.hero);
  const { trigger } = useFormContext<Hero>();
  const { errors } = useFormState<Hero>();
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleExport() {
    // Same rules as the form; jumps to the first field that needs fixing.
    const valid = await trigger(undefined, { shouldFocus: true });
    if (!valid) {
      setStatus("invalid");
      onInvalid?.();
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
    <section
      aria-labelledby={headingId}
      className="mx-auto flex w-full max-w-[600px] flex-col gap-3"
    >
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
        {/* Drop the reminder once every field marked * is filled in. */}
        {status === "invalid" && Object.keys(errors).length === 0
          ? ""
          : MESSAGES[status]}
      </p>
      <FitToWidth>
        <HeroCard hero={hero} ref={cardRef} />
      </FitToWidth>
    </section>
  );
}
