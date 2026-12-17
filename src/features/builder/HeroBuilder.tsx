"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { heroSchema, type Hero } from "@/domain/hero/schema";
import { AbilityFields } from "./AbilityFields";
import { AppearanceFields } from "./AppearanceFields";
import { ArtworkStatsFields } from "./ArtworkStatsFields";
import { IdentityFields } from "./IdentityFields";
import { ModeToggle } from "./ModeToggle";
import { PassiveTeamUpFields } from "./PassiveTeamUpFields";
import { PrimaryAttackFields } from "./PrimaryAttackFields";
import { useBuilderStore } from "./store";

export function HeroBuilder() {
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

  // Complex-only fields keep their values while hidden, because React Hook
  // Form only drops them when `shouldUnregister` is on (it is off by default).
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-6"
      >
        <ModeToggle />
        <IdentityFields />
        {complex && <ArtworkStatsFields />}
        {complex && <PrimaryAttackFields />}
        <AbilityFields complex={complex} />
        {complex && <PassiveTeamUpFields />}
        <AppearanceFields />
      </form>
    </FormProvider>
  );
}
