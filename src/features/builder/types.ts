import type { FieldPath, FieldPathValue } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";

/** Form paths whose value is text, e.g. "name" or "abilities.0.description". */
export type TextPath = {
  [P in FieldPath<Hero>]: FieldPathValue<Hero, P> extends string ? P : never;
}[FieldPath<Hero>];
