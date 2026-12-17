import { z } from "zod";
import {
  ABILITY_TYPES,
  ATTACK_TYPES,
  CONTROLS,
  LIMITS,
  MAX_ABILITIES,
  MODES,
  PALETTE_IDS,
  PALETTES,
  ROLES,
  TEAM_UP_HEROES,
  TEAM_UP_SLOTS,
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

// Bindings for both input methods, e.g. { pc: "Shift", controller: "LB / L1" }.
// Both are kept so switching controls loses nothing; the card shows the one
// the hero's `controls` picks.
const keys = z.object({
  pc: text(LIMITS.key),
  controller: text(LIMITS.key),
});

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a hex colour like #ff6b35");

export const abilitySchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  keys,
  // Optional, e.g. "In flight". Two abilities can share a key and fire in
  // different stances (one while flying, one on the ground).
  stance: text(LIMITS.stance),
  // Complex mode only
  image,
  type: z.enum(ABILITY_TYPES),
  damage: optionalNumber,
  cooldown: optionalNumber,
  range: optionalNumber,
  duration: optionalNumber,
});

// An always-on trait. The card shows it once it has a name.
export const passiveSchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
});

// A combo with another hero. Shown on the card once a partner is chosen.
export const teamUpSchema = z.object({
  partner: z.enum(TEAM_UP_HEROES).nullable(),
  name: text(LIMITS.abilityName),
  keys,
  description: text(LIMITS.teamUpDescription),
  // Complex mode only
  cooldown: optionalNumber,
});

export const attackSchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  type: z.enum(ATTACK_TYPES),
  keys,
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
  controls: z.enum(CONTROLS),
  abilities: z
    .array(abilitySchema)
    .min(1, "Add at least one ability")
    .max(MAX_ABILITIES, `Up to ${MAX_ABILITIES} abilities`),
  ultimate: abilitySchema,
  theme: z.object({
    palette: z.enum(PALETTE_IDS),
    accent: hexColor,
  }),
  artwork: image,
  primaryAttack: attackSchema,
  // An optional second attack, e.g. on Right Click. Turning it off hides it
  // but keeps what was typed.
  secondaryAttack: attackSchema.extend({ enabled: z.boolean() }),
  // A fixed number of Team-Up slots; each one is used once it has a partner.
  teamUps: z.array(teamUpSchema).length(TEAM_UP_SLOTS),
  passive: passiveSchema,
  // An optional second passive, switched on like the secondary attack.
  secondPassive: passiveSchema.extend({ enabled: z.boolean() }),
  // Complex mode only
  stats: z.object({
    health: number,
    speed: number,
    difficulty: z.number().int().min(1).max(5),
  }),
});

export type Hero = z.infer<typeof heroDraftSchema>;
export type Ability = z.infer<typeof abilitySchema>;
export type Attack = z.infer<typeof attackSchema>;
export type TeamUp = z.infer<typeof teamUpSchema>;
export type Passive = z.infer<typeof passiveSchema>;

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

  // Moves that are switched on need a name to show on the card.
  if (hero.secondaryAttack.enabled) {
    required(hero.secondaryAttack.name, ["secondaryAttack", "name"]);
  }
  if (hero.secondPassive.enabled) {
    required(hero.secondPassive.name, ["secondPassive", "name"]);
  }
  hero.teamUps.forEach((teamUp, i) => {
    if (teamUp.partner !== null) required(teamUp.name, ["teamUps", i, "name"]);
  });
});

export const createEmptyAbility = (
  keys: Ability["keys"] = { pc: "", controller: "" },
  type: AbilityType = "Utility",
): Ability => ({
  name: "",
  description: "",
  image: null,
  keys,
  stance: "",
  type,
  damage: null,
  cooldown: null,
  range: null,
  duration: null,
});

const createEmptyTeamUp = (keys: TeamUp["keys"]): TeamUp => ({
  partner: null,
  name: "",
  keys,
  description: "",
  cooldown: null,
});

export function createEmptyHero(): Hero {
  return {
    version: 1,
    mode: "simple",
    name: "",
    alias: "",
    role: "Duelist",
    controls: "pc",
    abilities: [
      createEmptyAbility({ pc: "Shift", controller: "LB / L1" }, "Dash"),
      createEmptyAbility({ pc: "E", controller: "RB / R1" }, "Damage"),
    ],
    ultimate: createEmptyAbility(
      { pc: "Q", controller: "Y / Triangle" },
      "Damage",
    ),
    theme: { palette: "ember", accent: PALETTES.ember.accent },
    artwork: null,
    stats: { health: 250, speed: 6, difficulty: 2 },
    primaryAttack: {
      name: "",
      description: "",
      type: "Projectile",
      keys: { pc: "Left Click", controller: "RT / R2" },
      damage: null,
      range: null,
      ammo: null,
    },
    secondaryAttack: {
      enabled: false,
      name: "",
      description: "",
      type: "Hitscan",
      keys: { pc: "Right Click", controller: "LT / L2" },
      damage: null,
      range: null,
      ammo: null,
    },
    passive: { name: "", description: "" },
    secondPassive: { enabled: false, name: "", description: "" },
    teamUps: [
      createEmptyTeamUp({ pc: "C", controller: "D-pad Down" }),
      createEmptyTeamUp({ pc: "X", controller: "D-pad Left" }),
    ],
  };
}
