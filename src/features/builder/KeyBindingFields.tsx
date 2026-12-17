import { CONTROLLER_BUTTONS, LIMITS, PC_KEYS } from "@/domain/hero/constants";
import type { KeysPath } from "./types";
import { TextField } from "./ui/TextField";

type Props = {
  path: KeysPath;
};

// The button for this move on mouse & keyboard and on a controller.
export function KeyBindingFields({ path }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        name={`${path}.pc`}
        label="Mouse & keyboard"
        maxLength={LIMITS.key}
        suggestions={PC_KEYS}
      />
      <TextField
        name={`${path}.controller`}
        label="Controller"
        maxLength={LIMITS.key}
        suggestions={CONTROLLER_BUTTONS}
      />
    </div>
  );
}
