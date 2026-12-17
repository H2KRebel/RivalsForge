import { MODES, type Mode } from "@/domain/hero/constants";
import { OptionGroup } from "./ui/OptionGroup";

const MODE_LABELS: Record<Mode, string> = {
  simple: "Simple",
  complex: "Complex",
};

const MODE_OPTIONS = MODES.map((mode) => ({
  value: mode,
  label: MODE_LABELS[mode],
}));

export function ModeToggle() {
  return (
    <div className="flex flex-col gap-1">
      <OptionGroup name="mode" legend="Mode" options={MODE_OPTIONS} />
      <p className="text-sm text-muted">
        Switching modes only shows or hides fields. Nothing you enter is lost.
      </p>
    </div>
  );
}
