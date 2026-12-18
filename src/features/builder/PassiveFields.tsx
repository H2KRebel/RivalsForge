import { useWatch } from "react-hook-form";
import { LIMITS } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import { CheckboxField } from "./ui/CheckboxField";
import { FormSection } from "./ui/FormSection";
import { TextField } from "./ui/TextField";

export function PassiveFields() {
  const hasSecond = useWatch<Hero, "secondPassive.enabled">({
    name: "secondPassive.enabled",
  });

  return (
    <FormSection title="Passives">
      <PassiveEditor path="passive" title="Passive" />
      <CheckboxField
        name="secondPassive.enabled"
        label="Add a second passive"
      />
      {hasSecond && (
        <PassiveEditor path="secondPassive" title="Second passive" required />
      )}
    </FormSection>
  );
}

type EditorProps = {
  path: "passive" | "secondPassive";
  title: string;
  required?: boolean;
};

function PassiveEditor({ path, title, required = false }: EditorProps) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>
      <TextField
        name={`${path}.name`}
        label={`${title} name`}
        maxLength={LIMITS.abilityName}
        required={required}
      />
      <TextField
        name={`${path}.description`}
        label={`${title} description`}
        maxLength={LIMITS.abilityDescription}
        multiline
      />
    </fieldset>
  );
}
