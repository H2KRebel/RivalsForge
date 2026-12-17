import { HeroBuilder } from "@/features/builder/HeroBuilder";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Forge your own hero
      </h1>
      <p className="mt-2 max-w-xl text-muted">
        Pick a role, name your abilities and get a hero card you can share.
      </p>
      <div className="mt-8 max-w-2xl">
        <HeroBuilder />
      </div>
    </main>
  );
}
