"use client";

import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { TextPath } from "../types";

type Props = {
  name: TextPath;
  legend: string;
  options: readonly { value: string; label: string }[];
};

// A radio group styled as buttons. Real radio inputs keep it keyboard
// accessible: Tab moves into the group, arrow keys change the choice.
export function OptionGroup({ name, legend, options }: Props) {
  const { register } = useFormContext<Hero>();

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              type="radio"
              value={option.value}
              {...register(name)}
              className="peer sr-only"
            />
            <span className="block rounded-md border border-line px-3 py-1.5 text-sm ring-offset-2 ring-offset-panel peer-checked:border-brand peer-checked:bg-brand peer-checked:font-semibold peer-checked:text-page peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
