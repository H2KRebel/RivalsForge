import { z } from "zod";
import {
  ABILITY_TYPES,
  ATTACK_TYPES,
  EMBLEMS,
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

// `null` means "left blank". JSON keeps null but drops undefined, so blank
// numbers survive localStorage and share links.
const optionalNumber = z.number({ error: "Must be a number" }).nullable();

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a hex colour like #ff6b35");

export const abilitySchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  // Complex mode only
  type: z.enum(ABILITY_TYPES),
  damage: optionalNumber,
  cooldown: optionalNumber,
  range: optionalNumber,
  duration: optionalNumber,
});

// Any hero the user could have mid-edit. Used to load drafts and share links,
// so nothing here is required.
export const heroDraftSchema = z.object({
  version: z.literal(1),
  mode: z.enum(MODES),
  name: text(LIMITS.name),
  alias: text(LIMITS.alias),
  role: z.enum(ROLES),
  attackType: z.enum(ATTACK_TYPES),
  abilities: z.tuple([abilitySchema, abilitySchema]),
  ultimate: abilitySchema,
  theme: z.object({
    palette: z.enum(PALETTE_IDS),
    accent: hexColor,
  }),
  emblem: z.enum(EMBLEMS),
  // Complex mode only
  stats: z.object({
    health: z.number({ error: "Must be a number" }),
    speed: z.number({ error: "Must be a number" }),
    difficulty: z.number().int().min(1).max(5),
  }),
  passive: z.object({
    name: text(LIMITS.abilityName),
    description: text(LIMITS.abilityDescription),
  }),
  teamUp: z.object({
    partner: z.enum(TEAM_UP_HEROES).nullable(),
    description: text(LIMITS.teamUpDescription),
  }),
  lore: z.object({
    backstory: text(LIMITS.backstory),
    affiliation: text(LIMITS.affiliation),
    voiceLines: z.tuple([
      text(LIMITS.voiceLine),
      text(LIMITS.voiceLine),
      text(LIMITS.voiceLine),
    ]),
  }),
});

export type Hero = z.infer<typeof heroDraftSchema>;
export type Ability = z.infer<typeof abilitySchema>;

// A finished hero: the draft shape plus the required fields for its mode.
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

  if (hero.mode === "complex") {
    required(hero.passive.name, ["passive", "name"]);
    if (hero.teamUp.partner !== null) {
      required(hero.teamUp.description, ["teamUp", "description"]);
    }
  }
});

const emptyAbility = (type: AbilityType): Ability => ({
  name: "",
  description: "",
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
    attackType: "Projectile",
    abilities: [emptyAbility("Damage"), emptyAbility("Dash")],
    ultimate: emptyAbility("Damage"),
    theme: { palette: "ember", accent: PALETTES.ember.accent },
    emblem: "flame",
    stats: { health: 250, speed: 6, difficulty: 2 },
    passive: { name: "", description: "" },
    teamUp: { partner: null, description: "" },
    lore: { backstory: "", affiliation: "", voiceLines: ["", "", ""] },
  };
}
