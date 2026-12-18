"use client";

import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { ABILITY_TYPES, LIMITS, MAX_ABILITIES } from "@/domain/hero/constants";
import { createEmptyAbility, type Hero } from "@/domain/hero/schema";
import { KeyBindingField } from "./KeyBindingField";
import type { AbilityPath } from "./types";
import { FormSection } from "./ui/FormSection";
import { ImageField } from "./ui/ImageField";
import { NumberField } from "./ui/NumberField";
import { SelectField } from "./ui/SelectField";
import { TextField } from "./ui/TextField";
import { buttonClass } from "./ui/styles";

export function AbilityFields({ complex }: { complex: boolean }) {
  const { control } = useFormContext<Hero>();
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

type EditorProps = {
  path: AbilityPath;
  title: string;
  complex: boolean;
  onRemove?: () => void;
};

function AbilityEditor({ path, title, complex, onRemove }: EditorProps) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${title.toLowerCase()}`}
          className={`self-end ${buttonClass}`}
        >
          Remove
        </button>
      )}
      {complex && (
        <ImageField
          name={`${path}.image`}
          label={`${title} image`}
          maxSize={256}
        />
      )}
      <TextField
        name={`${path}.name`}
        label={`${title} name`}
        maxLength={LIMITS.abilityName}
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <KeyBindingField path={`${path}.keys`} title={title} />
        <TextField
          name={`${path}.stance`}
          label={`${title} stance`}
          maxLength={LIMITS.stance}
          placeholder="e.g. In flight"
        />
      </div>
      <TextField
        name={`${path}.description`}
        label={`${title} description`}
        maxLength={LIMITS.abilityDescription}
        multiline
      />

      {complex && (
        <>
          <SelectField
            name={`${path}.type`}
            label={`${title} type`}
            options={ABILITY_TYPES}
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <NumberField name={`${path}.damage`} label="Damage" />
            <NumberField name={`${path}.cooldown`} label="Cooldown" unit="s" />
            <TextField
              name={`${path}.cost`}
              label="Cost"
              maxLength={LIMITS.cost}
              placeholder={path === "ultimate" ? "e.g. 3400" : "e.g. 65/s"}
            />
            <NumberField name={`${path}.range`} label="Range" unit="m" />
            <NumberField name={`${path}.duration`} label="Duration" unit="s" />
          </div>
        </>
      )}
    </fieldset>
  );
}
