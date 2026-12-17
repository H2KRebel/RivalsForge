"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { heroSchema, type Hero } from "@/domain/hero/schema";
import { AbilityFields } from "./AbilityFields";
import { AppearanceFields } from "./AppearanceFields";
import { IdentityFields } from "./IdentityFields";
import { useBuilderStore } from "./store";

export function HeroBuilder() {
  const form = useForm<Hero>({
    resolver: zodResolver(heroSchema),
    defaultValues: useBuilderStore.getState().hero,
    // Show an error once the user leaves a field, not while they type.
    mode: "onTouched",
  });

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

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-6"
      >
        <IdentityFields />
        <AbilityFields />
        <AppearanceFields />
      </form>
    </FormProvider>
  );
}
