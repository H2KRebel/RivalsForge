import type { FieldPath, FieldPathValue } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";

type Paths = FieldPath<Hero>;

/** Form paths whose value is text, e.g. "name" or "abilities.0.description". */
export type TextPath = {
  [P in Paths]: FieldPathValue<Hero, P> extends string ? P : never;
}[Paths];

/** Form paths whose value is a number or blank (null), e.g. "stats.health". */
export type NumberPath = {
  [P in Paths]: FieldPathValue<Hero, P> extends number | null ? P : never;
}[Paths];

/** On/off switches, e.g. "secondaryAttack.enabled". */
export type BooleanPath = {
  [P in Paths]: FieldPathValue<Hero, P> extends boolean ? P : never;
}[Paths];

/** Any regular ability, or the ultimate. They share one shape. */
export type AbilityPath = `abilities.${number}` | "ultimate";

/** Form paths that hold an uploaded image. */
export type ImagePath = "artwork" | `${AbilityPath}.image`;

/** Either passive. They share one shape. */
export type PassivePath = "passive" | "secondPassive";

/** Either attack. They share one shape. */
export type AttackPath = "primaryAttack" | "secondaryAttack";

/** Form paths that hold a move's bindings ({ pc, controller }). */
export type KeysPath =
  `${AttackPath}.keys` | `${AbilityPath}.keys` | `teamUps.${number}.keys`;
