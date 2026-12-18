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
  use(browser("The builder starts from a draft saved in localStorage."));

  const [loaded, setLoaded] = useState({ key: 0, focusName: false });

  const loadHero = useCallback((hero: Hero, focusName: boolean) => {
    useBuilderStore.getState().setHero(hero);
    setLoaded((current) => ({ key: current.key + 1, focusName }));
  }, []);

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
  focusName: boolean;
  onNewHero: () => void;
};

function BuilderForm({ focusName, onNewHero }: BuilderFormProps) {
  const [view, setView] = useState<View>("edit");
  const containerRef = useRef<HTMLDivElement>(null);
  const form = useForm<Hero>({
    resolver: zodResolver(heroSchema),
    defaultValues: useBuilderStore.getState().hero,
    mode: "onTouched",
  });
  const complex =
    useWatch({ control: form.control, name: "mode" }) === "complex";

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
    const top = containerRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy(0, top);
  }

  function showErrors() {
    if (view === "edit") return;
    showView("edit");
    void form.trigger(undefined, { shouldFocus: true });
  }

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
          <StatsFields />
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
