import { PageShell } from "@/components/shared/PageShell";
import { PullQuote } from "@/components/shared/PullQuote";
import { PlaceholderBox } from "@/components/shared/PlaceholderBox";

const PRACTICES = [
  ["Brand", "strategy, identity, systems, and communications frameworks"],
  ["Product", "UX strategy, research, app, platform, and connected experience design"],
  ["Marketing", "campaigns, content systems, websites, and rollout assets"],
  ["Building and Innovation", "visioning, prototyping, and rapid idea validation"],
  ["Creative Tech", "AI consulting, AI-powered creative, automation, and data services"],
];

const CLIENTS = ["V&A Waterfront", "Santam", "DStv", "Cape Union Mart"];

export default function NewEra() {
  return (
    <PageShell
      eyebrow="Page 04 · A New Era"
      headline="We stopped working like an agency."
      subhead="A new model, a new brand, two headquarters, and a clearer answer to what design should do for a business."
      opening="Traditional agencies are built around projects, campaigns, and fixed scopes. They are brought in to respond to a brief, produce a set of deliverables, and move on. That is not how modern businesses work, and it is no longer how we work either."
    >
      <section className="space-y-6 max-w-3xl">
        <p>We rebuilt the studio around a different model: Teams as a Service. Instead of hiring role by role, briefing separate suppliers, or scoping one-off projects, our clients plug into a team that works alongside their business, stays close to their priorities, and adapts as their needs change. They get the support they need across brand, product, marketing, building and innovation, and creative tech, without the cost, delay, or complexity of building that capability in-house.</p>
        <p>The repositioning came with a new identity, a new headquarters in Dublin alongside Cape Town, and a sharper articulation of what we believe. We are not a service provider. We are a strategic partner. We bring fractional design leadership, embedded teams, world-class talent at globally competitive rates, AI-first processes, and the operational governance to deliver with speed and confidence.</p>
      </section>

      <PullQuote>
        &ldquo;We do not just deliver creative work. We provide the strategic and creative capability to keep your business moving.&rdquo;
      </PullQuote>

      <section>
        <div className="label-eyebrow text-mute mb-4">The Five Practice Areas</div>
        <ol className="wire-border bg-paper divide-y divide-ink/20">
          {PRACTICES.map(([name, desc], i) => (
            <li key={name} className="grid grid-cols-[60px,1fr,2fr] items-baseline gap-6 p-5">
              <span className="label-eyebrow text-mute">0{i + 1}</span>
              <span className="text-xl">{name}</span>
              <span className="text-sm text-mute">{desc}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">What Changed</div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="wire-border bg-paper p-6">
            <div className="label-eyebrow text-mute mb-2">Before</div>
            <p>Project-based agency, single location, fixed scopes.</p>
          </div>
          <div className="wire-border bg-paper p-6 border-accent">
            <div className="label-eyebrow text-accent mb-2">After</div>
            <p>Embedded design teams, dual headquarters in Dublin and Cape Town, flexible capability that moves with the business.</p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">The Clients This Era Brought In</div>
        <p className="max-w-3xl text-sm leading-relaxed mb-6">
          The new model brought in the kind of clients the old model could not have held. Long-running relationships with the V&amp;A Waterfront, Santam, DStv, and Cape Union Mart, across retail, financial services, media, and lifestyle. Four of the biggest brands in the country, working with us not on a single brief but across multiple projects, over years.
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {CLIENTS.map((c) => (
            <PlaceholderBox key={c} label={`LOGO · ${c.toUpperCase()}`} ratio="3/2" />
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <div className="label-eyebrow text-mute mb-2">Closing</div>
        <p>We call it your unfair creative advantage. It is the reason our clients stopped looking for an agency and started working with us instead.</p>
      </section>
    </PageShell>
  );
}
