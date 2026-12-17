"use client";

import { useId } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { EMBLEM_ICONS } from "@/components/emblemIcons";
import { EMBLEMS, PALETTE_IDS, PALETTES } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import { FormSection } from "./ui/FormSection";

const choiceClass =
  "rounded-md border border-line ring-offset-2 ring-offset-panel peer-checked:border-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand";

export function AppearanceFields() {
  const accentId = useId();
  const { register, setValue, getValues } = useFormContext<Hero>();
  const accent = useWatch<Hero, "theme.accent">({ name: "theme.accent" });

  // Picking a palette resets the accent to that palette's colour.
  const paletteField = register("theme.palette", {
    onChange: () => {
      const palette = PALETTES[getValues("theme.palette")];
      setValue("theme.accent", palette.accent);
    },
  });

  return (
    <FormSection title="Appearance">
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Colour theme</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PALETTE_IDS.map((id) => (
            <label key={id} className="cursor-pointer">
              <input
                type="radio"
                value={id}
                {...paletteField}
                className="peer sr-only"
              />
              <span
                className={`flex flex-col items-center gap-1.5 p-2 text-xs peer-checked:bg-page ${choiceClass}`}
              >
                <span
                  aria-hidden="true"
                  className="size-8 rounded-full border border-white/10"
                  style={{
                    background: `linear-gradient(135deg, ${PALETTES[id].base} 50%, ${PALETTES[id].accent} 50%)`,
                  }}
                />
                {PALETTES[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center gap-3">
        <input
          id={accentId}
          type="color"
          {...register("theme.accent")}
          className="h-10 w-14 cursor-pointer rounded-md border border-line bg-page"
        />
        <label htmlFor={accentId} className="text-sm font-medium">
          Custom accent
        </label>
        <span className="font-mono text-sm text-muted">{accent}</span>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Emblem</legend>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
          {EMBLEMS.map((emblem) => {
            const Icon = EMBLEM_ICONS[emblem];
            const label = emblem.charAt(0).toUpperCase() + emblem.slice(1);
            return (
              <label key={emblem} className="cursor-pointer" title={label}>
                <input
                  type="radio"
                  value={emblem}
                  {...register("emblem")}
                  className="peer sr-only"
                />
                <span
                  className={`flex aspect-square items-center justify-center peer-checked:bg-brand peer-checked:text-page ${choiceClass}`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                  <span className="sr-only">{label}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </FormSection>
  );
}
