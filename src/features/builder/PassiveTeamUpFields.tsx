import { LIMITS, TEAM_UP_HEROES } from "@/domain/hero/constants";
import { FormSection } from "./ui/FormSection";
import { SelectField } from "./ui/SelectField";
import { TextField } from "./ui/TextField";

export function PassiveTeamUpFields() {
  return (
    <>
      <FormSection title="Passive">
        <TextField
          name="passive.name"
          label="Passive name"
          maxLength={LIMITS.abilityName}
        />
        <TextField
          name="passive.description"
          label="Passive description"
          maxLength={LIMITS.abilityDescription}
          multiline
        />
      </FormSection>

      <FormSection title="Team-Up">
        <SelectField
          name="teamUp.partner"
          label="Partner hero"
          options={TEAM_UP_HEROES}
          emptyOption="No Team-Up"
        />
        <TextField
          name="teamUp.description"
          label="What the combo does"
          maxLength={LIMITS.teamUpDescription}
          multiline
        />
      </FormSection>
    </>
  );
}
