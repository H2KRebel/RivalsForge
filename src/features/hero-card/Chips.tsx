import { Gamepad2, Keyboard } from "lucide-react";
import type { Ability } from "@/domain/hero/schema";
import type { Stat } from "./cardStats";

const keyChipClass =
  "inline-flex items-center gap-1 rounded border border-white/20 bg-black/40 px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap";

// The mouse & keyboard key and the controller button for a move.
export function KeyChips({ keys }: { keys: Ability["keys"] }) {
  if (!keys.pc && !keys.controller) return null;

  return (
    <div className="flex shrink-0 flex-wrap justify-end gap-1">
      {keys.pc && (
        <span className={keyChipClass}>
          <Keyboard aria-hidden="true" className="size-3 opacity-70" />
          <span className="sr-only">Mouse and keyboard: </span>
          {keys.pc}
        </span>
      )}
      {keys.controller && (
        <span className={keyChipClass}>
          <Gamepad2 aria-hidden="true" className="size-3 opacity-70" />
          <span className="sr-only">Controller: </span>
          {keys.controller}
        </span>
      )}
    </div>
  );
}

export function StatChips({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {stats.map((stat) => (
        <span
          key={stat.label}
          className="rounded bg-white/5 px-1.5 py-0.5 text-[11px]"
        >
          <span className="tracking-wide text-muted uppercase">
            {stat.label}
          </span>{" "}
          <span className="font-semibold">{stat.value}</span>
        </span>
      ))}
    </div>
  );
}
