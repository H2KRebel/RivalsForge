"use client";

import { useId } from "react";
import { useFormContext, useFormState, useWatch } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { TextPath } from "../types";

type Props = {
  name: TextPath;
  label: string;
  maxLength: number;
  required?: boolean;
  multiline?: boolean;
  placeholder?: string;
};

const inputClass =
  "w-full rounded-md border border-line bg-page px-3 py-2 text-fg placeholder:text-muted/60 focus:border-brand focus:outline-none aria-invalid:border-red-400";

export function TextField({
  name,
  label,
  maxLength,
  required = false,
  multiline = false,
  placeholder,
}: Props) {
  const id = useId();
  const { register, getFieldState } = useFormContext<Hero>();
  const formState = useFormState<Hero>({ name });
  const { error } = getFieldState(name, formState);
  const value = useWatch<Hero, TextPath>({ name });

  const errorId = `${id}-error`;
  const countId = `${id}-count`;
  const describedBy = [multiline && countId, error && errorId]
    .filter(Boolean)
    .join(" ");

  const inputProps = {
    id,
    ...register(name),
    maxLength,
    placeholder,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: inputClass,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && (
          <span className="text-brand" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {multiline ? (
        <textarea rows={3} {...inputProps} />
      ) : (
        <input type="text" {...inputProps} />
      )}

      {multiline && (
        <p id={countId} className="self-end text-xs text-muted">
          {value.length}/{maxLength}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-red-400">
          {error.message}
        </p>
      )}
    </div>
  );
}
