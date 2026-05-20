export function PageShell({
  eyebrow,
  headline,
  subhead,
  opening,
  children,
}: {
  eyebrow: string;
  headline: string;
  subhead: string;
  opening: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <div className="label-eyebrow text-mute">{eyebrow}</div>
      <h1 className="mt-4 text-4xl leading-tight md:text-6xl">{headline}</h1>
      <p className="mt-6 max-w-3xl text-lg text-mute md:text-xl">{subhead}</p>
      <p className="mt-8 max-w-3xl text-base leading-relaxed">{opening}</p>
      <hr className="my-12 border-ink/20" />
      {children}
    </article>
  );
}
