import { ATTACK_TYPES, LIMITS } from "@/domain/hero/constants";
import { KeyBindingField } from "./KeyBindingField";
import type { AttackPath } from "./types";
import { NumberField } from "./ui/NumberField";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";
import { toOptions } from "./ui/toOptions";

type Props = {
  path: AttackPath;
  /** Starts each label, e.g. "Primary attack" gives "Primary attack name". */
  title: string;
  /** Complex mode adds the attack type and stats. */
  complex: boolean;
  /** Marks the name as required. */
  required?: boolean;
};

// The fields for one attack (primary or secondary).
export function AttackEditor({
  path,
  title,
  complex,
  required = false,
}: Props) {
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
            options={toOptions(ATTACK_TYPES)}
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
