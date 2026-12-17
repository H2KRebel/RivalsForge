"use client";

import { Star } from "lucide-react";
import { useController } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { labelClass } from "./styles";

const LEVELS = [1, 2, 3, 4, 5] as const;

// A 1–5 star rating. Real radio inputs keep it keyboard accessible.
export function DifficultyField() {
  const { field } = useController<Hero, "stats.difficulty">({
    name: "stats.difficulty",
  });

  return (
    <fieldset>
      <legend className={`mb-1.5 ${labelClass}`}>Difficulty</legend>
      <div className="flex gap-1">
        {LEVELS.map((level) => (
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
