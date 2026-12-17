import { Suspense } from "react";
import { HeroBuilder } from "@/features/builder/HeroBuilder";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Forge your own hero
      </h1>
      <p className="mt-2 max-w-xl text-muted">
        Pick a role, name your abilities and get a hero card you can share.
      </p>
      <div className="mt-8">
        {/* The ability list gets random React keys (useFieldArray), which
            Next.js can't bake into the prerendered page. Suspense lets the
            builder render per request while the rest of the page stays
            prerendered. */}
        <Suspense fallback={<BuilderLoading />}>
          <HeroBuilder />
        </Suspense>
      </div>
    </main>
  );
}

function BuilderLoading() {
  return (
    <div
      aria-busy="true"
      className="flex min-h-[60vh] items-center justify-center rounded-xl border border-line bg-panel text-muted"
    >
      Loading the builder…
    </div>
  );
}
