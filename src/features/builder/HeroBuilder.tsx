"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { heroSchema, type Hero } from "@/domain/hero/schema";
import { AbilityFields } from "./AbilityFields";
import { AppearanceFields } from "./AppearanceFields";
import { IdentityFields } from "./IdentityFields";
import { ModeToggle } from "./ModeToggle";
import { useBuilderStore } from "./store";
import { FormSection } from "./ui/FormSection";

export function HeroBuilder() {
  const form = useForm<Hero>({
    resolver: zodResolver(heroSchema),
    defaultValues: useBuilderStore.getState().hero,
    // Show an error once the user leaves a field, not while they type.
    mode: "onTouched",
  });
  const mode = useWatch({ control: form.control, name: "mode" });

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

  // Fields that aren't on screen keep their values, because React Hook Form
  // only drops them when `shouldUnregister` is on (it is off by default).
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-6"
      >
        <ModeToggle />
        <IdentityFields />
        <AbilityFields />
        <AppearanceFields />
        {mode === "complex" && (
          <FormSection title="Complex details">
            <p className="text-sm text-muted">
              Stats, detailed abilities, a passive, a Team-Up and lore will
              appear here.
            </p>
          </FormSection>
        )}
      </form>
    </FormProvider>
  );
}
