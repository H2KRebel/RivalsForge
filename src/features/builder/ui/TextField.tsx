"use client";

import { useId } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { TextPath } from "../types";
import { errorClass, inputClass, labelClass } from "./styles";
import { useFieldError } from "./useFieldError";

type Props = {
  name: TextPath;
  label: string;
  maxLength: number;
  required?: boolean;
  multiline?: boolean;
  placeholder?: string;
  /** Values offered in a dropdown list; the user can still type anything. */
  suggestions?: readonly string[];
};

export function TextField({
  name,
  label,
  maxLength,
  required = false,
  multiline = false,
  placeholder,
  suggestions,
}: Props) {
  const id = useId();
  const { register } = useFormContext<Hero>();
  const error = useFieldError(name);
  const value = useWatch<Hero, TextPath>({ name });

  const errorId = `${id}-error`;
  const countId = `${id}-count`;
  const listId = `${id}-list`;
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
      <label htmlFor={id} className={labelClass}>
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
        <input
          type="text"
          {...inputProps}
          list={suggestions ? listId : undefined}
          autoComplete={suggestions ? "off" : undefined}
        />
      )}
      {suggestions && (
        <datalist id={listId}>
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      )}

      {multiline && (
        <p id={countId} className="self-end text-xs text-muted">
          {value.length}/{maxLength}
        </p>
      )}
      {error && (
        <p id={errorId} className={errorClass}>
          {error.message}
        </p>
      )}
    </div>
  );
}
