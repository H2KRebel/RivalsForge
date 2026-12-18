import { useFormContext, useFormState, type FieldPath } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";

export function useFieldError(name: FieldPath<Hero>) {
  const { getFieldState } = useFormContext<Hero>();
  const formState = useFormState<Hero>({ name });
  return getFieldState(name, formState).error;
}
