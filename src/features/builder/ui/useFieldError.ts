import { useFormContext, useFormState, type FieldPath } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";

/** The validation error for one field. Re-renders only when that field changes. */
export function useFieldError(name: FieldPath<Hero>) {
  const { getFieldState } = useFormContext<Hero>();
  const formState = useFormState<Hero>({ name });
  return getFieldState(name, formState).error;
}
