import type { Ability, Attack, TeamUp } from "@/domain/hero/schema";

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

export const attackStats = (attack: Attack): Stat[] => [
  ...stat("Damage", attack.damage),
  ...stat("Range", attack.range, "m"),
  ...stat("Ammo", attack.ammo),
];

export const teamUpStats = (teamUp: TeamUp): Stat[] =>
  stat("Cooldown", teamUp.cooldown, "s");
