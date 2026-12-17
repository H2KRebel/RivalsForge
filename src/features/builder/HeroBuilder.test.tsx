import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { MAX_ABILITIES, PALETTES } from "@/domain/hero/constants";
import { createEmptyHero } from "@/domain/hero/schema";
import { HeroBuilder } from "./HeroBuilder";
import { useBuilderStore } from "./store";

const storedHero = () => useBuilderStore.getState().hero;

describe("HeroBuilder", () => {
  beforeEach(() => {
    useBuilderStore.setState({ hero: createEmptyHero() });
  });

  it("copies typed values into the store", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(screen.getByLabelText(/hero name/i), "Nightglass");
    await user.type(screen.getByLabelText(/ultimate name/i), "Shatterpoint");
    await user.click(screen.getByRole("radio", { name: "Strategist" }));

    expect(storedHero().name).toBe("Nightglass");
    expect(storedHero().ultimate.name).toBe("Shatterpoint");
    expect(storedHero().role).toBe("Strategist");
  });

  it("sets the accent from the chosen palette", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.click(screen.getByRole("radio", { name: "Glacier" }));

    expect(storedHero().theme).toEqual({
      palette: "glacier",
      accent: PALETTES.glacier.accent,
    });
    expect(screen.getByLabelText(/custom accent/i)).toHaveValue(
      PALETTES.glacier.accent,
    );
  });

  it("keeps every value when switching modes back and forth", async () => {
    // A Complex-only value that Simple mode doesn't show.
    const hero = createEmptyHero();
    hero.stats.health = 300;
    useBuilderStore.setState({ hero });

    const user = userEvent.setup();
    render(<HeroBuilder />);
    await user.type(screen.getByLabelText(/hero name/i), "Nightglass");

    await user.click(screen.getByRole("radio", { name: "Complex" }));
    expect(storedHero().mode).toBe("complex");
    expect(screen.getByLabelText(/health/i)).toHaveValue(300);

    await user.click(screen.getByRole("radio", { name: "Simple" }));
    expect(storedHero().mode).toBe("simple");
    expect(screen.queryByRole("group", { name: "Primary attack type" })).toBe(
      null,
    );
    expect(screen.getByLabelText(/hero name/i)).toHaveValue("Nightglass");
    expect(storedHero().name).toBe("Nightglass");
    expect(storedHero().stats.health).toBe(300);
  });

  it("shows the attack, bindings and a hero image upload in Simple mode", () => {
    render(<HeroBuilder />);
    const abilityOne = within(screen.getByRole("group", { name: "Ability 1" }));

    expect(screen.getByLabelText("Primary attack name")).toBeInTheDocument();
    expect(screen.getByLabelText("Primary attack key")).toHaveValue(
      "Left Click",
    );
    expect(abilityOne.getByLabelText("Ability 1 key")).toHaveValue("Shift");
    expect(screen.getByLabelText("Upload hero image")).toBeInTheDocument();
    expect(screen.queryByLabelText("Upload ability 1 image")).toBe(null);
  });

  it("binds only the chosen controls and keeps the other set", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const abilityOne = () =>
      within(screen.getByRole("group", { name: "Ability 1" }));
    expect(abilityOne().queryByLabelText("Ability 1 button")).toBe(null);

    await user.click(screen.getByRole("radio", { name: "Controller" }));
    expect(abilityOne().queryByLabelText("Ability 1 key")).toBe(null);
    const button = abilityOne().getByLabelText("Ability 1 button");
    expect(button).toHaveValue("LB / L1");
    await user.clear(button);
    await user.type(button, "LT / L2");

    expect(storedHero().controls).toBe("controller");
    expect(storedHero().abilities[0].keys).toEqual({
      pc: "Shift",
      controller: "LT / L2",
    });

    await user.click(screen.getByRole("radio", { name: "Mouse & keyboard" }));
    expect(abilityOne().getByLabelText("Ability 1 key")).toHaveValue("Shift");
  });

  it("adds and removes abilities", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const addButton = screen.getByRole("button", { name: /add ability/i });

    await user.click(addButton);
    const thirdName = screen.getByLabelText(/ability 3 name/i);
    expect(thirdName).toHaveFocus();
    await user.type(thirdName, "Prism Wall");
    expect(storedHero().abilities).toHaveLength(3);
    expect(storedHero().abilities[2].name).toBe("Prism Wall");

    await user.click(screen.getByRole("button", { name: "Remove ability 1" }));
    expect(storedHero().abilities).toHaveLength(2);
    expect(storedHero().abilities[1].name).toBe("Prism Wall");
  });

  it("stops adding abilities at the maximum", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const addButton = screen.getByRole("button", { name: /add ability/i });

    for (let i = 2; i < MAX_ABILITIES; i++) await user.click(addButton);

    expect(storedHero().abilities).toHaveLength(MAX_ABILITIES);
    expect(addButton).toBeDisabled();
  });

  it("shows a required error after leaving the hero name empty", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    const name = screen.getByLabelText(/hero name/i);
    await user.click(name);
    await user.tab();

    expect(await screen.findByText("Required")).toBeInTheDocument();
    expect(name).toHaveAttribute("aria-invalid", "true");
  });

  it("adds a secondary attack on Right Click", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    expect(screen.queryByLabelText(/secondary attack name/i)).toBe(null);

    await user.click(screen.getByLabelText(/add a secondary attack/i));
    expect(screen.getByLabelText("Secondary attack key")).toHaveValue(
      "Right Click",
    );
    await user.type(
      screen.getByLabelText(/secondary attack name/i),
      "Shard Burst",
    );

    expect(storedHero().secondaryAttack).toMatchObject({
      enabled: true,
      name: "Shard Burst",
    });
  });

  it("shows a Team-Up's fields once its partner is chosen", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const partner = screen.getByLabelText("Team-Up 2 partner");
    expect(screen.queryByLabelText(/team-up 2 name/i)).toBe(null);

    await user.selectOptions(partner, "Storm");
    expect(screen.getByLabelText("Team-Up 2 key")).toHaveValue("X");
    await user.click(screen.getByLabelText(/team-up 2 name/i));
    await user.tab();
    expect(await screen.findByText("Required")).toBeInTheDocument();
    expect(screen.queryByLabelText(/team-up 1 name/i)).toBe(null);

    await user.selectOptions(partner, "No Team-Up");
    expect(storedHero().teamUps[1].partner).toBe(null);
    expect(screen.queryByLabelText(/team-up 2 name/i)).toBe(null);
  });

  it("stores two Team-Ups", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.selectOptions(
      screen.getByLabelText("Team-Up 1 partner"),
      "Storm",
    );
    await user.type(screen.getByLabelText(/team-up 1 name/i), "Thunderglass");
    await user.selectOptions(
      screen.getByLabelText("Team-Up 2 partner"),
      "Groot",
    );
    await user.type(screen.getByLabelText(/team-up 2 name/i), "Rootshard");

    expect(storedHero().teamUps.map((teamUp) => teamUp.name)).toEqual([
      "Thunderglass",
      "Rootshard",
    ]);
  });

  it("stores a stance so two abilities can share a key", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(screen.getByLabelText("Ability 1 stance"), "In flight");

    expect(storedHero().abilities[0].stance).toBe("In flight");
  });

  it("adds a passive in Simple mode, and an optional second one", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(screen.getByLabelText("Passive name"), "Afterimage");
    expect(screen.queryByLabelText(/second passive name/i)).toBe(null);
    await user.click(screen.getByLabelText(/add a second passive/i));
    await user.type(screen.getByLabelText(/second passive name/i), "Glassmind");

    expect(storedHero().passive.name).toBe("Afterimage");
    expect(storedHero().secondPassive).toMatchObject({
      enabled: true,
      name: "Glassmind",
    });
  });
});
