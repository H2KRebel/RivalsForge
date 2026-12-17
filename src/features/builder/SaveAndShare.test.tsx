import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyHero, type Hero } from "@/domain/hero/schema";
import { decodeHero, encodeHero } from "@/features/share/shareLink";
import { HeroBuilder } from "./HeroBuilder";
import { DRAFT_KEY, useBuilderStore } from "./store";

const storedHero = () => useBuilderStore.getState().hero;
const heroName = () => screen.getByLabelText(/hero name/i);
const named = (name: string): Hero => ({ ...createEmptyHero(), name });

function openLink(hero: Hero) {
  window.history.replaceState(null, "", `/#hero=${encodeHero(hero)}`);
}

describe("saving and sharing", () => {
  beforeEach(() => {
    useBuilderStore.setState({ hero: createEmptyHero() });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, "", "/");
  });

  it("starts from the draft saved in the browser", async () => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ state: { hero: named("Nightglass") } }),
    );
    await useBuilderStore.persist.rehydrate();

    render(<HeroBuilder />);

    expect(heroName()).toHaveValue("Nightglass");
  });

  it("opens a share link in place of the draft", () => {
    useBuilderStore.setState({ hero: named("Old draft") });
    openLink(named("Shared"));

    render(<HeroBuilder />);

    expect(heroName()).toHaveValue("Shared");
    expect(storedHero().name).toBe("Shared");
    expect(window.location.hash).toBe("");
  });

  it("opens a share link pasted into a tab that is already open", () => {
    render(<HeroBuilder />);

    act(() => {
      openLink(named("Pasted"));
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

    expect(heroName()).toHaveValue("Pasted");
  });

  it("copies a link that opens the same hero", async () => {
    const user = userEvent.setup();
    render(<HeroBuilder />);

    await user.type(heroName(), "Nightglass");
    await user.click(screen.getByRole("button", { name: /copy link/i }));

    expect(await screen.findByText(/link copied/i)).toBeInTheDocument();
    const link = await navigator.clipboard.readText();
    expect(decodeHero(link.split("#hero=")[1])?.name).toBe("Nightglass");
  });

  it("starts a new hero only after confirming, keeping the mode", async () => {
    const user = userEvent.setup();
    useBuilderStore.setState({
      hero: { ...named("Nightglass"), mode: "complex" },
    });
    const confirm = vi.spyOn(window, "confirm");
    render(<HeroBuilder />);

    confirm.mockReturnValueOnce(false);
    await user.click(screen.getByRole("button", { name: /new hero/i }));
    expect(heroName()).toHaveValue("Nightglass");

    confirm.mockReturnValueOnce(true);
    await user.click(screen.getByRole("button", { name: /new hero/i }));
    expect(heroName()).toHaveValue("");
    expect(heroName()).toHaveFocus();
    expect(storedHero().mode).toBe("complex");
    expect(storedHero().name).toBe("");
  });
});
