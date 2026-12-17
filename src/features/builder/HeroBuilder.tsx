"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FilePlus } from "lucide-react";
import {
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { browser, flushSync } from "react-dom";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { createEmptyHero, heroSchema, type Hero } from "@/domain/hero/schema";
import { HeroPreview } from "@/features/hero-card/HeroPreview";
import { takeSharedHero } from "@/features/share/shareLink";
import { AbilityFields } from "./AbilityFields";
import { AppearanceFields } from "./AppearanceFields";
import { AttackFields } from "./AttackFields";
import { StatsFields } from "./StatsFields";
import { IdentityFields } from "./IdentityFields";
import { ModeToggle } from "./ModeToggle";
import { PassiveFields } from "./PassiveFields";
import { TeamUpFields } from "./TeamUpFields";
import { useBuilderStore } from "./store";
import { buttonClass } from "./ui/styles";

type View = "edit" | "preview";

const VIEWS: readonly { value: View; label: string }[] = [
  { value: "edit", label: "Edit" },
  { value: "preview", label: "Preview" },
];

export function HeroBuilder() {
  // The builder starts from browser-only data (the saved draft, or a share
  // link), so it isn't prerendered: the page's loading message shows until
  // it renders in the browser.
  use(browser("The builder starts from a draft saved in localStorage."));

  // Loading a whole hero puts it in the store and remounts the form (a new
  // key), so the form starts fresh from it like it does on page load.
  const [loaded, setLoaded] = useState({ key: 0, focusName: false });

  const loadHero = useCallback((hero: Hero, focusName: boolean) => {
    useBuilderStore.getState().setHero(hero);
    setLoaded((current) => ({ key: current.key + 1, focusName }));
  }, []);

  // A share link opens its hero in place of the draft: on page load, and
  // when a link is pasted into a tab that already has the builder open. A
  // layout effect, so the draft never flashes up before the shared hero.
  useLayoutEffect(() => {
    function openSharedHero() {
      const shared = takeSharedHero();
      if (shared) loadHero(shared, false);
    }
    openSharedHero();
    window.addEventListener("hashchange", openSharedHero);
    return () => window.removeEventListener("hashchange", openSharedHero);
  }, [loadHero]);

  function startNewHero() {
    const sure = window.confirm(
      "Start a new hero? This clears the one you're working on.",
    );
    if (!sure) return;
    // Keep the mode and controls the user picked; clear everything else.
    const { mode, controls } = useBuilderStore.getState().hero;
    loadHero({ ...createEmptyHero(), mode, controls }, true);
  }

  return (
    <BuilderForm
      key={loaded.key}
      focusName={loaded.focusName}
      onNewHero={startNewHero}
    />
  );
}

type BuilderFormProps = {
  /** Put the cursor in Hero name once the form appears. */
  focusName: boolean;
  onNewHero: () => void;
};

function BuilderForm({ focusName, onNewHero }: BuilderFormProps) {
  // Below the lg breakpoint only one panel fits, so a toggle picks which.
  const [view, setView] = useState<View>("edit");
  const containerRef = useRef<HTMLDivElement>(null);
  const form = useForm<Hero>({
    resolver: zodResolver(heroSchema),
    defaultValues: useBuilderStore.getState().hero,
    // Show an error once the user leaves a field, not while they type.
    mode: "onTouched",
  });
  const complex =
    useWatch({ control: form.control, name: "mode" }) === "complex";

  // Copy every change into the store. structuredClone gives the store its own
  // copy, so the form can't change the store's data behind its back.
  useEffect(() => {
    return form.subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        useBuilderStore.getState().setHero(structuredClone(values));
      },
    });
  }, [form]);

  useEffect(() => {
    if (focusName) form.setFocus("name");
  }, [focusName, form]);

  function showView(next: View) {
    flushSync(() => setView(next));
    // Start the newly shown panel at its top, not partway down the page.
    const top = containerRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy(0, top);
  }

  // Export found errors while the form was hidden: show the form, then
  // check again so focus can move to the first field to fix.
  function showErrors() {
    if (view === "edit") return;
    showView("edit");
    void form.trigger(undefined, { shouldFocus: true });
  }

  // Complex-only fields keep their values while hidden, because React Hook
  // Form only drops them when `shouldUnregister` is on (it is off by default).
  // The preview sits inside FormProvider so Export can run the form's checks.
  return (
    <FormProvider {...form}>
      <div
        ref={containerRef}
        className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_600px]"
      >
        <div
          role="group"
          aria-label="Show"
          className="sticky top-0 z-10 -mx-4 -mb-4 flex gap-2 bg-page/95 px-4 py-2 backdrop-blur lg:hidden"
        >
          {VIEWS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => showView(value)}
              className="flex-1 cursor-pointer rounded-md border border-line px-3 py-2 text-sm font-semibold aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-page"
            >
              {label}
            </button>
          ))}
        </div>

        <form
          noValidate
          onSubmit={(event) => event.preventDefault()}
          className={`min-w-0 flex-col gap-6 ${view === "edit" ? "flex" : "hidden lg:flex"}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <ModeToggle />
            <button
              type="button"
              onClick={onNewHero}
              className={`flex items-center gap-1.5 ${buttonClass}`}
            >
              <FilePlus aria-hidden="true" className="size-4" />
              New hero
            </button>
          </div>
          <IdentityFields />
          {complex && <StatsFields />}
          <AttackFields complex={complex} />
          <AbilityFields complex={complex} />
          <PassiveFields />
          <TeamUpFields complex={complex} />
          <AppearanceFields />
        </form>

        <aside
          className={`min-w-0 lg:sticky lg:top-6 lg:block lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto ${view === "preview" ? "" : "hidden"}`}
        >
          <HeroPreview onInvalid={showErrors} />
        </aside>
      </div>
    </FormProvider>
  );
}
