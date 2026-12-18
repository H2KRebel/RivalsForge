"use client";

import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { TextPath } from "../types";

type Props = {
  name: TextPath;
  legend: string;
  options: readonly string[];
  labels?: Record<string, string>;
};

export function OptionGroup({ name, legend, options, labels }: Props) {
  const { register } = useFormContext<Hero>();

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              value={option}
              {...register(name)}
              className="peer sr-only"
            />
            <span className="block rounded-md border border-line px-3 py-1.5 text-sm ring-offset-2 ring-offset-panel peer-checked:border-brand peer-checked:bg-brand peer-checked:font-semibold peer-checked:text-page peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
              {labels?.[option] ?? option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
