import { useWatch } from "react-hook-form";
import { CONTROLLER_BUTTONS, LIMITS, PC_KEYS } from "@/domain/hero/constants";
import type { Hero } from "@/domain/hero/schema";
import type { KeysPath } from "./types";
import { TextField } from "./ui/TextField";

type Props = {
  path: KeysPath;
  title: string;
};

export function KeyBindingField({ path, title }: Props) {
  const controls = useWatch<Hero, "controls">({ name: "controls" });
  const pc = controls === "pc";

  return (
    <TextField
      key={controls}
      name={`${path}.${controls}`}
      label={`${title} ${pc ? "key" : "button"}`}
      maxLength={LIMITS.key}
      suggestions={pc ? PC_KEYS : CONTROLLER_BUTTONS}
    />
  );
}
