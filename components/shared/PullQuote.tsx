export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-12 border-l-4 border-accent pl-6">
      <div className="label-eyebrow text-mute mb-2">Pull quote</div>
      <p className="font-mono text-2xl leading-snug md:text-4xl">{children}</p>
    </blockquote>
  );
}
