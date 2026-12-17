import type { ReactNode } from "react";
import type { Stat } from "./cardStats";
import { KeyBadge, StatList, type Binding } from "./Chips";

type Props = {
  name: string;
  /** Shown in place of an empty name. */
  fallbackName: string;
  description: string;
  /** Shown in the icon frame when there is no uploaded image. */
  icon: ReactNode;
  image?: string | null;
  binding?: Binding;
  /** When the move fires if it shares a key, e.g. "In flight". */
  stance?: string;
  /** A small label next to the name, e.g. the ability type. */
  tag?: string;
  stats?: Stat[];
  accent: string;
  /** Draws the frame and name in the accent colour (used for the ultimate). */
  highlight?: boolean;
};

// A flat-topped hexagon, the shape from the RivalsForge logo.
const HEXAGON = "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";

// One move on the card: an attack, ability, ultimate, passive or Team-Up.
export function MoveRow({
  name,
  fallbackName,
  description,
  icon,
  image,
  binding,
  stance,
  tag,
  stats = [],
  accent,
  highlight = false,
}: Props) {
  return (
    <div className="flex gap-4">
      <div className="flex w-20 shrink-0 flex-col items-center gap-1.5">
        {/* Two stacked hexagons: the outer one shows as a thin frame. */}
        <div
          className="relative h-12 w-14 bg-white/25"
          style={{
            clipPath: HEXAGON,
            ...(highlight && { backgroundColor: accent }),
          }}
        >
          <div
            className="absolute inset-0.5 flex items-center justify-center overflow-hidden bg-page text-lg font-bold"
            style={{ clipPath: HEXAGON, color: accent }}
          >
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element -- a local data URL; html-to-image needs a plain <img>
              <img src={image} alt="" className="size-full object-cover" />
            ) : (
              icon
            )}
          </div>
        </div>
        {binding && <KeyBadge binding={binding} accent={accent} />}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h4
            className="font-black tracking-wide wrap-break-word uppercase"
            style={highlight ? { color: accent } : undefined}
          >
            {name || <span className="text-muted">{fallbackName}</span>}
          </h4>
          {stance && (
            <span
              className="rounded-sm border px-1.5 text-[10px] font-bold tracking-wider uppercase"
              style={{ borderColor: accent, color: accent }}
            >
              <span className="sr-only">Stance: </span>
              {stance}
            </span>
          )}
          {tag && (
            <span
              className="text-[10px] font-bold tracking-wider uppercase"
              style={{ color: accent }}
            >
              {tag}
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm wrap-break-word whitespace-pre-line text-fg/75">
            {description}
          </p>
        )}
        <StatList stats={stats} />
      </div>
    </div>
  );
}
