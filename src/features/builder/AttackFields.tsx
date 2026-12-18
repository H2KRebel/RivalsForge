import { useWatch } from "react-hook-form";
import { ATTACK_TYPES, LIMITS } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import { KeyBindingField } from "./KeyBindingField";
import { CheckboxField } from "./ui/CheckboxField";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";

export function AttackFields({ complex }: { complex: boolean }) {
  const hasSecondary = useWatch<Hero, "secondaryAttack.enabled">({
    name: "secondaryAttack.enabled",
  });

  return (
    <FormSection title="Attacks">
      <AttackEditor
        path="primaryAttack"
        title="Primary attack"
        complex={complex}
      />
      <CheckboxField
        name="secondaryAttack.enabled"
        label="Add a secondary attack"
        hint="an alt fire, e.g. Right Click"
      />
      {hasSecondary && (
        <AttackEditor
          path="secondaryAttack"
          title="Secondary attack"
          complex={complex}
          required
        />
      )}
    </FormSection>
  );
}

type EditorProps = {
  path: "primaryAttack" | "secondaryAttack";
  title: string;
  complex: boolean;
  required?: boolean;
};

function AttackEditor({
  path,
  title,
  complex,
  required = false,
}: EditorProps) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>

      <TextField
        name={`${path}.name`}
        label={`${title} name`}
        maxLength={LIMITS.abilityName}
        required={required}
      />
      <KeyBindingField path={`${path}.keys`} title={title} />
      <TextField
        name={`${path}.description`}
        label={`${title} description`}
        maxLength={LIMITS.abilityDescription}
        multiline
      />

      {complex && (
        <>
          <OptionGroup
            name={`${path}.type`}
            legend={`${title} type`}
            options={ATTACK_TYPES}
          />
          <div className="grid grid-cols-3 gap-4">
            <NumberField name={`${path}.damage`} label="Damage" />
            <NumberField name={`${path}.range`} label="Range" unit="m" />
            <NumberField name={`${path}.ammo`} label="Ammo" />
          </div>
        </>
      )}
    </fieldset>
  );
}
