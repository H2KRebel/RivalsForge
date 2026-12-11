import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Rivals<span className="text-brand">Forge</span>
        </Link>
      </div>
    </header>
  );
}
