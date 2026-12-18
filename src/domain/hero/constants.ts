export const MODES = ["simple", "complex"] as const;
export const MODE_LABELS = { simple: "Simple", complex: "Complex" };

export const CARD_LAYOUTS = ["wide", "tall"] as const;
export const CARD_LAYOUT_LABELS = { wide: "Wide", tall: "Tall" };

export const ROLES = ["Vanguard", "Duelist", "Strategist"] as const;

export const ATTACK_TYPES = ["Hitscan", "Projectile", "Melee", "Beam"] as const;

export const ABILITY_TYPES = [
  "Damage",
  "Dash",
  "Shield",
  "Heal",
  "Crowd Control",
  "Utility",
] as const;
export type AbilityType = (typeof ABILITY_TYPES)[number];

export const CONTROLS = ["pc", "controller"] as const;
export type Controls = (typeof CONTROLS)[number];
export const CONTROL_LABELS = { pc: "Mouse & keyboard", controller: "Controller" };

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

export const PALETTE_IDS = [
  "ember",
  "glacier",
  "toxic",
  "royal",
  "solar",
  "shadow",
] as const;

export const PALETTES: Record<
  (typeof PALETTE_IDS)[number],
  { label: string; base: string; accent: string }
> = {
  ember: { label: "Ember", base: "#2a0f0a", accent: "#ff6b35" },
  glacier: { label: "Glacier", base: "#0a1d2a", accent: "#5ec8f2" },
  toxic: { label: "Toxic", base: "#0f2410", accent: "#7ee04a" },
  royal: { label: "Royal", base: "#1c0f2e", accent: "#b57bff" },
  solar: { label: "Solar", base: "#2a1f05", accent: "#ffc93c" },
  shadow: { label: "Shadow", base: "#121212", accent: "#d0d0d0" },
};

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

export const MAX_ABILITIES = 10;
export const TEAM_UP_SLOTS = 2;

export const LIMITS = {
  name: 40,
  alias: 40,
  abilityName: 40,
  abilityDescription: 200,
  teamUpDescription: 200,
  stance: 30,
  cost: 12,
  key: 20,
} as const;
