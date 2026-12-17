import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyHero } from "@/domain/hero/schema";
import { HeroBuilder } from "@/features/builder/HeroBuilder";
import { useBuilderStore } from "@/features/builder/store";
import { downloadCardPng, toFileName } from "./exportCard";

// jsdom can't draw images, so replace the download with a spy.
vi.mock("./exportCard", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./exportCard")>()),
  downloadCardPng: vi.fn(async () => {}),
}));

describe("toFileName", () => {
  it("turns the hero name into a safe file name", () => {
    expect(toFileName("Night Glass!")).toBe("night-glass.png");
    expect(toFileName("   ")).toBe("hero.png");
  });
});

describe("HeroPreview", () => {
  beforeEach(() => {
    useBuilderStore.setState({ hero: createEmptyHero() });
    vi.mocked(downloadCardPng).mockClear();
  });

  it("updates the card as the user types", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(screen.getByLabelText(/hero name/i), "Nightglass");

    expect(
      screen.getByRole("heading", { name: "Nightglass" }),
    ).toBeInTheDocument();
  });

  it("asks for required fields before exporting", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.click(screen.getByRole("button", { name: /export png/i }));

    expect(
      await screen.findByText(/fill in the fields marked/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/hero name/i)).toHaveFocus();
    expect(downloadCardPng).not.toHaveBeenCalled();
  });

  it("goes back to the form when exporting from the mobile Preview view", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    const editView = screen.getByRole("button", { name: "Edit" });
    const previewView = screen.getByRole("button", { name: "Preview" });
    await user.click(previewView);
    expect(previewView).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: /export png/i }));

    await vi.waitFor(() =>
      expect(screen.getByLabelText(/hero name/i)).toHaveFocus(),
    );
    expect(editView).toHaveAttribute("aria-pressed", "true");
  });

  it("downloads the card as a PNG named after the hero", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(screen.getByLabelText(/hero name/i), "Nightglass");
    await user.type(screen.getByLabelText(/ability 1 name/i), "Shard Volley");
    await user.type(screen.getByLabelText(/ability 2 name/i), "Mirror Step");
    await user.type(screen.getByLabelText(/ultimate name/i), "Shatterpoint");
    await user.click(screen.getByRole("button", { name: /export png/i }));

    expect(downloadCardPng).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      "nightglass.png",
    );
  });
});
