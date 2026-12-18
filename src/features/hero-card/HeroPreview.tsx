"use client";

import { Download, Link2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useFormContext, useFormState } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { useBuilderStore } from "@/features/builder/store";
import { createShareUrl } from "@/features/share/shareLink";
import { downloadCardPng, toFileName } from "./exportCard";
import { FitToWidth } from "./FitToWidth";
import { HeroCard } from "./HeroCard";

type Status =
  "idle" | "exporting" | "invalid" | "failed" | "copied" | "copyFailed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  exporting: "",
  invalid: "Fill in the fields marked * before exporting.",
  failed: "The export didn't work. Please try again.",
  copied: "Link copied. Links carry the text, not uploaded images.",
  copyFailed: "Couldn't copy the link. Please try again.",
};

const OK_STATUSES: readonly Status[] = ["idle", "exporting", "copied"];

const actionClass =
  "flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold disabled:opacity-60";

type Props = {
  onInvalid?: () => void;
};

export function HeroPreview({ onInvalid }: Props) {
  const headingId = useId();
  const hero = useBuilderStore((state) => state.hero);
  const { trigger } = useFormContext<Hero>();
  const { errors } = useFormState<Hero>();
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(
        createShareUrl(hero, window.location.href),
      );
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  }

  async function handleExport() {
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

  const message =
    status === "invalid" && Object.keys(errors).length === 0
      ? ""
      : MESSAGES[status];

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto flex w-full max-w-[600px] flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={headingId} className="text-lg font-semibold">
          Preview
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className={`${actionClass} border border-line hover:border-brand`}
          >
            <Link2 aria-hidden="true" className="size-4" />
            Copy link
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={status === "exporting"}
            className={`${actionClass} bg-brand text-page hover:brightness-110`}
          >
            <Download aria-hidden="true" className="size-4" />
            {status === "exporting" ? "Exporting…" : "Export PNG"}
          </button>
        </div>
      </div>
      <p
        role="status"
        className={`text-sm empty:hidden ${OK_STATUSES.includes(status) ? "text-muted" : "text-red-400"}`}
      >
        {message}
      </p>
      <FitToWidth>
        <HeroCard hero={hero} ref={cardRef} />
      </FitToWidth>
    </section>
  );
}
