import type { ReactNode } from "react";
import type { Ability } from "@/domain/hero/schema";
import type { Stat } from "./cardStats";
import { KeyChips, StatChips } from "./Chips";

type Props = {
  name: string;
  /** Shown in place of an empty name. */
  fallbackName: string;
  description: string;
  /** Shown in the icon box when there is no uploaded image. */
  icon: ReactNode;
  image?: string | null;
  keys?: Ability["keys"];
  /** A small label next to the name, e.g. the ability type. */
  tag?: string;
  stats?: Stat[];
  accent: string;
  /** Outlines the row in the accent colour (used for the ultimate). */
  highlight?: boolean;
};

// One move on the card: an attack, ability, ultimate, passive or Team-Up.
export function MoveRow({
  name,
  fallbackName,
  description,
  icon,
  image,
  keys,
  tag,
  stats = [],
  accent,
  highlight = false,
}: Props) {
  return (
    <div
      className="flex gap-3 rounded-lg bg-black/25 p-3"
      style={highlight ? { boxShadow: `inset 0 0 0 1px ${accent}` } : undefined}
    >
      <div
        className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-black/40 text-lg font-bold"
        style={{ color: accent }}
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- a local data URL; html-to-image needs a plain <img>
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          icon
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <h4 className="font-bold wrap-break-word">
              {name || <span className="text-muted">{fallbackName}</span>}
            </h4>
            {tag && (
              <p className="text-[10px] tracking-wider text-muted uppercase">
                {tag}
              </p>
            )}
          </div>
          {keys && <KeyChips keys={keys} />}
        </div>
        {description && (
          <p className="text-sm wrap-break-word whitespace-pre-line text-fg/80">
            {description}
          </p>
        )}
        <StatChips stats={stats} />
      </div>
    </div>
  );
}
