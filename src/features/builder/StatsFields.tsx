import { DifficultyField } from "./ui/DifficultyField";
import { FormSection } from "./ui/FormSection";
import { NumberField } from "./ui/NumberField";

export function StatsFields() {
  return (
    <FormSection title="Stats">
      <div className="grid grid-cols-2 gap-4">
        <NumberField name="stats.health" label="Health" />
        <NumberField name="stats.speed" label="Movement speed" unit="m/s" />
      </div>
      <DifficultyField />
    </FormSection>
  );
}
