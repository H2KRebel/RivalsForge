import { MODE_LABELS, MODES } from "@/domain/hero/constants";
import { OptionGroup } from "./ui/OptionGroup";

export function ModeToggle() {
  return (
    <div className="flex flex-col gap-1">
      <OptionGroup
        name="mode"
        legend="Mode"
        options={MODES}
        labels={MODE_LABELS}
      />
      <p className="text-sm text-muted">
        Switching modes only shows or hides fields. Nothing you enter is lost.
      </p>
    </div>
  );
}
