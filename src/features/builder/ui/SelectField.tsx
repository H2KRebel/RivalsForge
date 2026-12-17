"use client";

import { useId } from "react";
import { useFormContext } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import type { TextPath } from "../types";
import { inputClass, labelClass } from "./styles";

type Props = {
  name: TextPath | `teamUps.${number}.partner`;
  label: string;
  options: readonly string[];
  /** Adds a first "nothing chosen" option, stored as null. */
  emptyOption?: string;
};

export function SelectField({ name, label, options, emptyOption }: Props) {
  const id = useId();
  const { register } = useFormContext<Hero>();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select
        id={id}
        {...register(name, {
          setValueAs: (value: string | null) => (value === "" ? null : value),
        })}
        className={inputClass}
      >
        {emptyOption !== undefined && <option value="">{emptyOption}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
