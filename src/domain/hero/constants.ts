// Fixed choices for a hero concept. Plain data with no React imports, so a
// future API (v2 gallery) can share it with the front end.

export const MODES = ["simple", "complex"] as const;
export type Mode = (typeof MODES)[number];

export const ROLES = ["Vanguard", "Duelist", "Strategist"] as const;
export type Role = (typeof ROLES)[number];

export const ATTACK_TYPES = ["Hitscan", "Projectile", "Melee", "Beam"] as const;
export type AttackType = (typeof ATTACK_TYPES)[number];

export const ABILITY_TYPES = [
  "Damage",
  "Dash",
  "Shield",
  "Heal",
  "Crowd Control",
  "Utility",
] as const;
export type AbilityType = (typeof ABILITY_TYPES)[number];

// Which buttons the hero's card shows. The values match the binding keys
// ({ pc, controller }), so `keys[controls]` is the binding to show.
export const CONTROLS = ["pc", "controller"] as const;
export type Controls = (typeof CONTROLS)[number];
export const CONTROL_LABELS: Record<Controls, string> = {
  pc: "Mouse & keyboard",
  controller: "Controller",
};

// Suggested bindings, offered as a list. Users can still type any key.
export const PC_KEYS = [
  "Left Click",
  "Right Click",
  "Middle Click",
  "Shift",
  "Space",
  "Ctrl",
  "E",
  "Q",
  "F",
  "R",
  "C",
  "V",
  "X",
  "Z",
  "G",
  "1",
  "2",
  "3",
  "4",
] as const;

export const CONTROLLER_BUTTONS = [
  "A / Cross",
  "B / Circle",
  "X / Square",
  "Y / Triangle",
  "LB / L1",
  "RB / R1",
  "LT / L2",
  "RT / R2",
  "L3",
  "R3",
  "D-pad Up",
  "D-pad Down",
  "D-pad Left",
  "D-pad Right",
] as const;

// Colour themes. `base` tints the card, `accent` is the default highlight
// colour, which the user can replace with any custom colour.
export const PALETTE_IDS = [
  "ember",
  "glacier",
  "toxic",
  "royal",
  "solar",
  "shadow",
] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];

export const PALETTES: Record<
  PaletteId,
  { label: string; base: string; accent: string }
> = {
  ember: { label: "Ember", base: "#2a0f0a", accent: "#ff6b35" },
  glacier: { label: "Glacier", base: "#0a1d2a", accent: "#5ec8f2" },
  toxic: { label: "Toxic", base: "#0f2410", accent: "#7ee04a" },
  royal: { label: "Royal", base: "#1c0f2e", accent: "#b57bff" },
  solar: { label: "Solar", base: "#2a1f05", accent: "#ffc93c" },
  shadow: { label: "Shadow", base: "#121212", accent: "#d0d0d0" },
};

// Existing heroes a concept can team up with. Names only, as plain text.
export const TEAM_UP_HEROES = [
  "Adam Warlock",
  "Black Panther",
  "Black Widow",
  "Blade",
  "Captain America",
  "Cloak & Dagger",
  "Doctor Strange",
  "Emma Frost",
  "Groot",
  "Hawkeye",
  "Hela",
  "Hulk",
  "Human Torch",
  "Invisible Woman",
  "Iron Fist",
  "Iron Man",
  "Jeff the Land Shark",
  "Loki",
  "Luna Snow",
  "Magik",
  "Magneto",
  "Mantis",
  "Mister Fantastic",
  "Moon Knight",
  "Namor",
  "Peni Parker",
  "Phoenix",
  "Psylocke",
  "Rocket Raccoon",
  "Scarlet Witch",
  "Spider-Man",
  "Squirrel Girl",
  "Star-Lord",
  "Storm",
  "The Punisher",
  "The Thing",
  "Thor",
  "Ultron",
  "Venom",
  "Winter Soldier",
  "Wolverine",
] as const;
export type TeamUpHero = (typeof TEAM_UP_HEROES)[number];

// How many regular abilities a hero can have (the ultimate is separate).
export const MAX_ABILITIES = 10;
export const TEAM_UP_SLOTS = 2;

// Character limits, kept in one place so forms and the schema agree.
export const LIMITS = {
  name: 40,
  alias: 40,
  abilityName: 40,
  abilityDescription: 200,
  teamUpDescription: 200,
  stance: 30,
  key: 20,
} as const;
