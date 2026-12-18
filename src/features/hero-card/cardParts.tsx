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
import type { Ability, Attack, Hero, TeamUp } from "@/domain/hero/schema";
import { MoveRow, type Binding, type Stat } from "./MoveRow";

export type CardProps = {
  hero: Hero;
  ref?: Ref<HTMLDivElement>;
};

type PartProps = { hero: Hero };

const stat = (label: string, value: number | string | null, unit = "") =>
  value === null || value === "" ? [] : [{ label, value: `${value}${unit}` }];

const abilityStats = (ability: Ability): Stat[] => [
  ...stat("Damage", ability.damage),
  ...stat("Cooldown", ability.cooldown, "s"),
  ...stat("Cost", ability.cost.trim()),
  ...stat("Range", ability.range, "m"),
  ...stat("Duration", ability.duration, "s"),
];

const attackStats = (attack: Attack): Stat[] => [
  ...stat("Damage", attack.damage),
  ...stat("Range", attack.range, "m"),
  ...stat("Ammo", attack.ammo),
];

const teamUpStats = (teamUp: TeamUp): Stat[] =>
  stat("Cooldown", teamUp.cooldown, "s");

export function cardTheme(hero: Hero) {
  return {
    complex: hero.mode === "complex",
    base: PALETTES[hero.theme.palette].base,
    accent: hero.theme.accent,
  };
}

const bindingFor = (hero: Hero, keys: Ability["keys"]): Binding => ({
  controls: hero.controls,
  value: keys[hero.controls],
});

const iconClass = "size-6";

export function HeroIdentity({ hero }: PartProps) {
  const { base, accent } = cardTheme(hero);

  return (
    <div className="flex flex-col items-start gap-2">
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
      <HeroStats hero={hero} />
    </div>
  );
}

export function HeroArt({
  hero,
  imageClassName,
  initialClassName,
}: PartProps & { imageClassName: string; initialClassName: string }) {
  const { accent } = cardTheme(hero);

  return hero.artwork ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={hero.artwork}
      alt=""
      className={`absolute object-contain ${imageClassName}`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`absolute leading-none font-black opacity-10 ${initialClassName}`}
      style={{ color: accent }}
    >
      {hero.name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function AttacksSection({ hero }: PartProps) {
  const { complex, accent } = cardTheme(hero);
  const { primaryAttack, secondaryAttack } = hero;
  const showPrimary = primaryAttack.name !== "";
  const showSecondary = secondaryAttack.enabled;
  if (!showPrimary && !showSecondary) return null;

  return (
    <CardSection title="Attacks" accent={accent}>
      {showPrimary && (
        <MoveRow
          name={primaryAttack.name}
          fallbackName="Unnamed attack"
          description={primaryAttack.description}
          icon={<Crosshair aria-hidden="true" className={iconClass} />}
          binding={bindingFor(hero, primaryAttack.keys)}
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
          icon={<Target aria-hidden="true" className={iconClass} />}
          binding={bindingFor(hero, secondaryAttack.keys)}
          tag={complex ? secondaryAttack.type : undefined}
          stats={complex ? attackStats(secondaryAttack) : []}
          accent={accent}
        />
      )}
    </CardSection>
  );
}

export function AbilitiesSection({ hero }: PartProps) {
  const { complex, accent } = cardTheme(hero);

  return (
    <CardSection title="Abilities" accent={accent}>
      {hero.abilities.map((ability, index) => (
        <MoveRow
          key={index}
          name={ability.name}
          fallbackName="Unnamed ability"
          description={ability.description}
          icon={index + 1}
          image={complex ? ability.image : null}
          binding={bindingFor(hero, ability.keys)}
          stance={ability.stance}
          tag={complex ? ability.type : undefined}
          stats={complex ? abilityStats(ability) : []}
          accent={accent}
        />
      ))}
    </CardSection>
  );
}

export function UltimateSection({ hero }: PartProps) {
  const { complex, accent } = cardTheme(hero);
  const { ultimate } = hero;

  return (
    <CardSection title="Ultimate" accent={accent}>
      <MoveRow
        name={ultimate.name}
        fallbackName="Unnamed ultimate"
        description={ultimate.description}
        icon={<Zap aria-hidden="true" className={iconClass} />}
        image={complex ? ultimate.image : null}
        binding={bindingFor(hero, ultimate.keys)}
        stance={ultimate.stance}
        tag={complex ? ultimate.type : undefined}
        stats={complex ? abilityStats(ultimate) : []}
        accent={accent}
        highlight
      />
    </CardSection>
  );
}

export function PassivesSection({ hero }: PartProps) {
  const { accent } = cardTheme(hero);
  const passives = [
    ...(hero.passive.name ? [hero.passive] : []),
    ...(hero.secondPassive.enabled ? [hero.secondPassive] : []),
  ];
  if (passives.length === 0) return null;

  return (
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
          icon={<Sparkles aria-hidden="true" className={iconClass} />}
          accent={accent}
        />
      ))}
    </CardSection>
  );
}

export function TeamUpsSection({ hero }: PartProps) {
  const { complex, accent } = cardTheme(hero);
  const teamUps = hero.teamUps.filter((teamUp) => teamUp.partner !== null);
  if (teamUps.length === 0) return null;

  return (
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
          icon={<Users aria-hidden="true" className={iconClass} />}
          binding={bindingFor(hero, teamUp.keys)}
          tag={`With ${teamUp.partner}`}
          stats={complex ? teamUpStats(teamUp) : []}
          accent={accent}
        />
      ))}
    </CardSection>
  );
}

export function CardFooter({ hero }: PartProps) {
  return (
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

function HeroStats({ hero }: PartProps) {
  const { accent } = cardTheme(hero);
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
