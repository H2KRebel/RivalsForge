export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-4 px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Forge your own hero
      </h1>
      <p className="max-w-xl text-lg text-muted">
        Pick a role, name your abilities and get a hero card you can share.
        Simple mode takes about two minutes. Complex mode goes as deep as you
        like.
      </p>
      <p className="text-sm font-medium text-brand">Builder coming soon.</p>
    </main>
  );
}
