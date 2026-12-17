import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware";
import {
  createEmptyHero,
  heroDraftSchema,
  type Hero,
} from "@/domain/hero/schema";

type BuilderState = {
  hero: Hero;
  setHero: (hero: Hero) => void;
};

export const DRAFT_KEY = "rivalsforge-draft";

// localStorage, except that a full or blocked storage (e.g. a private window)
// only stops the draft being saved. It never breaks editing.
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
    } catch {
      // Not saved. The hero is still in memory.
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Nothing to remove.
    }
  },
};

// The hero being edited. The form copies every change in here, so other parts
// of the app (live preview, share links) can read the hero without being
// inside the form. It is also saved in the browser as a draft, so a reload
// or a closed tab doesn't lose it.
export const useBuilderStore = create<BuilderState>()(
  persist(
    (set) => ({
      hero: createEmptyHero(),
      setHero: (hero) => set({ hero }),
    }),
    {
      name: DRAFT_KEY,
      storage: createJSONStorage(() => draftStorage),
      partialize: ({ hero }) => ({ hero }),
      // A saved draft is checked like any outside data. One that doesn't
      // match the current hero shape is ignored and the empty hero is used.
      merge: (saved, current) => {
        const result = heroDraftSchema.safeParse(
          (saved as { hero?: unknown } | undefined)?.hero,
        );
        return result.success ? { ...current, hero: result.data } : current;
      },
    },
  ),
);
