import { useWatch } from "react-hook-form";
import { CONTROLLER_BUTTONS, LIMITS, PC_KEYS } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import type { KeysPath } from "./types";
import { TextField } from "./ui/TextField";

type Props = {
  path: KeysPath;
  /** Starts the label, e.g. "Ability 1" gives "Ability 1 key". */
  title: string;
};

// The key or button for this move, for whichever controls the hero uses.
export function KeyBindingField({ path, title }: Props) {
  const controls = useWatch<Hero, "controls">({ name: "controls" });
  const pc = controls === "pc";

  return (
    <TextField
      // A fresh field per control scheme, so its suggestions switch cleanly.
      key={controls}
      name={`${path}.${controls}`}
      label={`${title} ${pc ? "key" : "button"}`}
      maxLength={LIMITS.key}
      suggestions={pc ? PC_KEYS : CONTROLLER_BUTTONS}
    />
  );
}
