"use client";

import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { MAX_ABILITIES } from "@/domain/hero/constants";
import { createEmptyAbility, type Hero } from "@/domain/hero/schema";
import { AbilityEditor } from "./AbilityEditor";
import { FormSection } from "./ui/FormSection";
import { buttonClass } from "./ui/styles";

type Props = {
  complex: boolean;
};

export function AbilityFields({ complex }: Props) {
  const { control } = useFormContext<Hero>();
  // useFieldArray adds and removes list items and gives each a stable `id`
  // to use as its React key.
  const { fields, append, remove } = useFieldArray({
    control,
    name: "abilities",
  });
  const canAdd = fields.length < MAX_ABILITIES;

  return (
    <FormSection title="Abilities">
      <p className="text-sm text-muted">
        Two abilities can share a key: give each one a stance, like &ldquo;In
        flight&rdquo; and &ldquo;On the ground&rdquo;.
      </p>
      {fields.map((field, index) => (
        <AbilityEditor
          key={field.id}
          path={`abilities.${index}`}
          title={`Ability ${index + 1}`}
          complex={complex}
          // A hero keeps at least one regular ability.
          onRemove={fields.length > 1 ? () => remove(index) : undefined}
        />
      ))}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            append(createEmptyAbility(), {
              focusName: `abilities.${fields.length}.name`,
            })
          }
          disabled={!canAdd}
          className={`flex items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50 ${buttonClass}`}
        >
          <Plus aria-hidden="true" className="size-4" />
          Add ability
        </button>
        {!canAdd && (
          <p className="text-sm text-muted">
            That&apos;s the maximum of {MAX_ABILITIES}.
          </p>
        )}
      </div>

      <AbilityEditor path="ultimate" title="Ultimate" complex={complex} />
    </FormSection>
  );
}
