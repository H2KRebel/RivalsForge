"use client";

import { useId } from "react";
import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { NumberPath } from "../types";
import { errorClass, inputClass, labelClass } from "./styles";
import { useFieldError } from "./useFieldError";

type Props = {
  name: NumberPath;
  label: string;
  unit?: string;
};

// A blank box means "not set" (null). Anything else becomes a number.
const toNumber = (value: unknown) =>
  value === "" || value === null ? null : Number(value);

export function NumberField({ name, label, unit }: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  const { register } = useFormContext<Hero>();
  const error = useFieldError(name);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
        {unit && <span className="font-normal text-muted"> ({unit})</span>}
      </label>
      <input
        id={id}
        type="number"
        step="any"
        {...register(name, { setValueAs: toNumber })}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      {error && (
        <p id={errorId} className={errorClass}>
          {error.message}
        </p>
      )}
    </div>
  );
}
