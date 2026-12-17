import {
  Crosshair,
  Gamepad2,
  Gauge,
  Heart,
  Keyboard,
  Sparkles,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";
import type { ReactNode, Ref } from "react";
import { CONTROL_LABELS, PALETTES } from "@/domain/hero/constants";
import type { Ability, Hero } from "@/domain/hero/schema";
import { abilityStats, attackStats, teamUpStats } from "./cardStats";
import type { Binding } from "./Chips";
import { MoveRow } from "./MoveRow";

type Props = {
  hero: Hero;
  /** The card's root element, used for PNG export. */
  ref?: Ref<HTMLDivElement>;
};

// The hero laid out as an ability sheet. Fixed width, so every export is the
// same size. Complex-only details appear only in Complex mode.
export function HeroCard({ hero, ref }: Props) {
  const complex = hero.mode === "complex";
  const base = PALETTES[hero.theme.palette].base;
  const accent = hero.theme.accent;
  const { primaryAttack, secondaryAttack } = hero;
  const teamUps = hero.teamUps.filter((teamUp) => teamUp.partner !== null);
  const passives = [
    ...(hero.passive.name ? [hero.passive] : []),
    ...(hero.secondPassive.enabled ? [hero.secondPassive] : []),
  ];
  const showPrimary = primaryAttack.name !== "";
  const showSecondary = secondaryAttack.enabled;
  // Each move shows only the binding for the hero's chosen controls.
  const bind = (keys: Ability["keys"]): Binding => ({
    controls: hero.controls,
    value: keys[hero.controls],
  });

  return (
    <div
      ref={ref}
      className="relative w-[600px] overflow-hidden rounded-2xl text-fg"
      style={{
        background: `linear-gradient(160deg, ${base} 0%, #0b0d12 75%)`,
        borderTop: `4px solid ${accent}`,
      }}
    >
      <header className="relative flex min-h-56 items-end p-6">
        {hero.artwork ? (
          // eslint-disable-next-line @next/next/no-img-element -- a local data URL; html-to-image needs a plain <img>
          <img
            src={hero.artwork}
            alt=""
            className="absolute right-0 bottom-0 h-full max-w-[55%] object-contain object-bottom"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute right-6 bottom-0 text-[10rem] leading-none font-black opacity-10"
            style={{ color: accent }}
          >
            {hero.name.trim().charAt(0).toUpperCase()}
          </span>
        )}

        <div className="relative flex max-w-[60%] flex-col items-start gap-2">
          <span
            className="rounded px-2 py-0.5 text-xs font-bold tracking-widest uppercase"
            style={{ backgroundColor: accent, color: base }}
          >
            {hero.role}
          </span>
          <h2 className="text-4xl leading-none font-black tracking-tight wrap-break-word uppercase">
            {hero.name || <span className="text-muted">Unnamed hero</span>}
          </h2>
          {hero.alias && <p className="text-muted">{hero.alias}</p>}
          {complex && <HeroStats hero={hero} accent={accent} />}
        </div>
      </header>

      <div className="flex flex-col gap-6 px-6 pb-6">
        {(showPrimary || showSecondary) && (
          <CardSection title="Attacks" accent={accent}>
            {showPrimary && (
              <MoveRow
                name={primaryAttack.name}
                fallbackName="Unnamed attack"
                description={primaryAttack.description}
                icon={<Crosshair aria-hidden="true" className="size-6" />}
                binding={bind(primaryAttack.keys)}
                tag={complex ? primaryAttack.type : undefined}
                stats={complex ? attackStats(primaryAttack) : []}
                accent={accent}
              />
            )}
            {showSecondary && (
              <MoveRow
                name={secondaryAttack.name}
                fallbackName="Unnamed attack"
                description={secondaryAttack.description}
                icon={<Target aria-hidden="true" className="size-6" />}
                binding={bind(secondaryAttack.keys)}
                tag={complex ? secondaryAttack.type : undefined}
                stats={complex ? attackStats(secondaryAttack) : []}
                accent={accent}
              />
            )}
          </CardSection>
        )}

        <CardSection title="Abilities" accent={accent}>
          {hero.abilities.map((ability, index) => (
            <MoveRow
              key={index}
              name={ability.name}
              fallbackName="Unnamed ability"
              description={ability.description}
              icon={index + 1}
              image={complex ? ability.image : null}
              binding={bind(ability.keys)}
              stance={ability.stance}
              tag={complex ? ability.type : undefined}
              stats={complex ? abilityStats(ability) : []}
              accent={accent}
            />
          ))}
        </CardSection>

        <CardSection title="Ultimate" accent={accent}>
          <MoveRow
            name={hero.ultimate.name}
            fallbackName="Unnamed ultimate"
            description={hero.ultimate.description}
            icon={<Zap aria-hidden="true" className="size-6" />}
            image={complex ? hero.ultimate.image : null}
            binding={bind(hero.ultimate.keys)}
            stance={hero.ultimate.stance}
            tag={complex ? hero.ultimate.type : undefined}
            stats={complex ? abilityStats(hero.ultimate) : []}
            accent={accent}
            highlight
          />
        </CardSection>

        {passives.length > 0 && (
          <CardSection
            title={passives.length > 1 ? "Passives" : "Passive"}
            accent={accent}
          >
            {passives.map((passive, index) => (
              <MoveRow
                key={index}
                name={passive.name}
                fallbackName="Unnamed passive"
                description={passive.description}
                icon={<Sparkles aria-hidden="true" className="size-6" />}
                accent={accent}
              />
            ))}
          </CardSection>
        )}

        {teamUps.length > 0 && (
          <CardSection
            title={teamUps.length > 1 ? "Team-Ups" : "Team-Up"}
            accent={accent}
          >
            {teamUps.map((teamUp, index) => (
              <MoveRow
                key={index}
                name={teamUp.name}
                fallbackName="Unnamed Team-Up"
                description={teamUp.description}
                icon={<Users aria-hidden="true" className="size-6" />}
                binding={bind(teamUp.keys)}
                tag={`With ${teamUp.partner}`}
                stats={complex ? teamUpStats(teamUp) : []}
                accent={accent}
              />
            ))}
          </CardSection>
        )}
      </div>

      <footer className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-3 text-[10px] text-muted">
        <span>Unofficial fan concept made with RivalsForge</span>
        <span className="inline-flex items-center gap-1">
          {hero.controls === "pc" ? (
            <Keyboard aria-hidden="true" className="size-3" />
          ) : (
            <Gamepad2 aria-hidden="true" className="size-3" />
          )}
          {CONTROL_LABELS[hero.controls]}
        </span>
      </footer>
    </div>
  );
}

function CardSection({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="flex items-center gap-2 border-b border-white/15 pb-2 text-lg font-black tracking-wide uppercase">
        <span
          aria-hidden="true"
          className="h-4 w-1 rounded-full"
          style={{ backgroundColor: accent }}
        />
        {title}
      </h3>
      {children}
    </section>
  );
}

function HeroStats({ hero, accent }: { hero: Hero; accent: string }) {
  const { health, speed, difficulty } = hero.stats;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <span className="inline-flex items-center gap-1">
        <Heart
          aria-hidden="true"
          className="size-4"
          style={{ color: accent }}
        />
        {health} HP
      </span>
      <span className="inline-flex items-center gap-1">
        <Gauge
          aria-hidden="true"
          className="size-4"
          style={{ color: accent }}
        />
        {speed} m/s
      </span>
      <span
        className="inline-flex items-center gap-0.5"
        aria-label={`Difficulty ${difficulty} of 5`}
      >
        {[1, 2, 3, 4, 5].map((level) => (
          <Star
            key={level}
            aria-hidden="true"
            className="size-3.5"
            style={{
              color: accent,
              fill: level <= difficulty ? accent : "transparent",
            }}
          />
        ))}
      </span>
    </div>
  );
}
