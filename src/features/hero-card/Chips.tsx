import type { Controls } from "@/domain/hero/constants";
import type { Stat } from "./cardStats";

/** The binding a move shows, for the hero's chosen controls. */
export type Binding = { controls: Controls; value: string };

const BINDING_NAMES: Record<Controls, string> = {
  pc: "Key",
  controller: "Button",
};

// The key or button for a move, shown under its icon.
export function KeyBadge({
  binding,
  accent,
}: {
  binding: Binding;
  accent: string;
}) {
  if (!binding.value) return null;

  return (
    <span
      className="max-w-full rounded-sm px-1.5 py-0.5 text-center text-[10px] leading-tight font-black wrap-break-word uppercase"
      style={{ backgroundColor: accent, color: "#0b0d12" }}
    >
      <span className="sr-only">{BINDING_NAMES[binding.controls]}: </span>
      {binding.value}
    </span>
  );
}

// A move's numbers as one line, e.g. "COOLDOWN 8s  RANGE 20m".
export function StatList({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;

  return (
    <p className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px]">
      {stats.map((stat) => (
        <span key={stat.label}>
          <span className="font-bold tracking-wider text-muted uppercase">
            {stat.label}
          </span>{" "}
          <span className="font-semibold">{stat.value}</span>
        </span>
      ))}
    </p>
  );
}
