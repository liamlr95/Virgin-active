import { PageShell } from "@/components/shared/PageShell";
import { FounderCard } from "@/components/shared/FounderCard";
import { PullQuote } from "@/components/shared/PullQuote";
import { PlaceholderBox } from "@/components/shared/PlaceholderBox";

export default function OriginStory() {
  return (
    <PageShell
      eyebrow="Page 01 · Our Origin Story"
      headline="It started with three brothers and a belief."
      subhead="Cape Town, 2016. A studio built on the conviction that better design builds better companies."
      opening="Before MakeReign was a studio, it was a conversation between three brothers who believed design should do more than look good. It should solve problems, spark ideas, and move businesses forward. They had seen what design could do when it was treated that way, and they had seen what happened when it was not. So they started something of their own."
    >
      <section>
        <div className="label-eyebrow text-mute mb-6">The Three Founders</div>
        <div className="grid gap-6 md:grid-cols-3">
          <FounderCard
            name="Matt Thompson"
            role="Chief Creative Officer"
            bio="The creative spine of the studio. Long before MakeReign existed, Matt was posting work to Dribbble late at night, making things for the love of making them. Nearly two decades of design leadership, seven of them in London, and a reputation that runs from Bookmark Creative of the Year to a top Loeries ranking and a seat on the Awwwards judging panel. From day one, he has held the line on craft and shaped the work the studio has become known for."
          />
          <FounderCard
            name="Luke Engel"
            role="Chief Growth Officer"
            bio="The partnerships lead. Luke has spent the last decade building the relationships, pitches, and proposals that turned the studio from a small Cape Town outfit into a business with a global client base. If the creative work is what MakeReign makes, the partnerships are how it has kept making it. Luke runs that side of the studio."
          />
          <FounderCard
            name="Justin Engel"
            role="Chief Client Officer"
            bio="The delivery lead. Justin came in from mobile marketing with a project management background and a problem-solver's instinct. He runs the client-side of the studio: making sure the work lands, the teams stay close to client priorities, and projects move with the momentum the model promises. The operational glue underneath everything."
          />
        </div>
      </section>

      <section className="mt-16 space-y-6 max-w-3xl">
        <p>The studio opened its doors in Cape Town with a small team, a clear point of view, and a refusal to do work that did not matter. MakeReign was built by people who cared deeply about clarity, simplicity and impact. The early years were not about scale. They were about proving that craft, strategy, and care could change the shape of a brand, a product, or a business.</p>
        <p>Cape Town gave the studio its grounding: a city with a deep creative bench, a global outlook, and a culture that taught the team to do more with less, and to do it beautifully.</p>
      </section>

      <PullQuote>
        &ldquo;We did not want to start an agency. We wanted to start a studio that did the work properly.&rdquo;
      </PullQuote>

      <section>
        <div className="label-eyebrow text-mute mb-4">Founding Marker</div>
        <div className="wire-border bg-paper p-8 flex flex-col items-center justify-center">
          <div className="text-6xl md:text-8xl">2016</div>
          <div className="mt-2 label-eyebrow">Cape Town, South Africa</div>
          <PlaceholderBox label="VISUAL ANCHOR · FOUNDING MARK" ratio="3/1" className="mt-6 w-full" />
        </div>
      </section>
    </PageShell>
  );
}
