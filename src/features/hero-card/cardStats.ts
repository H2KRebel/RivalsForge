import type { Ability, Hero } from "@/domain/hero/schema";

export type Stat = { label: string; value: string };

// Blank (null) stats are left off the card.
const stat = (label: string, value: number | null, unit = ""): Stat[] =>
  value === null ? [] : [{ label, value: `${value}${unit}` }];

export const abilityStats = (ability: Ability): Stat[] => [
  ...stat("Damage", ability.damage),
  ...stat("Cooldown", ability.cooldown, "s"),
  ...stat("Range", ability.range, "m"),
  ...stat("Duration", ability.duration, "s"),
];

export const attackStats = (attack: Hero["primaryAttack"]): Stat[] => [
  ...stat("Damage", attack.damage),
  ...stat("Range", attack.range, "m"),
  ...stat("Ammo", attack.ammo),
];
