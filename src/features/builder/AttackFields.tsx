import { useWatch } from "react-hook-form";
import type { Hero } from "@/domain/hero/schema";
import { AttackEditor } from "./AttackEditor";
import { CheckboxField } from "./ui/CheckboxField";
import { FormSection } from "./ui/FormSection";

type Props = {
  complex: boolean;
};

// The primary attack, plus an optional secondary one (e.g. on Right Click).
// The card shows the primary attack once it has a name.
export function AttackFields({ complex }: Props) {
  const hasSecondary = useWatch<Hero, "secondaryAttack.enabled">({
    name: "secondaryAttack.enabled",
  });

  return (
    <FormSection title="Attacks">
      <AttackEditor
        path="primaryAttack"
        title="Primary attack"
        complex={complex}
      />
      <CheckboxField
        name="secondaryAttack.enabled"
        label="Add a secondary attack"
        hint="an alt fire, e.g. Right Click"
      />
      {hasSecondary && (
        <AttackEditor
          path="secondaryAttack"
          title="Secondary attack"
          complex={complex}
          required
        />
      )}
    </FormSection>
  );
}
