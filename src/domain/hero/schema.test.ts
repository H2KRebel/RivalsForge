import { describe, expect, it } from "vitest";
import { LIMITS, MAX_ABILITIES } from "./constants";
import {
  createEmptyAbility,
  createEmptyHero,
  heroDraftSchema,
  heroSchema,
  type Hero,
} from "./schema";

// A hero with every Simple-mode required field filled in.
function simpleHero(): Hero {
  const hero = createEmptyHero();
  hero.name = "Nightglass";
  hero.abilities[0].name = "Shard Volley";
  hero.abilities[1].name = "Mirror Step";
  hero.ultimate.name = "Shatterpoint";
  return hero;
}

// Paths of every validation error, e.g. ["name", "ultimate.name"].
function errorPaths(hero: unknown): string[] {
  const result = heroSchema.safeParse(hero);
  return result.success
    ? []
    : result.error.issues.map((issue) => issue.path.join("."));
}

describe("hero schema", () => {
  it("accepts an empty hero as a draft", () => {
    expect(heroDraftSchema.safeParse(createEmptyHero()).success).toBe(true);
  });

  it("requires a name, both ability names and the ultimate name", () => {
    expect(errorPaths(createEmptyHero())).toEqual([
      "name",
      "abilities.0.name",
      "abilities.1.name",
      "ultimate.name",
    ]);
  });

  it("accepts a Simple hero with blank Complex fields", () => {
    expect(errorPaths(simpleHero())).toEqual([]);
  });

  it("requires a Team-Up name only when a partner is chosen", () => {
    const hero = simpleHero();
    expect(errorPaths(hero)).toEqual([]);

    hero.teamUps[1].partner = "Storm";
    expect(errorPaths(hero)).toEqual(["teamUps.1.name"]);
  });

  it("has exactly two Team-Up slots", () => {
    const hero = simpleHero();
    hero.teamUps = hero.teamUps.slice(0, 1);
    expect(errorPaths(hero)).toEqual(["teamUps"]);
  });

  it("requires a secondary attack name only when it is switched on", () => {
    const hero = simpleHero();
    expect(errorPaths(hero)).toEqual([]);

    hero.secondaryAttack.enabled = true;
    expect(errorPaths(hero)).toEqual(["secondaryAttack.name"]);
  });

  it("lets two abilities share a key with different stances", () => {
    const hero = simpleHero();
    hero.abilities[0].keys.pc = "Space";
    hero.abilities[0].stance = "On the ground";
    hero.abilities[1].keys.pc = "Space";
    hero.abilities[1].stance = "In flight";
    expect(errorPaths(hero)).toEqual([]);

    hero.abilities[1].stance = "x".repeat(LIMITS.stance + 1);
    expect(errorPaths(hero)).toEqual(["abilities.1.stance"]);
  });

  it("enforces character limits", () => {
    const hero = simpleHero();
    hero.name = "x".repeat(LIMITS.name + 1);
    expect(errorPaths(hero)).toEqual(["name"]);
  });

  it("rejects values that are not numbers", () => {
    const hero = simpleHero();
    hero.stats.health = Number.NaN;
    expect(errorPaths(hero)).toEqual(["stats.health"]);

    const withText = {
      ...simpleHero(),
      ultimate: { ...simpleHero().ultimate, damage: "lots" },
    };
    expect(errorPaths(withText)).toEqual(["ultimate.damage"]);
  });

  it("allows any number, with no balance limits", () => {
    const hero = simpleHero();
    hero.stats.health = 999_999;
    hero.stats.speed = -3;
    hero.ultimate.damage = 0.5;
    expect(errorPaths(hero)).toEqual([]);
  });

  it("rejects an accent that is not a hex colour", () => {
    const hero = simpleHero();
    hero.theme.accent = "red";
    expect(errorPaths(hero)).toEqual(["theme.accent"]);
  });

  it("allows between one and the maximum number of abilities", () => {
    const hero = simpleHero();
    const named = () => ({ ...createEmptyAbility(), name: "Extra" });

    hero.abilities = [];
    expect(errorPaths(hero)).toEqual(["abilities"]);

    hero.abilities = Array.from({ length: MAX_ABILITIES }, named);
    expect(errorPaths(hero)).toEqual([]);

    hero.abilities.push(named());
    expect(errorPaths(hero)).toEqual(["abilities"]);
  });

  it("rejects an image that is not a data URL", () => {
    const hero = simpleHero();
    hero.artwork = "https://example.com/hero.png";
    expect(errorPaths(hero)).toEqual(["artwork"]);

    hero.artwork = "data:image/webp;base64,AAAA";
    expect(errorPaths(hero)).toEqual([]);
  });

  it("keeps Complex values when a hero is in Simple mode", () => {
    const hero = simpleHero();
    hero.stats.health = 300;
    hero.abilities[0].cooldown = 8;

    const parsed = heroSchema.parse(hero);
    expect(parsed.mode).toBe("simple");
    expect(parsed.stats.health).toBe(300);
    expect(parsed.abilities[0].cooldown).toBe(8);
  });

  it("requires a second passive name only when it is switched on", () => {
    const hero = simpleHero();
    expect(errorPaths(hero)).toEqual([]);

    hero.secondPassive.enabled = true;
    expect(errorPaths(hero)).toEqual(["secondPassive.name"]);
  });
});
