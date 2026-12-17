import { useWatch } from "react-hook-form";
import { LIMITS, TEAM_UP_HEROES, TEAM_UP_SLOTS } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import { KeyBindingField } from "./KeyBindingField";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";
import { SelectField } from "./ui/SelectField";
import { TextField } from "./ui/TextField";

type Props = {
  /** Complex mode adds a cooldown. */
  complex: boolean;
};

const SLOTS = Array.from({ length: TEAM_UP_SLOTS }, (_, index) => index);

export function TeamUpFields({ complex }: Props) {
  return (
    <FormSection title="Team-Ups">
      {SLOTS.map((index) => (
        <TeamUpEditor key={index} index={index} complex={complex} />
      ))}
    </FormSection>
  );
}

// One Team-Up slot. The rest of its fields appear once a partner is picked;
// clearing the partner hides them but keeps what was typed.
function TeamUpEditor({ index, complex }: { index: number } & Props) {
  const path = `teamUps.${index}` as const;
  const title = `Team-Up ${index + 1}`;
  const partner = useWatch<Hero, `teamUps.${number}.partner`>({
    name: `${path}.partner`,
  });

  return (
    <fieldset className="flex flex-col gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>

      <SelectField
        name={`${path}.partner`}
        label={`${title} partner`}
        options={TEAM_UP_HEROES}
        emptyOption="No Team-Up"
      />

      {partner === null ? (
        <p className="text-sm text-muted">
          Pick a partner to add this Team-Up to the card.
        </p>
      ) : (
        <>
          <TextField
            name={`${path}.name`}
            label={`${title} name`}
            maxLength={LIMITS.abilityName}
            required
          />
          <KeyBindingField path={`${path}.keys`} title={title} />
          <TextField
            name={`${path}.description`}
            label={`${title} description`}
            maxLength={LIMITS.teamUpDescription}
            multiline
          />
          {complex && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <NumberField
                name={`${path}.cooldown`}
                label="Cooldown"
                unit="s"
              />
            </div>
          )}
        </>
      )}
    </fieldset>
  );
}
