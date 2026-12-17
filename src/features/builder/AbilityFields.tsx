import { ABILITY_TYPES, LIMITS } from "@/domain/hero/constants";
import type { AbilityPath } from "./types";
import { FormSection } from "./ui/FormSection";
import { ImageField } from "./ui/ImageField";
import { NumberField } from "./ui/NumberField";
import { SelectField } from "./ui/SelectField";
import { TextField } from "./ui/TextField";

const ABILITIES: readonly { path: AbilityPath; title: string }[] = [
  { path: "abilities.0", title: "Ability 1" },
  { path: "abilities.1", title: "Ability 2" },
  { path: "ultimate", title: "Ultimate" },
];

type Props = {
  /** Complex mode adds an image, key, type and stats to each ability. */
  complex: boolean;
};

export function AbilityFields({ complex }: Props) {
  return (
    <FormSection title="Abilities">
      {ABILITIES.map(({ path, title }) => (
        <fieldset
          key={path}
          className="flex flex-col gap-3 rounded-lg border border-line p-4"
        >
          <legend className="px-1 text-sm font-semibold">{title}</legend>

          {complex && (
            <ImageField
              name={`${path}.image`}
              label={`${title} image`}
              maxSize={256}
            />
          )}
          <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
            <TextField
              name={`${path}.name`}
              label={`${title} name`}
              maxLength={LIMITS.abilityName}
              required
            />
            {complex && (
              <TextField
                name={`${path}.key`}
                label={`${title} key`}
                maxLength={LIMITS.key}
              />
            )}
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
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <NumberField name={`${path}.damage`} label="Damage" />
                <NumberField
                  name={`${path}.cooldown`}
                  label="Cooldown"
                  unit="s"
                />
                <NumberField name={`${path}.range`} label="Range" unit="m" />
                <NumberField
                  name={`${path}.duration`}
                  label="Duration"
                  unit="s"
                />
              </div>
            </>
          )}
        </fieldset>
      ))}
    </FormSection>
  );
}
