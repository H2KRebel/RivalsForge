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
    hero.passive.name = "Afterimage";
    useBuilderStore.setState({ hero });

    const user = userEvent.setup();
    render(<HeroBuilder />);
    await user.type(screen.getByLabelText(/hero name/i), "Nightglass");

    await user.click(screen.getByRole("radio", { name: "Complex" }));
    expect(storedHero().mode).toBe("complex");
    expect(screen.getByLabelText(/passive name/i)).toHaveValue("Afterimage");

    await user.click(screen.getByRole("radio", { name: "Simple" }));
    expect(storedHero().mode).toBe("simple");
    expect(screen.queryByRole("group", { name: "Attack type" })).toBe(null);
    expect(screen.getByLabelText(/hero name/i)).toHaveValue("Nightglass");
    expect(storedHero().name).toBe("Nightglass");
    expect(storedHero().passive.name).toBe("Afterimage");
  });

  it("shows the attack, bindings and a hero image upload in Simple mode", () => {
    render(<HeroBuilder />);
    const abilityOne = within(screen.getByRole("group", { name: "Ability 1" }));

    expect(screen.getByLabelText("Attack name")).toBeInTheDocument();
    expect(screen.getByLabelText("Attack key")).toHaveValue("Left Click");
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
});
