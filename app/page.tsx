import EditionDemo from "./_components/EditionDemo";
import { PHOTO_CREDITS } from "./_data/photoCredits";

const NAV = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Your edition", href: "#your-edition" },
  { label: "Print & screen", href: "#print-and-screen" },
  { label: "Standards", href: "#standards" },
  { label: "Questions", href: "#questions" },
];

function SectionHeader({ id, title }: { id?: string; title: string }) {
  return (
    <div id={id} className="pt-12 scroll-mt-12">
      <div className="double-rule" />
      <p className="py-4 text-center font-ui text-xs font-bold uppercase tracking-[0.1em] text-ink">
        {title}
      </p>
      <div className="border-t border-rule" />
      <div className="h-6" />
    </div>
  );
}

function Kicker({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <p
      className={`mb-1 font-ui text-xs font-semibold uppercase tracking-[0.08em] ${
        accent ? "text-accent" : "text-ink-secondary"
      }`}
    >
      {children}
    </p>
  );
}

function FactBox({ title, facts }: { title: string; facts: string[] }) {
  return (
    <aside className="border border-rule p-6">
      <h3 className="font-ui text-xs font-bold uppercase tracking-[0.1em] text-ink">{title}</h3>
      <div className="mt-4 flex flex-col gap-3 font-body text-[0.9375rem] leading-[1.6]">
        {facts.map((f) => (
          <p key={f}>— {f}</p>
        ))}
      </div>
    </aside>
  );
}

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <header className="sticky top-0 z-10 border-b border-rule bg-paper">
        <nav className="mx-auto flex h-14 max-w-[1312px] items-center justify-between px-4 sm:px-8 lg:h-12 lg:px-12 xl:px-16">
          <a href="#top" className="font-display text-xl font-bold text-ink-heading">
            Deylore
          </a>
          <ul className="hidden items-stretch gap-8 lg:flex">
            {NAV.map((n) => (
              <li key={n.href} className="flex items-center">
                <a
                  href={n.href}
                  className="font-ui text-sm font-medium text-ink-secondary hover:text-ink"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#waitlist" className="ui-link font-ui text-sm font-medium">
            Join the waitlist
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto w-full max-w-[1312px] px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Intro strip + live builder fill the first screen */}
        <h1 className="sr-only">A newspaper written for one reader: you</h1>
        <div className="h-4" />
        <EditionDemo />

        {/* How it works */}
        <SectionHeader id="how-it-works" title="How it works" />
        <section className="grid gap-x-6 gap-y-8 md:grid-cols-3">
          {[
            {
              k: "One",
              h: "Set it up once",
              b: "Choose your sections, the companies, games and teams you follow, a tone of voice and a look. It takes a few minutes and you can change any of it later.",
            },
            {
              k: "Two",
              h: "We research and write",
              b: "Each night the edition is assembled from your settings: current stories are found, ranked by relevance and recency, and written up as original summaries from several sources.",
            },
            {
              k: "Three",
              h: "Read it your way",
              b: "A notification tells you it is ready. Open it on screen, browse back through earlier editions — or have the same pages printed and delivered.",
            },
          ].map((s, i) => (
            <article key={s.k} className={i > 0 ? "md:border-l md:border-rule md:pl-6" : ""}>
              <Kicker>Step {s.k}</Kicker>
              <h3 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
                {s.h}
              </h3>
              <p className="mt-4 font-body text-[0.9375rem] leading-[1.6]">{s.b}</p>
            </article>
          ))}
        </section>

        {/* Your edition */}
        <SectionHeader id="your-edition" title="Your edition" />
        <section className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <article>
            <Kicker>Content</Kicker>
            <h3 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
              Your sections, your subjects
            </h3>
            <p className="mt-4 font-body text-[0.9375rem] leading-[1.6]">
              Headlines and current affairs, technology and AI, business, gaming,
              science, sport, local news, entertainment, lifestyle — plus puzzles,
              crosswords and comics. Name the specifics: NVIDIA, Minecraft, a team,
              an industry. Important stories beyond your list still make the page.
            </p>
          </article>
          <article className="lg:border-l lg:border-rule lg:pl-6">
            <Kicker>Tone</Kicker>
            <h3 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
              Told the way you like
            </h3>
            <p className="mt-4 font-body text-[0.9375rem] leading-[1.6]">
              Neutral, pragmatic, conversational, critical, optimistic, pessimistic,
              analytical, or simply fun. Tone shapes the writing and presentation.
              It never changes the facts.
            </p>
          </article>
          <article className="sm:border-l sm:border-rule sm:pl-6">
            <Kicker>Look</Kicker>
            <h3 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
              Eight visual themes
            </h3>
            <p className="mt-4 font-body text-[0.9375rem] leading-[1.6]">
              Traditional broadsheet, vintage, pastel and minimalist, retro 1950s,
              futuristic, fantasy gazette, superhero tabloid or modern editorial
              magazine. Each is original — never a copy of an existing publisher.
            </p>
          </article>
          <article className="lg:border-l lg:border-rule lg:pl-6">
            <Kicker>Paper</Kicker>
            <h3 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.01em]">
              Name it. Shape it.
            </h3>
            <p className="mt-4 font-body text-[0.9375rem] leading-[1.6]">
              Give your paper its own title and masthead. Pick the stock and finish,
              the dimensions, the number of pages and how often it is delivered.
            </p>
          </article>
        </section>

        {/* Pull quote */}
        <blockquote className="my-8 max-w-[44rem] border-l-2 border-ink pl-6">
          <p className="font-display text-[1.75rem] italic leading-[1.3] tracking-[-0.01em]">
            Tone changes how a story is told. It never changes what is true.
          </p>
          <footer className="mt-3 font-ui text-xs text-ink-secondary">
            — Deylore editorial standard
          </footer>
        </blockquote>

        {/* Print & screen */}
        <SectionHeader id="print-and-screen" title="Print and screen" />
        <section className="grid gap-x-6 gap-y-8 lg:grid-cols-4">
          <article className="lg:col-span-2">
            <Kicker>The physical edition</Kicker>
            <h3 className="font-display text-[2rem] font-bold leading-[1.15] tracking-[-0.01em]">
              Paper you can fold, hold and leave on the table
            </h3>
            <p className="mt-2 mb-4 font-body text-[1.2rem] italic leading-[1.4]">
              The printed edition is the product. The screen is the convenient copy.
            </p>
            <div className="prose-paper font-body">
              <p>
                Real columns, real headlines, proper hierarchy — set with the weight
                and feel of a newspaper, because it is one. Choose the paper and the
                size; we handle printing and delivery to your doorstep.
              </p>
              <p>
                The digital edition keeps the same pages and the same order. Browse
                earlier editions, follow an article to its sources, move between
                sections, and play the puzzles — without a feed in sight.
              </p>
            </div>
          </article>

          <div className="lg:col-span-2 lg:border-l lg:border-rule lg:pl-6">
            <h3 className="mb-3 font-ui text-xs font-bold uppercase tracking-[0.1em] text-ink">
              Two ways to read
            </h3>
            <div className="overflow-x-auto border border-rule">
              <table className="w-full border-collapse text-left font-body text-[0.9375rem] leading-[1.6]">
                <thead>
                  <tr className="border-b border-rule-heavy bg-wash font-ui text-xs font-semibold uppercase tracking-[0.06em] text-ink-secondary">
                    <th className="px-4 py-3 font-semibold"> </th>
                    <th className="px-4 py-3 font-semibold">Digital</th>
                    <th className="px-4 py-3 font-semibold">Printed</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Delivered", "To your screen, with a notification", "To your doorstep"],
                    ["Archive", "Every earlier edition", "The ones you kept"],
                    ["Sources", "Linked from each article", "Listed at the foot"],
                    ["Puzzles", "Interactive", "Pen and paper"],
                    ["Layout", "Your theme", "Your theme, your paper"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-b border-rule last:border-b-0 hover:bg-highlight">
                      <td className="px-4 py-3 font-ui text-sm font-medium">{r[0]}</td>
                      <td className="px-4 py-3">{r[1]}</td>
                      <td className="px-4 py-3">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Standards */}
        <SectionHeader id="standards" title="Our standards" />
        <section className="grid gap-x-6 gap-y-8 lg:grid-cols-4">
          <article className="lg:col-span-3">
            <h3 className="font-display text-[2rem] font-bold leading-[1.15] tracking-[-0.01em]">
              Written carefully, attributed honestly
            </h3>
            <div className="prose-paper mt-4 grid gap-x-6 font-body sm:grid-cols-2">
              <p>
                A newspaper is only worth reading if you can trust it. Every claim is
                checked, every source is kept, and every article tells you where it
                came from. We prefer licensed, openly licensed and public-domain
                material, and original reporting.
              </p>
              <p className="sm:border-l sm:border-rule sm:pl-6 sm:indent-0">
                What we write is original: summaries drawn from several sources, not
                paragraphs lifted from one. Pages are composed by a fixed layout
                engine to print standards, so the edition looks like a newspaper
                every day — not like whatever a model happened to produce.
              </p>
            </div>
          </article>
          <div className="lg:col-span-1 lg:border-l lg:border-rule lg:pl-6">
            <FactBox
              title="What goes into each edition"
              facts={[
                "Stories ranked by relevance, significance and recency",
                "Variety enforced, repetition removed",
                "Claims fact-checked, sources retained",
                "Print-ready PDF validated before it is sent",
              ]}
            />
          </div>
        </section>

        {/* Questions */}
        <SectionHeader id="questions" title="Questions, briefly" />
        <section className="grid gap-x-6 md:grid-cols-3">
          {[
            {
              h: "Is this an AI news summariser?",
              b: "No. AI does the research and drafting that would make a one-reader newspaper too costly to staff. What you receive is a composed newspaper, in print or on screen.",
            },
            {
              h: "When can I get it?",
              b: "We are early. A small paid pilot comes first, in a city we will announce. Waitlist members hear first and help shape what we build.",
            },
            {
              h: "What will it cost?",
              b: "Pricing is not set. We would rather test it with real readers than guess. Waitlist members will see pilot pricing before anyone is asked to pay.",
            },
          ].map((q, i) => (
            <article
              key={q.h}
              className={`border-t border-rule py-6 md:border-t-0 md:py-0 ${
                i > 0 ? "md:border-l md:pl-6" : ""
              } md:border-rule`}
            >
              <h3 className="font-display text-xl font-semibold leading-[1.25]">{q.h}</h3>
              <p className="mt-3 font-body text-[0.9375rem] leading-[1.6]">{q.b}</p>
            </article>
          ))}
        </section>

        {/* Waitlist */}
        <SectionHeader id="waitlist" title="Subscribe" />
        <section className="mx-auto max-w-[33rem] pb-4 text-left">
          <Kicker>Be on the first mailing list</Kicker>
          <h2 className="font-display text-[2.5rem] font-bold leading-[1.1] tracking-[-0.015em]">
            Your first edition is waiting to be written
          </h2>
          <p className="mt-2 font-body text-[1.2rem] italic leading-[1.4]">
            Join the waitlist and we will write to you when the pilot opens.
          </p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row" action="#">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Email address"
              className="h-11 flex-1 border border-rule bg-paper px-5 font-ui text-sm text-ink placeholder:text-ink-secondary focus:border-rule-heavy focus:outline-none"
            />
            <button type="submit" className="btn-primary">
              Join the waitlist
            </button>
          </form>
          <p className="mt-3 font-ui text-xs text-ink-tertiary">
            One email when the pilot opens. No spam.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-rule bg-wash pt-12 pb-16">
        <div className="mx-auto grid max-w-[1312px] gap-x-6 gap-y-8 px-4 sm:px-8 lg:grid-cols-4 lg:px-12 xl:px-16">
          <div>
            <p className="font-display text-xl font-bold text-ink-heading">Deylore</p>
            <p className="mt-3 font-ui text-sm text-ink-secondary">
              A personalised newspaper, in print and on screen.
            </p>
          </div>
          {[
            { t: "Product", l: ["How it works", "Your edition", "Print and screen"] },
            { t: "Company", l: ["Our standards", "Questions", "Contact"] },
            { t: "Follow", l: ["Twitter", "Instagram"] },
          ].map((g) => (
            <div key={g.t}>
              <h4 className="font-ui text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                {g.t}
              </h4>
              <ul className="mt-4 flex flex-col gap-3 font-ui text-sm">
                {g.l.map((x) => (
                  <li key={x}>
                    <a href="#" className="ui-link">
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-[1312px] border-t border-rule px-4 pt-4 font-ui text-xs text-ink-tertiary sm:px-8 lg:px-12 xl:px-16">
          © 2026 Deylore <span className="mx-1">·</span> Terms <span className="mx-1">·</span> Privacy
        </div>
        <details className="mx-auto mt-4 max-w-[1312px] px-4 font-ui text-xs text-ink-tertiary sm:px-8 lg:px-12 xl:px-16">
          <summary className="cursor-pointer hover:text-ink-secondary">Photo credits</summary>
          <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              Comics: Pepper&amp;Carrot, episodes 2, 3, 4, 5 and 7 —{" "}
              <a href="https://www.peppercarrot.com" className="ui-link" target="_blank" rel="noopener noreferrer">
                David Revoy / peppercarrot.com
              </a>
              , CC BY 4.0
            </li>
            {PHOTO_CREDITS.map((c) => (
              <li key={c.file}>
                <a href={c.page} className="ui-link" target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>{" "}
                — {c.artist}, {c.license}
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </>
  );
}
