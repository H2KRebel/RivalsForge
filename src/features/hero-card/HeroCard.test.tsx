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
    expect(screen.queryByText("Primary attack")).toBe(null);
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

    expect(screen.getByText("Primary attack")).toBeInTheDocument();
    expect(screen.getByText("Glass Shot")).toBeInTheDocument();
    expect(screen.getByText("Left Click")).toBeInTheDocument();
    expect(screen.queryByText("Projectile")).toBe(null);
  });

  it("adds the attack, stats, passive and Team-Up in Complex mode", () => {
    const hero = namedHero();
    hero.mode = "complex";
    hero.primaryAttack.name = "Glass Shot";
    hero.abilities[0].cooldown = 8;
    hero.passive.name = "Afterimage";
    hero.teamUp = { partner: "Storm", description: "Lightning refracts." };

    render(<HeroCard hero={hero} />);

    expect(screen.getByText("Glass Shot")).toBeInTheDocument();
    expect(screen.getByText("8s")).toBeInTheDocument();
    expect(screen.getByText("250 HP")).toBeInTheDocument();
    expect(screen.getByText("Afterimage")).toBeInTheDocument();
    expect(screen.getByText("With Storm")).toBeInTheDocument();
  });
});
