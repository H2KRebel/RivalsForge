import type { FieldPath, FieldPathValue } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";

type PathTo<Value> = {
  [P in FieldPath<Hero>]: FieldPathValue<Hero, P> extends Value ? P : never;
}[FieldPath<Hero>];

export type TextPath = PathTo<string>;
export type NumberPath = PathTo<number | null>;
export type BooleanPath = PathTo<boolean>;

export type AbilityPath = `abilities.${number}` | "ultimate";
export type KeysPath =
  | `${AbilityPath}.keys`
  | "primaryAttack.keys"
  | "secondaryAttack.keys"
  | `teamUps.${number}.keys`;
