import { ATTACK_TYPES, LIMITS } from "@/domain/hero/constants";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";
import { toOptions } from "./ui/toOptions";

export function PrimaryAttackFields() {
  return (
    <FormSection title="Primary attack">
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
        <TextField
          name="primaryAttack.name"
          label="Attack name"
          maxLength={LIMITS.abilityName}
          placeholder="e.g. Glass Shot"
        />
        <TextField
          name="primaryAttack.key"
          label="Attack key"
          maxLength={LIMITS.key}
        />
      </div>
      <OptionGroup
        name="primaryAttack.type"
        legend="Attack type"
        options={toOptions(ATTACK_TYPES)}
      />
      <TextField
        name="primaryAttack.description"
        label="Attack description"
        maxLength={LIMITS.abilityDescription}
        multiline
      />
      <div className="grid grid-cols-3 gap-4">
        <NumberField name="primaryAttack.damage" label="Damage" />
        <NumberField name="primaryAttack.range" label="Range" unit="m" />
        <NumberField name="primaryAttack.ammo" label="Ammo" />
      </div>
    </FormSection>
  );
}
