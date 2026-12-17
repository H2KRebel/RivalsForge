import { z } from "zod";
import {
  ABILITY_TYPES,
  ATTACK_TYPES,
  LIMITS,
  MODES,
  PALETTE_IDS,
  PALETTES,
  ROLES,
  TEAM_UP_HEROES,
  type AbilityType,
} from "./constants";

// One shape for both modes. Complex-only fields always exist, so switching
// modes never loses data: Simple mode just hides them.

const text = (max: number) =>
  z.string().max(max, `Keep it under ${max} characters`);

const number = z.number({ error: "Must be a number" });

// `null` means "left blank". JSON keeps null but drops undefined, so blank
// values survive localStorage and share links.
const optionalNumber = number.nullable();

// Uploaded images are stored as data URLs (the image itself, as text).
const image = z
  .string()
  .startsWith("data:image/", "Must be an image")
  .nullable();

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a hex colour like #ff6b35");

export const abilitySchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  // Complex mode only
  image,
  key: text(LIMITS.key),
  type: z.enum(ABILITY_TYPES),
  damage: optionalNumber,
  cooldown: optionalNumber,
  range: optionalNumber,
  duration: optionalNumber,
});

export const primaryAttackSchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  type: z.enum(ATTACK_TYPES),
  key: text(LIMITS.key),
  damage: optionalNumber,
  range: optionalNumber,
  ammo: optionalNumber,
});

// Any hero the user could have mid-edit. Used to load drafts and share links,
// so nothing here is required.
export const heroDraftSchema = z.object({
  version: z.literal(1),
  mode: z.enum(MODES),
  name: text(LIMITS.name),
  alias: text(LIMITS.alias),
  role: z.enum(ROLES),
  abilities: z.tuple([abilitySchema, abilitySchema]),
  ultimate: abilitySchema,
  theme: z.object({
    palette: z.enum(PALETTE_IDS),
    accent: hexColor,
  }),
  // Complex mode only
  artwork: image,
  stats: z.object({
    health: number,
    speed: number,
    difficulty: z.number().int().min(1).max(5),
  }),
  primaryAttack: primaryAttackSchema,
  passive: z.object({
    name: text(LIMITS.abilityName),
    description: text(LIMITS.abilityDescription),
  }),
  teamUp: z.object({
    partner: z.enum(TEAM_UP_HEROES).nullable(),
    description: text(LIMITS.teamUpDescription),
  }),
});

export type Hero = z.infer<typeof heroDraftSchema>;
export type Ability = z.infer<typeof abilitySchema>;

// A finished hero: the draft shape plus the fields a card can't do without.
export const heroSchema = heroDraftSchema.superRefine((hero, ctx) => {
  const required = (value: string, path: (string | number)[]) => {
    if (value.trim() === "") {
      ctx.addIssue({ code: "custom", message: "Required", path });
    }
  };

  required(hero.name, ["name"]);
  hero.abilities.forEach((ability, i) =>
    required(ability.name, ["abilities", i, "name"]),
  );
  required(hero.ultimate.name, ["ultimate", "name"]);

  if (hero.mode === "complex" && hero.teamUp.partner !== null) {
    required(hero.teamUp.description, ["teamUp", "description"]);
  }
});

const emptyAbility = (key: string, type: AbilityType): Ability => ({
  name: "",
  description: "",
  image: null,
  key,
  type,
  damage: null,
  cooldown: null,
  range: null,
  duration: null,
});

export function createEmptyHero(): Hero {
  return {
    version: 1,
    mode: "simple",
    name: "",
    alias: "",
    role: "Duelist",
    abilities: [emptyAbility("Shift", "Dash"), emptyAbility("E", "Damage")],
    ultimate: emptyAbility("Q", "Damage"),
    theme: { palette: "ember", accent: PALETTES.ember.accent },
    artwork: null,
    stats: { health: 250, speed: 6, difficulty: 2 },
    primaryAttack: {
      name: "",
      description: "",
      type: "Projectile",
      key: "LMB",
      damage: null,
      range: null,
      ammo: null,
    },
    passive: { name: "", description: "" },
    teamUp: { partner: null, description: "" },
  };
}
