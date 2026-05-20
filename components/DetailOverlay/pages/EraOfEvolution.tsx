import { PageShell } from "@/components/shared/PageShell";
import { PullQuote } from "@/components/shared/PullQuote";
import { PlaceholderBox } from "@/components/shared/PlaceholderBox";

const SHIFTS = [
  "Remote tooling and collaboration systems adopted across the studio",
  "Distributed hiring beyond Cape Town",
  "New working rhythms: async-first, time-zone aware",
  "First international clients, first signals of European growth",
];

export default function EraOfEvolution() {
  return (
    <PageShell
      eyebrow="Page 03 · An Era of Evolution"
      headline="Then the world changed, and so did we."
      subhead="The shift to remote forced us to rethink how a studio works. What we built in that period became the backbone of everything that came next."
      opening="2020 closed studios all over the world, including ours. For a moment, the question was whether a creative practice built on collaboration and shared space could survive being scattered. Within months, we had our answer. It could, if you were willing to rebuild how the work happened."
    >
      <div className="grid gap-12 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <p>We moved fully remote. We rebuilt our processes, our rhythms, and our ways of collaborating across time zones. We learned to brief, review, ship, and refine without ever being in the same room. We hired people we had never met in person and trusted them to do the work. The team grew. The clients grew. The geography of the studio quietly began to expand beyond Cape Town.</p>
          <p>What we did not see at the time was that we were laying the foundations for the studio we are now. The discipline of distributed working, the operational systems, the rigour around process: these were not survival tactics. They were the early architecture of a model that would let us embed teams inside client businesses anywhere in the world.</p>
          <p>And while the studio was scaling outward, it was also scaling inward. People who joined in junior roles during this period grew into the ones now running it. The studio that came out of these years was not just bigger. It was built by a generation of people who had been trusted early, given room to try, and grown with the business they were helping to build.</p>
        </div>

        <aside className="wire-border bg-paper p-6 h-fit">
          <div className="label-eyebrow text-mute mb-4">Shifts during this period (sidebar)</div>
          <ul className="space-y-3">
            {SHIFTS.map((s) => (
              <li key={s} className="flex gap-3 text-sm">
                <span className="text-accent">›</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">The Person Who Grew With The Studio</div>
        <div className="wire-border bg-paper grid gap-6 p-6 md:grid-cols-[1fr,2fr]">
          <PlaceholderBox label="PORTRAIT · SHELBY ANDREW" ratio="4/5" />
          <div>
            <h3 className="text-3xl">Shelby Andrew</h3>
            <div className="text-sm text-mute">Head of Operations</div>
            <p className="mt-4 text-sm leading-relaxed">Shelby joined as an intern in 2020. Five years later, she runs operations across the studio. Her path is the clearest version of what these years made possible: people given a voice early, trusted with responsibility before they were certain they could carry it, and allowed to fail, learn, and lead. The studio was 16 people when she joined. It is more than 40 now. She has been part of building most of that.</p>
            <blockquote className="mt-6 border-l-2 border-accent pl-4 italic">
              &ldquo;That trust didn&rsquo;t stop at ideas. Being given responsibility early meant learning by doing, often without a clear playbook.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <PullQuote>&ldquo;We thought we were adapting. We were actually rebuilding.&rdquo;</PullQuote>

      <section className="max-w-3xl">
        <div className="label-eyebrow text-mute mb-2">Closing</div>
        <p>The studio that came out of that period was sharper, more resilient, and quietly ready for what was coming.</p>
      </section>
    </PageShell>
  );
}
