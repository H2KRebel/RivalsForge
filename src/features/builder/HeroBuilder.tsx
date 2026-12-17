"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { heroSchema, type Hero } from "@/domain/hero/schema";
import { HeroPreview } from "@/features/hero-card/HeroPreview";
import { AbilityFields } from "./AbilityFields";
import { AppearanceFields } from "./AppearanceFields";
import { StatsFields } from "./StatsFields";
import { IdentityFields } from "./IdentityFields";
import { ModeToggle } from "./ModeToggle";
import { PassiveTeamUpFields } from "./PassiveTeamUpFields";
import { PrimaryAttackFields } from "./PrimaryAttackFields";
import { useBuilderStore } from "./store";

type View = "edit" | "preview";

const VIEWS: readonly { value: View; label: string }[] = [
  { value: "edit", label: "Edit" },
  { value: "preview", label: "Preview" },
];

export function HeroBuilder() {
  // Below the xl breakpoint only one panel fits, so a toggle picks which.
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
        className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_600px]"
      >
        <div
          role="group"
          aria-label="Show"
          className="sticky top-0 z-10 -mx-4 -mb-4 flex gap-2 bg-page/95 px-4 py-2 backdrop-blur xl:hidden"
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
          className={`flex-col gap-6 ${view === "edit" ? "flex" : "hidden xl:flex"}`}
        >
          <ModeToggle />
          <IdentityFields />
          {complex && <StatsFields />}
          <PrimaryAttackFields complex={complex} />
          <AbilityFields complex={complex} />
          {complex && <PassiveTeamUpFields />}
          <AppearanceFields />
        </form>

        <aside
          className={`min-w-0 xl:sticky xl:top-6 xl:block xl:max-h-[calc(100vh-3rem)] xl:self-start xl:overflow-y-auto ${view === "preview" ? "" : "hidden"}`}
        >
          <HeroPreview onInvalid={showErrors} />
        </aside>
      </div>
    </FormProvider>
  );
}
