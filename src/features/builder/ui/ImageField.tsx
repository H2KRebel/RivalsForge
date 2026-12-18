"use client";

import { ImagePlus } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { useController } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { IMAGE_TYPES, resizeImage } from "@/lib/image";
import type { AbilityPath } from "../types";
import { buttonClass, errorClass, labelClass } from "./styles";

type ImagePath = "artwork" | `${AbilityPath}.image`;

type Props = {
  name: ImagePath;
  label: string;
  maxSize: number;
  hint?: string;
};

export function ImageField({ name, label, maxSize, hint }: Props) {
  const { field } = useController<Hero, ImagePath>({ name });
  const [error, setError] = useState<string | null>(null);
  const action = field.value ? "Replace" : "Upload";

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      field.onChange(await resizeImage(file, maxSize));
      setError(null);
    } catch {
      setError("That file couldn't be read as an image.");
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className={labelClass}>{label}</span>
      <div className="flex items-center gap-3">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-page">
          {field.value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={field.value}
              alt=""
              className="size-full object-contain"
            />
          ) : (
            <ImagePlus aria-hidden="true" className="size-6 text-muted" />
          )}
        </div>

        <label
          className={`${buttonClass} focus-within:ring-2 focus-within:ring-brand`}
        >
          {action}
          <input
            type="file"
            accept={IMAGE_TYPES}
            onChange={handleChange}
            aria-label={`${action} ${label.toLowerCase()}`}
            className="sr-only"
          />
        </label>

        {field.value && (
          <button
            type="button"
            onClick={() => field.onChange(null)}
            aria-label={`Remove ${label.toLowerCase()}`}
            className={buttonClass}
          >
            Remove
          </button>
        )}
      </div>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      {error && (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}
