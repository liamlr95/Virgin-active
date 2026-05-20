import { PageShell } from "@/components/shared/PageShell";
import { PullQuote } from "@/components/shared/PullQuote";
import { PlaceholderBox } from "@/components/shared/PlaceholderBox";
import { StatsGrid } from "@/components/shared/StatsGrid";

const STATS = [
  { value: "48", label: "talented individuals" },
  { value: "10", label: "years in operation" },
  { value: "L4", label: "BBBEE Level" },
  { value: "3+ yrs", label: "average client retainer length" },
  { value: "85%", label: "of clients working on multiple projects" },
  { value: "100+", label: "local and international awards" },
  { value: "R250M+", label: "in funds secured by ventures we have assisted" },
];

export default function PresentDay() {
  return (
    <PageShell
      eyebrow="Page 05 · Present Day"
      headline="This is how we work now."
      subhead="AI-first design processes, embedded teams, and a point of view about what should and should not be left to a machine."
      opening="AI has moved from experiment to operation inside the studio. It runs through how we research, how we ideate, how we produce, and how we operate. It is part of how we deliver on our promise to give clients world-class capability at a globally competitive rate, faster than they could build it themselves."
    >
      <section className="space-y-6 max-w-3xl">
        <p>The advantage is not the tools. The advantage is what happens when you combine intelligent tooling with strong creative judgement. AI accelerates the parts of the work that benefit from acceleration. It does not replace the parts that depend on taste, strategy, or human partnership. Knowing the difference is the work.</p>
        <p>Across our practice areas, AI shows up differently. In Brand, it shortens the distance between strategy and identity. In Product, it sharpens research and prototyping. In Marketing, it scales creative without flattening it. In Building and Innovation, it lets us prototype and validate ideas in days rather than weeks. And in Creative Tech, our dedicated practice, we help clients build AI-powered creative, AI-driven experiences, and the workflows to make them work.</p>
      </section>

      <section className="mt-16 wire-border bg-paper p-8">
        <div className="label-eyebrow text-mute mb-4">The MakeReign View on AI · Short Manifesto</div>
        <p className="text-lg leading-relaxed max-w-3xl">
          We do not think AI is the point. The point is the work, and what the work does for the business behind it. AI is a tool that, used well, lets a strong team do better work faster. Used badly, it produces the same generic output everyone else is producing. We use it where it adds real value: in research, in production, in operations, in experimentation. We do not use it to replace creative judgement, strategic thinking, or the relationships we have with the people we work for. The studio is human-led and tech-enabled. That order matters. It is the difference between AI as advantage and AI as noise.
        </p>
      </section>

      <PullQuote>&ldquo;Human-led. Tech-enabled. Built to deliver results.&rdquo;</PullQuote>

      <section>
        <div className="label-eyebrow text-mute mb-4">The Person Leading This Chapter</div>
        <div className="wire-border bg-paper grid gap-6 p-6 md:grid-cols-[1fr,2fr]">
          <PlaceholderBox label="PORTRAIT · GRANT CAMPBELL" ratio="4/5" />
          <div>
            <h3 className="text-3xl">Grant Campbell</h3>
            <div className="text-sm text-mute">Creative Technology Director, based in Amsterdam</div>
            <p className="mt-4 text-sm leading-relaxed">Grant joined the studio in 2025 to lead the craft-focused implementation of AI across our work. Nearly two decades in design, advertising, and film. Founder of Okalpha, the high-fidelity motion studio that now sits alongside MakeReign. Clients including Coca-Cola, Adidas, Toyota, and Luno. He brings the creative judgement and technical depth to make sure AI sharpens the work rather than flattens it. His appointment also extends our European presence beyond Dublin into Amsterdam.</p>
            <blockquote className="mt-6 border-l-2 border-accent pl-4 italic">
              &ldquo;With such linear access to so much capability, fidelity and human-centric ideation will only become more important from here forward.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">The Studio Today · Snapshot</div>
        <div className="grid gap-8 md:grid-cols-[1fr,2fr]">
          <p className="text-lg leading-relaxed">
            We have been around since 2016. In that time we have accomplished some meaningful things for ourselves and our partners. And we have got big aspirations for more.
          </p>
          <StatsGrid stats={STATS} />
        </div>
        <p className="mt-8 max-w-3xl text-sm text-mute">
          Headquartered in Dublin and Cape Town, with a creative base in Amsterdam, operating globally. Five practice areas: Brand, Product, Marketing, Building and Innovation, Creative Tech. Working with startups, scale-ups, and enterprises that see design as a growth driver.
        </p>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">The Clients We Work With Now</div>
        <p className="max-w-3xl text-sm leading-relaxed mb-6">
          The studio&rsquo;s client base has grown with the model. We now run embedded teams alongside Virgin Active and across multiple brands inside Collinson Group, including Priority Pass. These are not one-off engagements. They are long-running relationships where we sit close to the business, move with its priorities, and deliver across brand, product, and marketing as the work demands.
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <PlaceholderBox label="LOGO · VIRGIN ACTIVE" ratio="3/2" />
          <PlaceholderBox label="LOGO · COLLINSON GROUP" ratio="3/2" />
          <PlaceholderBox label="LOGO · PRIORITY PASS" ratio="3/2" />
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <div className="label-eyebrow text-mute mb-2">Closing</div>
        <p>This is what a modern design studio looks like. Not a replacement for the old model. A correction to it.</p>
      </section>
    </PageShell>
  );
}
