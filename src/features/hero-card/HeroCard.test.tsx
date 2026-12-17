import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createEmptyHero, type Hero } from "@/domain/hero/schema";
import { HeroCard } from "./HeroCard";

function namedHero(): Hero {
  const hero = createEmptyHero();
  hero.name = "Nightglass";
  hero.abilities[0].name = "Shard Volley";
  hero.ultimate.name = "Shatterpoint";
  return hero;
}

describe("HeroCard", () => {
  it("shows the name, moves and bindings in Simple mode", () => {
    render(<HeroCard hero={namedHero()} />);

    expect(
      screen.getByRole("heading", { name: "Nightglass" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Shard Volley")).toBeInTheDocument();
    expect(screen.getByText("Unnamed ability")).toBeInTheDocument();
    expect(screen.getByText("Shift")).toBeInTheDocument();
    expect(screen.queryByText("LB / L1")).toBe(null);
    expect(screen.queryByText("Attacks")).toBe(null);
    expect(screen.queryByText("Team-Up")).toBe(null);
  });

  it("shows controller buttons instead of keys when picked", () => {
    const hero = namedHero();
    hero.controls = "controller";

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("LB / L1")).toBeInTheDocument();
    expect(screen.queryByText("Shift")).toBe(null);
    expect(screen.getByText("Controller")).toBeInTheDocument();
  });

  it("shows a named attack in Simple mode, without its type", () => {
    const hero = namedHero();
    hero.primaryAttack.name = "Glass Shot";

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("Attacks")).toBeInTheDocument();
    expect(screen.getByText("Glass Shot")).toBeInTheDocument();
    expect(screen.getByText("Left Click")).toBeInTheDocument();
    expect(screen.queryByText("Projectile")).toBe(null);
  });

  it("shows a secondary attack once it is switched on", () => {
    const hero = namedHero();
    hero.secondaryAttack.name = "Shard Burst";
    const { rerender } = render(<HeroCard hero={hero} />);
    expect(screen.queryByText("Shard Burst")).toBe(null);

    hero.secondaryAttack.enabled = true;
    rerender(<HeroCard hero={hero} />);
    expect(screen.getByText("Shard Burst")).toBeInTheDocument();
    expect(screen.getByText("Right Click")).toBeInTheDocument();
  });

  it("shows each ability's stance, so two can share a key", () => {
    const hero = namedHero();
    hero.abilities[0].keys.pc = "Space";
    hero.abilities[0].stance = "On the ground";
    hero.abilities[1].keys.pc = "Space";
    hero.abilities[1].stance = "In flight";

    render(<HeroCard hero={hero} />);

    expect(screen.getAllByText("Space")).toHaveLength(2);
    expect(screen.getByText("On the ground")).toBeInTheDocument();
    expect(screen.getByText("In flight")).toBeInTheDocument();
  });

  it("shows a Team-Up in Simple mode once a partner is chosen", () => {
    const hero = namedHero();
    hero.teamUps[0].partner = "Storm";
    hero.teamUps[0].name = "Thunderglass";

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("Team-Up")).toBeInTheDocument();
    expect(screen.getByText("Thunderglass")).toBeInTheDocument();
    expect(screen.getByText("With Storm")).toBeInTheDocument();
    expect(screen.getByText("C")).toBeInTheDocument();
  });

  it("shows both Team-Ups when both have a partner", () => {
    const hero = namedHero();
    hero.teamUps[0].partner = "Storm";
    hero.teamUps[1].partner = "Groot";
    hero.teamUps[1].name = "Rootshard";

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("Team-Ups")).toBeInTheDocument();
    expect(screen.getByText("Unnamed Team-Up")).toBeInTheDocument();
    expect(screen.getByText("Rootshard")).toBeInTheDocument();
    expect(screen.getByText("With Groot")).toBeInTheDocument();
    expect(screen.getByText("X")).toBeInTheDocument();
  });

  it("shows passives in Simple mode, with a second one when switched on", () => {
    const hero = namedHero();
    hero.passive.name = "Afterimage";
    hero.secondPassive.name = "Glassmind";
    const { rerender } = render(<HeroCard hero={hero} />);

    expect(screen.getByText("Passive")).toBeInTheDocument();
    expect(screen.getByText("Afterimage")).toBeInTheDocument();
    expect(screen.queryByText("Glassmind")).toBe(null);

    hero.secondPassive.enabled = true;
    rerender(<HeroCard hero={hero} />);
    expect(screen.getByText("Passives")).toBeInTheDocument();
    expect(screen.getByText("Glassmind")).toBeInTheDocument();
  });

  it("adds the attack, stats, passive and Team-Up in Complex mode", () => {
    const hero = namedHero();
    hero.mode = "complex";
    hero.primaryAttack.name = "Glass Shot";
    hero.abilities[0].cooldown = 8;
    hero.passive.name = "Afterimage";
    hero.teamUps[0].partner = "Storm";
    hero.teamUps[0].cooldown = 18;

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("Glass Shot")).toBeInTheDocument();
    expect(screen.getByText("8s")).toBeInTheDocument();
    expect(screen.getByText("250 HP")).toBeInTheDocument();
    expect(screen.getByText("Afterimage")).toBeInTheDocument();
    expect(screen.getByText("With Storm")).toBeInTheDocument();
    expect(screen.getByText("18s")).toBeInTheDocument();
  });
});
