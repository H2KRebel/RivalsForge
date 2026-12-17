import { useId, type ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function FormSection({ title, children }: Props) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4 rounded-xl border border-line bg-panel p-5"
    >
      <h2 id={headingId} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
