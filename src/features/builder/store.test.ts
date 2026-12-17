import { beforeEach, describe, expect, it } from "vitest";
import { createEmptyHero } from "@/domain/hero/schema";
import { DRAFT_KEY, useBuilderStore } from "./store";

const savedDraft = () => JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");

describe("builder store", () => {
  beforeEach(() => {
    useBuilderStore.setState({ hero: createEmptyHero() });
  });

  it("starts with an empty Simple hero", () => {
    expect(useBuilderStore.getState().hero).toEqual(createEmptyHero());
  });

  it("replaces the hero", () => {
    const hero = { ...createEmptyHero(), name: "Nightglass" };
    useBuilderStore.getState().setHero(hero);
    expect(useBuilderStore.getState().hero.name).toBe("Nightglass");
  });

  it("saves the hero as a draft in the browser", () => {
    useBuilderStore
      .getState()
      .setHero({ ...createEmptyHero(), name: "Nightglass" });

    expect(savedDraft().state.hero.name).toBe("Nightglass");
  });

  it("loads a saved draft", async () => {
    const draft = { ...createEmptyHero(), name: "Nightglass" };
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ state: { hero: draft } }));

    await useBuilderStore.persist.rehydrate();

    expect(useBuilderStore.getState().hero).toEqual(draft);
  });

  it("ignores a saved draft that isn't a valid hero", async () => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ state: { hero: { name: 42 } } }),
    );

    await useBuilderStore.persist.rehydrate();

    expect(useBuilderStore.getState().hero).toEqual(createEmptyHero());
  });
});
