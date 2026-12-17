import { ABILITY_TYPES, LIMITS } from "@/domain/hero/constants";
import { KeyBindingField } from "./KeyBindingField";
import type { AbilityPath } from "./types";
import { ImageField } from "./ui/ImageField";
import { NumberField } from "./ui/NumberField";
import { SelectField } from "./ui/SelectField";
import { TextField } from "./ui/TextField";
import { buttonClass } from "./ui/styles";

type Props = {
  path: AbilityPath;
  title: string;
  /** Complex mode adds an image, a type and stats. */
  complex: boolean;
  /** Shown as a Remove button when given. */
  onRemove?: () => void;
};

// The fields for one ability (or the ultimate).
export function AbilityEditor({ path, title, complex, onRemove }: Props) {
  return (
    <fieldset className="flex flex-col gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 text-sm font-semibold">{title}</legend>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${title.toLowerCase()}`}
          className={`self-end ${buttonClass}`}
        >
          Remove
        </button>
      )}
      {complex && (
        <ImageField
          name={`${path}.image`}
          label={`${title} image`}
          maxSize={256}
        />
      )}
      <TextField
        name={`${path}.name`}
        label={`${title} name`}
        maxLength={LIMITS.abilityName}
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <KeyBindingField path={`${path}.keys`} title={title} />
        <TextField
          name={`${path}.stance`}
          label={`${title} stance`}
          maxLength={LIMITS.stance}
          placeholder="e.g. In flight"
        />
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
            <NumberField name={`${path}.cooldown`} label="Cooldown" unit="s" />
            <NumberField name={`${path}.range`} label="Range" unit="m" />
            <NumberField name={`${path}.duration`} label="Duration" unit="s" />
          </div>
        </>
      )}
    </fieldset>
  );
}
