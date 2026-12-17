import { beforeEach, describe, expect, it } from "vitest";
import { createEmptyHero } from "@/domain/hero/schema";
import { useBuilderStore } from "./store";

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
});
