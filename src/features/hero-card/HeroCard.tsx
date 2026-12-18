import {
  AbilitiesSection,
  AttacksSection,
  CardFooter,
  HeroArt,
  HeroIdentity,
  PassivesSection,
  TeamUpsSection,
  UltimateSection,
  cardTheme,
  type CardProps,
} from "./cardParts";
import { HEXAGON } from "./MoveRow";

export function HeroCard({ hero, ref }: CardProps) {
  return hero.theme.layout === "tall" ? (
    <TallCard hero={hero} ref={ref} />
  ) : (
    <WideCard hero={hero} ref={ref} />
  );
}

function WideCard({ hero, ref }: CardProps) {
  const { base, accent } = cardTheme(hero);

  return (
    <div
      ref={ref}
      className="relative w-[1000px] overflow-hidden rounded-2xl text-fg"
      style={{
        background: `linear-gradient(160deg, ${base} 0%, #0b0d12 55%)`,
        borderTop: `4px solid ${accent}`,
      }}
    >
      <div className="flex min-h-[560px]">
        <header
          className="flex w-[280px] shrink-0 flex-col gap-4 p-6"
          style={{ background: `linear-gradient(180deg, ${base}, #0b0d12)` }}
        >
          <div className="relative min-h-48 flex-1">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 h-52 w-60 -translate-1/2 opacity-10"
              style={{ clipPath: HEXAGON, backgroundColor: accent }}
            />
            <HeroArt
              hero={hero}
              imageClassName="inset-0 size-full object-bottom"
              initialClassName="inset-x-0 top-1/2 -translate-y-1/2 text-center text-[11rem]"
            />
          </div>
          <HeroIdentity hero={hero} />
        </header>

        <div className="grid flex-1 grid-cols-2 items-start gap-6 p-6">
          <div className="flex flex-col gap-6">
            <AttacksSection hero={hero} />
            <PassivesSection hero={hero} />
            <TeamUpsSection hero={hero} />
          </div>
          <div className="flex flex-col gap-6">
            <AbilitiesSection hero={hero} />
            <UltimateSection hero={hero} />
          </div>
        </div>
      </div>

      <CardFooter hero={hero} />
    </div>
  );
}

function TallCard({ hero, ref }: CardProps) {
  const { base, accent } = cardTheme(hero);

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
        <HeroArt
          hero={hero}
          imageClassName="right-0 bottom-0 h-full max-w-[55%] object-bottom"
          initialClassName="right-6 bottom-0 text-[10rem]"
        />
        <div className="relative max-w-[60%]">
          <HeroIdentity hero={hero} />
        </div>
      </header>

      <div className="flex flex-col gap-6 px-6 pb-6">
        <AttacksSection hero={hero} />
        <AbilitiesSection hero={hero} />
        <UltimateSection hero={hero} />
        <PassivesSection hero={hero} />
        <TeamUpsSection hero={hero} />
      </div>

      <CardFooter hero={hero} />
    </div>
  );
}
