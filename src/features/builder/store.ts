import { create } from "zustand";
import { createEmptyHero, type Hero } from "@/domain/hero/schema";

type BuilderState = {
  hero: Hero;
  setHero: (hero: Hero) => void;
};

// The hero being edited. The form copies every change in here, so other parts
// of the app (live preview, autosave, share links) can read the hero without
// being inside the form.
export const useBuilderStore = create<BuilderState>()((set) => ({
  hero: createEmptyHero(),
  setHero: (hero) => set({ hero }),
}));
