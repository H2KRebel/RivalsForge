import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyHero } from "@/domain/hero/schema";
import { HeroBuilder } from "./HeroBuilder";
import { useBuilderStore } from "./store";

// jsdom has no canvas, so skip the real resizing and return a fixed image.
const FAKE_IMAGE = "data:image/webp;base64,AAAA";
vi.mock("@/lib/image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/image")>()),
  resizeImage: vi.fn(async () => FAKE_IMAGE),
}));

const storedHero = () => useBuilderStore.getState().hero;
const abilityOne = () =>
  within(screen.getByRole("group", { name: "Ability 1" }));

describe("HeroBuilder in Complex mode", () => {
  beforeEach(() => {
    useBuilderStore.setState({
      hero: { ...createEmptyHero(), mode: "complex" },
    });
  });

  it("stores numbers, and blank as null", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const cooldown = abilityOne().getByLabelText(/cooldown/i);

    await user.type(cooldown, "8.5");
    expect(storedHero().abilities[0].cooldown).toBe(8.5);

    await user.clear(cooldown);
    expect(storedHero().abilities[0].cooldown).toBe(null);
  });

  it("uploads and removes an ability image", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    const file = new File(["icon"], "icon.png", { type: "image/png" });
    await user.upload(screen.getByLabelText("Upload ability 1 image"), file);
    const remove = await screen.findByRole("button", {
      name: "Remove ability 1 image",
    });
    expect(storedHero().abilities[0].image).toBe(FAKE_IMAGE);

    await user.click(remove);
    expect(storedHero().abilities[0].image).toBe(null);
  });

  it("stores the attack type, ability type and difficulty", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.click(screen.getByRole("radio", { name: "Beam" }));
    await user.selectOptions(abilityOne().getByLabelText(/type/i), "Shield");
    await user.click(screen.getByRole("radio", { name: "4 stars" }));

    expect(storedHero().primaryAttack.type).toBe("Beam");
    expect(storedHero().abilities[0].type).toBe("Shield");
    expect(storedHero().stats.difficulty).toBe(4);
  });

  it("stores mouse & keyboard and controller bindings", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const pc = abilityOne().getByLabelText("Mouse & keyboard");
    const controller = abilityOne().getByLabelText("Controller");

    expect(pc).toHaveValue("Shift");
    await user.clear(pc);
    await user.type(pc, "Right Click");
    await user.clear(controller);
    await user.type(controller, "LT / L2");

    expect(storedHero().abilities[0].keys).toEqual({
      pc: "Right Click",
      controller: "LT / L2",
    });
  });

  it("asks for a combo description once a Team-Up partner is chosen", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);
    const partner = screen.getByLabelText(/partner hero/i);

    await user.selectOptions(partner, "Storm");
    expect(storedHero().teamUp.partner).toBe("Storm");

    await user.click(screen.getByLabelText(/what the combo does/i));
    await user.tab();
    expect(await screen.findByText("Required")).toBeInTheDocument();

    await user.selectOptions(partner, "No Team-Up");
    expect(storedHero().teamUp.partner).toBe(null);
  });
});
