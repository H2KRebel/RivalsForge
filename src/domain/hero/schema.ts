import { z } from "zod";
import {
  ABILITY_TYPES,
  ATTACK_TYPES,
  CARD_LAYOUTS,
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

const text = (max: number) =>
  z.string().max(max, `Keep it under ${max} characters`);

const number = z.number({ error: "Must be a number" });

const optionalNumber = number.nullable();

const image = z
  .string()
  .startsWith("data:image/", "Must be an image")
  .nullable();

const keys = z.object({
  pc: text(LIMITS.key),
  controller: text(LIMITS.key),
});

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a hex colour like #ff6b35");

const abilitySchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  keys,
  stance: text(LIMITS.stance),
  image,
  type: z.enum(ABILITY_TYPES),
  damage: optionalNumber,
  cooldown: optionalNumber,
  range: optionalNumber,
  duration: optionalNumber,
  cost: text(LIMITS.cost),
});

const passiveSchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
});

const teamUpSchema = z.object({
  partner: z.enum(TEAM_UP_HEROES).nullable(),
  name: text(LIMITS.abilityName),
  keys,
  description: text(LIMITS.teamUpDescription),
  cooldown: optionalNumber,
});

const attackSchema = z.object({
  name: text(LIMITS.abilityName),
  description: text(LIMITS.abilityDescription),
  type: z.enum(ATTACK_TYPES),
  keys,
  damage: optionalNumber,
  range: optionalNumber,
  ammo: optionalNumber,
});

const heroDraftSchema = z.object({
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
    layout: z.enum(CARD_LAYOUTS),
  }),
  artwork: image,
  primaryAttack: attackSchema,
  secondaryAttack: attackSchema.extend({ enabled: z.boolean() }),
  teamUps: z.array(teamUpSchema).length(TEAM_UP_SLOTS),
  passive: passiveSchema,
  secondPassive: passiveSchema.extend({ enabled: z.boolean() }),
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
  cost: "",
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
    theme: { palette: "ember", accent: PALETTES.ember.accent, layout: "wide" },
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

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function withDefaults(template: unknown, value: unknown): unknown {
  if (value === undefined) return template;
  if (Array.isArray(template) && Array.isArray(value)) {
    return value.map((item, i) =>
      withDefaults(template[i] ?? template[0], item),
    );
  }
  if (isObject(template) && isObject(value)) {
    const merged: Record<string, unknown> = { ...value };
    for (const key of Object.keys(template)) {
      merged[key] = withDefaults(template[key], value[key]);
    }
    return merged;
  }
  return value;
}

export function parseHeroDraft(data: unknown): Hero | null {
  if (!isObject(data)) return null;
  const result = heroDraftSchema.safeParse(
    withDefaults(createEmptyHero(), data),
  );
  return result.success ? result.data : null;
}
