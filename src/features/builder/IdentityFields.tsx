import {
  CONTROL_LABELS,
  CONTROLS,
  LIMITS,
  ROLES,
} from "@/domain/hero/constants";
import { FormSection } from "./ui/FormSection";
import { ImageField } from "./ui/ImageField";
import { OptionGroup } from "./ui/OptionGroup";
import { TextField } from "./ui/TextField";
import { toOptions } from "./ui/toOptions";

const CONTROL_OPTIONS = CONTROLS.map((controls) => ({
  value: controls,
  label: CONTROL_LABELS[controls],
}));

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
        name="controls"
        legend="Controls"
        options={CONTROL_OPTIONS}
      />
      <ImageField
        name="artwork"
        label="Hero image"
        maxSize={1024}
        hint="A cut-out character image works best."
      />
    </FormSection>
  );
}
