import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no ResizeObserver. Components only need it to exist in tests.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Unmount rendered components between tests so they don't leak into each other.
afterEach(() => {
  cleanup();
  // The saved draft lives in localStorage; start every test without one.
  localStorage.clear();
});
