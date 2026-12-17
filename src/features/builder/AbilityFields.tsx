import { LIMITS } from "@/domain/hero/constants";
import { FormSection } from "./ui/FormSection";
import { TextField } from "./ui/TextField";

const ABILITIES = [
  { path: "abilities.0", title: "Ability 1" },
  { path: "abilities.1", title: "Ability 2" },
  { path: "ultimate", title: "Ultimate" },
] as const;

export function AbilityFields() {
  return (
    <FormSection title="Abilities">
      {ABILITIES.map(({ path, title }) => (
        <fieldset
          key={path}
          className="flex flex-col gap-3 rounded-lg border border-line p-4"
        >
          <legend className="px-1 text-sm font-semibold">{title}</legend>
          <TextField
            name={`${path}.name`}
            label={`${title} name`}
            maxLength={LIMITS.abilityName}
            required
          />
          <TextField
            name={`${path}.description`}
            label={`${title} description`}
            maxLength={LIMITS.abilityDescription}
            multiline
          />
        </fieldset>
      ))}
    </FormSection>
  );
}
