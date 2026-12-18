import { Mouse, MouseLeft, MouseRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Controls } from "@/domain/hero/constants";

export const HEXAGON =
  "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)";

export type Binding = { controls: Controls; value: string };
export type Stat = { label: string; value: string };

type Props = {
  name: string;
  fallbackName: string;
  description: string;
  icon: ReactNode;
  image?: string | null;
  binding?: Binding;
  stance?: string;
  tag?: string;
  stats?: Stat[];
  accent: string;
  highlight?: boolean;
};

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
              // eslint-disable-next-line @next/next/no-img-element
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
        {stats.length > 0 && (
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
        )}
      </div>
    </div>
  );
}

function KeyBadge({ binding, accent }: { binding: Binding; accent: string }) {
  const { controls, value } = binding;
  if (!value) return null;
  const isClick =
    controls === "pc" && /^(left|right|middle) click$/i.test(value.trim());

  return (
    <span
      className="inline-flex max-w-full items-center justify-center rounded-sm px-1.5 py-0.5 text-center text-[10px] leading-tight font-black wrap-break-word uppercase"
      style={{ backgroundColor: accent, color: "#0b0d12" }}
    >
      <span className="sr-only">
        {controls === "pc" ? "Key: " : "Button: "}
        {isClick && value}
      </span>
      {isClick ? <MouseIcon value={value} /> : value}
    </span>
  );
}

function MouseIcon({ value }: { value: string }) {
  const props = {
    "aria-hidden": true,
    className: "size-3.5",
    strokeWidth: 2.5,
  } as const;
  const button = value.trim().toLowerCase();
  if (button.startsWith("left")) return <MouseLeft {...props} />;
  if (button.startsWith("right")) return <MouseRight {...props} />;
  return <Mouse {...props} />;
}
