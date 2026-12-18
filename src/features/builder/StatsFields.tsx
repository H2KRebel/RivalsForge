"use client";

import { Star } from "lucide-react";
import { useController } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";
import { labelClass } from "./ui/styles";

export function StatsFields() {
  return (
    <FormSection title="Stats">
      <div className="grid grid-cols-2 gap-4">
        <NumberField name="stats.health" label="Health" />
        <NumberField name="stats.speed" label="Movement speed" unit="m/s" />
      </div>
      <DifficultyField />
    </FormSection>
  );
}

function DifficultyField() {
  const { field } = useController<Hero, "stats.difficulty">({
    name: "stats.difficulty",
  });

  return (
    <fieldset>
      <legend className={`mb-1.5 ${labelClass}`}>Difficulty</legend>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <label key={level} className="cursor-pointer">
            <input
              type="radio"
              name={field.name}
              value={level}
              checked={field.value === level}
              onChange={() => field.onChange(level)}
              onBlur={field.onBlur}
              className="peer sr-only"
            />
            <Star
              aria-hidden="true"
              className={`size-7 rounded-sm peer-focus-visible:ring-2 peer-focus-visible:ring-brand ${
                level <= field.value ? "fill-brand text-brand" : "text-muted"
              }`}
            />
            <span className="sr-only">
              {level} {level === 1 ? "star" : "stars"}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
