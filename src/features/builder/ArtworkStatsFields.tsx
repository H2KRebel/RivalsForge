import { DifficultyField } from "./ui/DifficultyField";
import { FormSection } from "./ui/FormSection";
import { ImageField } from "./ui/ImageField";
import { NumberField } from "./ui/NumberField";

export function ArtworkStatsFields() {
  return (
    <FormSection title="Artwork and stats">
      <ImageField
        name="artwork"
        label="Hero artwork"
        maxSize={1024}
        hint="A cut-out character image works best."
      />
      <div className="grid grid-cols-2 gap-4">
        <NumberField name="stats.health" label="Health" />
        <NumberField name="stats.speed" label="Movement speed" unit="m/s" />
      </div>
      <DifficultyField />
    </FormSection>
  );
}
