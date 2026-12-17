import { ATTACK_TYPES, LIMITS } from "@/domain/hero/constants";
import { KeyBindingField } from "./KeyBindingField";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";
import { toOptions } from "./ui/toOptions";

type Props = {
  /** Complex mode adds the attack type and stats. */
  complex: boolean;
};

// The card shows the attack once it has a name.
export function PrimaryAttackFields({ complex }: Props) {
  return (
    <FormSection title="Primary attack">
      <TextField
        name="primaryAttack.name"
        label="Attack name"
        maxLength={LIMITS.abilityName}
        placeholder="e.g. Glass Shot"
      />
      <KeyBindingField path="primaryAttack.keys" title="Attack" />
      <TextField
        name="primaryAttack.description"
        label="Attack description"
        maxLength={LIMITS.abilityDescription}
        multiline
      />

      {complex && (
        <>
          <OptionGroup
            name="primaryAttack.type"
            legend="Attack type"
            options={toOptions(ATTACK_TYPES)}
          />
          <div className="grid grid-cols-3 gap-4">
            <NumberField name="primaryAttack.damage" label="Damage" />
            <NumberField name="primaryAttack.range" label="Range" unit="m" />
            <NumberField name="primaryAttack.ammo" label="Ammo" />
          </div>
        </>
      )}
    </FormSection>
  );
}
