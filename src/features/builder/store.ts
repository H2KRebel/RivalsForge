import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware";
import {
  createEmptyHero,
  parseHeroDraft,
  type Hero,
} from "@/domain/hero/schema";

type BuilderState = {
  hero: Hero;
  setHero: (hero: Hero) => void;
};

const draftStorage: StateStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set) => ({
      hero: createEmptyHero(),
      setHero: (hero) => set({ hero }),
    }),
    {
      name: "rivalsforge-draft",
      storage: createJSONStorage(() => draftStorage),
      partialize: ({ hero }) => ({ hero }),
      merge: (saved, current) => {
        const hero = parseHeroDraft(
          (saved as { hero?: unknown } | undefined)?.hero,
        );
        return hero ? { ...current, hero } : current;
      },
    },
  ),
);
