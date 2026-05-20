import { PageShell } from "@/components/shared/PageShell";
import { PullQuote } from "@/components/shared/PullQuote";
import { PlaceholderBox } from "@/components/shared/PlaceholderBox";

export default function CraftExcellence() {
  return (
    <PageShell
      eyebrow="Page 02 · Craft Excellence"
      headline="Born from craft. Raised on ambition."
      subhead="We move with intent and care. Before scale, before systems, before AI, there was the craft."
      opening="The first office was small. A handful of people, a few desks, and a shared agreement that whatever left the room would be worth looking at. We did not set out to be everything. From the beginning, we focused on what we did best: thoughtful, high-performing digital work, made with care for the people on both sides of the screen. That focus shaped not just what we delivered, but how we worked, with intention, empathy, and a respect for the craft itself."
    >
      <section className="space-y-6 max-w-3xl">
        <p>The early years of MakeReign were defined by a single obsession: the work. The studio built its name one project at a time, on details most people would never notice but every client could feel. Type set with intention. Interfaces that moved the way they should. Brands that held together because someone had cared about every edge.</p>
        <p>We were proud to be specialist. It is what let us go deeper, push further, and build better. The clients who came to us came because they had seen the work and wanted that level of care for their own brand, product, or platform. We were not the biggest studio. We did not need to be. We were the studio you brought in when the work mattered. And eventually, Woolworths walked through the door.</p>
      </section>

      <PullQuote>&ldquo;Craft is not a phase. It is the floor.&rdquo;</PullQuote>

      <section>
        <div className="label-eyebrow text-mute mb-4">Early Work Gallery</div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i}>
              <PlaceholderBox label={`GALLERY IMAGE ${i}`} ratio="4/3" />
              <div className="mt-2 label-eyebrow text-mute">Project {i} · 2017–2019 · craft-led</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="label-eyebrow text-mute mb-4">Anchor Client</div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="wire-border bg-paper p-6">
            <PlaceholderBox label="LOGO · WOOLWORTHS" ratio="3/1" className="mb-6" />
            <h3 className="text-3xl">Woolworths</h3>
            <p className="mt-2 text-mute">Our first major client. The work that proved the model.</p>
            <p className="mt-4 text-sm leading-relaxed">Woolworths was our first big client, and the relationship still defines the studio. They came to us because they wanted work made properly, and they stayed because we kept making it that way. A decade later, they remain one of the brands we are proudest to work alongside. The craft we built our name on was built, in large part, on what we did for them.</p>
          </div>
          <div className="wire-border bg-paper p-6">
            <div className="label-eyebrow text-mute mb-4">The Person Behind The Work</div>
            <PlaceholderBox label="PORTRAIT · NATALIE DE CANHA" ratio="4/5" />
            <h3 className="mt-4 text-2xl">Natalie de Canha</h3>
            <div className="text-sm text-mute">Creative Group Head, lead on the Woolworths relationship</div>
            <p className="mt-3 text-sm leading-relaxed">Natalie has led the Woolworths relationship from the inside for years. An award-winning e-commerce designer, she sits at the intersection of design excellence and business strategy: building product teams, raising the bar on craft, and turning complexity into experiences that work for both customers and the business. She is one of the reasons the relationship has lasted, and one of the reasons the work has stayed at the standard it started at.</p>
          </div>
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <div className="label-eyebrow text-mute mb-2">Closing</div>
        <p>That standard still governs everything we make today. The tools have changed. The team has grown. The model has evolved. But the bar has not moved. And the teams who work with us once, usually stick around.</p>
      </section>
    </PageShell>
  );
}
