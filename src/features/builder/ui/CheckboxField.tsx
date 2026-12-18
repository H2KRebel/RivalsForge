"use client";

import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { BooleanPath } from "../types";

type Props = {
  name: BooleanPath;
  label: string;
  hint?: string;
};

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
