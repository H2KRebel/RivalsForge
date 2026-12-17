"use client";

import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { BooleanPath } from "../types";

type Props = {
  name: BooleanPath;
  label: string;
  /** Muted text after the label, e.g. an example. */
  hint?: string;
};

// An on/off switch that shows or hides an optional part of the hero.
export function CheckboxField({ name, label, hint }: Props) {
  const { register } = useFormContext<Hero>();

  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
      <input
        type="checkbox"
        {...register(name)}
        className="size-4 accent-brand"
      />
      {label}
      {hint && <span className="font-normal text-muted">({hint})</span>}
    </label>
  );
}
