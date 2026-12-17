import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { PALETTES } from "@/domain/hero/constants";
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

  it("sets the accent from the chosen palette and stores the emblem", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.click(screen.getByRole("radio", { name: "Glacier" }));
    await user.click(screen.getByRole("radio", { name: "Crown" }));

    expect(storedHero().theme).toEqual({
      palette: "glacier",
      accent: PALETTES.glacier.accent,
    });
    expect(storedHero().emblem).toBe("crown");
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
    expect(
      screen.getByRole("heading", { name: "Complex details" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Simple" }));
    expect(storedHero().mode).toBe("simple");
    expect(screen.queryByRole("heading", { name: "Complex details" })).toBe(
      null,
    );
    expect(screen.getByLabelText(/hero name/i)).toHaveValue("Nightglass");
    expect(storedHero().name).toBe("Nightglass");
    expect(storedHero().passive.name).toBe("Afterimage");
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
