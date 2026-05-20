import { PageShell } from "@/components/shared/PageShell";
import { PullQuote } from "@/components/shared/PullQuote";

const COMMITMENTS = [
  "To build the studio that the next generation of strategic, design-led businesses will want to plug into.",
  "To keep proving that world-class creative capability does not have to come from the usual places.",
  "To use AI to extend what a team can do, not to replace what a team is.",
  "To stay close to the businesses we work for, and useful to them across every chapter of their growth.",
  "To keep the bar where we set it on day one.",
];

const CTAS = [
  { title: "Work with us", body: "For businesses that want a design function without building one." },
  { title: "Join us", body: "For people who want to do their best work inside a studio built for it." },
  { title: "Partner with us", body: "For collaborators, technologists, and clients building what comes next." },
];

export default function OurFuture() {
  return (
    <PageShell
      eyebrow="Page 06 · Our Future"
      headline="The next decade is already in motion."
      subhead="More embedded teams, more strategic partnerships, more proof that better design builds better companies."
      opening="We have got big aspirations for more. Ten years in, the studio is clearer than it has ever been about what it is for. The next decade is not about doing more of the same. It is about taking what we have built and putting it inside more businesses, in more places, with more impact."
    >
      <section className="max-w-3xl">
        <p>We are going to keep embedding teams inside the businesses that take design seriously. We are going to keep pushing what AI-first creative practice can do, while holding the line on craft. We are going to keep building from Dublin and Cape Town, with a model that lets us work anywhere our clients work. And we are going to keep investing in the people who make the studio what it is, because the talent inside MakeReign is the studio.</p>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">Our Commitments For The Next Ten Years</div>
        <ol className="wire-border bg-paper divide-y divide-ink/20">
          {COMMITMENTS.map((c, i) => (
            <li key={i} className="grid grid-cols-[60px,1fr] gap-6 p-5">
              <span className="label-eyebrow text-mute">0{i + 1}</span>
              <span>{c}</span>
            </li>
          ))}
        </ol>
      </section>

      <PullQuote>
        &ldquo;Better design builds better companies. That belief started this studio. It is still what we are here to prove.&rdquo;
      </PullQuote>

      <section>
        <div className="label-eyebrow text-mute mb-4">Call To Action</div>
        <div className="grid gap-4 md:grid-cols-3">
          {CTAS.map((c) => (
            <button
              type="button"
              key={c.title}
              className="wire-border bg-paper p-6 text-left hover:bg-ink hover:text-paper transition-colors group"
            >
              <div className="text-2xl">{c.title}</div>
              <p className="mt-3 text-sm text-mute group-hover:text-paper/70">{c.body}</p>
              <div className="mt-6 label-eyebrow">→ Continue</div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <div className="label-eyebrow text-mute mb-2">Closing</div>
        <p className="text-2xl">Ten years in. The work is only getting more interesting.</p>
      </section>
    </PageShell>
  );
}
