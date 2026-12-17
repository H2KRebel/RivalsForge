import { ATTACK_TYPES, LIMITS, ROLES } from "@/domain/hero/constants";
import { FormSection } from "./ui/FormSection";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value }));

export function IdentityFields() {
  return (
    <FormSection title="Identity">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="name"
          label="Hero name"
          maxLength={LIMITS.name}
          required
          placeholder="e.g. Nightglass"
        />
        <TextField
          name="alias"
          label="Alias"
          maxLength={LIMITS.alias}
          placeholder="e.g. Mara Quill"
        />
      </div>
      <OptionGroup name="role" legend="Role" options={toOptions(ROLES)} />
      <OptionGroup
        name="attackType"
        legend="Primary attack"
        options={toOptions(ATTACK_TYPES)}
      />
    </FormSection>
  );
}
