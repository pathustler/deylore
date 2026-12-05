# Deylore

**Your newspaper. Nobody else's.**

Deylore is a personalised newspaper platform that generates unique editions for every subscriber — curated by AI, available digitally, and optionally printed and delivered to your doorstep.

This isn't a news aggregator or an AI summariser. It's an actual newspaper — with headlines, columns, editorial voice, comics, puzzles — except every copy is different because every reader is different.

---

## What It Does

Subscribers configure their newspaper once. The system generates fresh editions automatically on their chosen schedule.

Each subscriber controls:

- **Sections & topics** — headlines, tech, business, gaming, sports, science, local news, entertainment, lifestyle, and more
- **Specific interests** — follow companies (NVIDIA, OpenAI), people, games, industries, or any entity
- **Editorial tone** — neutral, conversational, analytical, critical, optimistic, fun, or others
- **Visual theme** — traditional broadsheet, vintage, minimalist, cyberpunk, retro 1950s, fantasy gazette, and more
- **Physical format** — paper type, dimensions, page count, delivery frequency
- **Publication identity** — name your own newspaper

Two subscribers will receive completely different newspapers.

## How It Works

```
Subscriber config → Research & curation → Content generation → Layout composition → PDF export → Print & deliver
```

1. Pull the subscriber's saved preferences
2. Research current stories from licensed and reliable sources
3. Rank and curate by relevance, significance, and recency
4. Generate original editorial content in the subscriber's chosen tone
5. Fact-check, attribute sources, and verify claims
6. Compose the edition using deterministic layout templates
7. Export a print-ready PDF
8. Validate against printing specs
9. Batch and send to print fulfilment

Content generation is AI-powered. Layout composition is deterministic — no LLM-generated HTML or arbitrary PDF output.

## The Product

### Digital Edition
- Read your newspaper in a dedicated web app
- Browse previous editions
- Navigate sections, interact with puzzles
- Access article sources and attribution
- Mobile-friendly reading experience
- Retains the feel of a newspaper, not a feed

### Physical Edition
- Printed and delivered to your doorstep
- Real newspaper typography, columns, and editorial hierarchy
- Customisable paper stock, dimensions, and page count
- Weekday delivery (~20 editions/month, 6-page default)

## Content Types

Beyond news — editions can include:

- Current affairs and headlines
- Technology, AI, and specific company coverage
- Business and financial news
- Gaming updates and release tracking
- Science and research
- Sports
- Local news
- Entertainment and lifestyle
- Sudoku, crosswords, and puzzles
- Original recurring comic strips
- Any subscriber-defined topic

## Tech Stack

> Stack decisions are in progress. Architecture priorities:

- Scalable multi-tenant backend
- Persistent subscriber configuration (separated from edition generation)
- Agentic research and content curation pipeline
- Structured content schemas
- Deterministic PDF composition engine
- Print preflight validation
- Batch production for thousands of unique PDFs
- Integration with printing and fulfilment partners
- Cost optimisation and monitoring

## Design System

The digital experience follows a newspaper-first design language:

- **Typography**: Playfair Display (headlines), Source Serif 4 (body), Inter (UI)
- **Color**: Monochromatic ink-on-paper palette — no gradients, no shadows, no rounded corners
- **Layout**: Multi-column responsive grid (1→2→4→6 columns)
- **Details**: Drop caps, pull quotes, column rules, em-dash lists, justified body text with hyphenation, paragraph indentation over vertical spacing

Full specification in the [UI Design Rulebook](docs/ui-design-rulebook.md).

## Project Status

**Early-stage exploration.** Currently validating:

1. **Demand** — Will people pay for a personalised newspaper on a recurring basis?
2. **Economics** — Can unique editions be generated, printed, and delivered at a viable price?
3. **Operations** — Can generation, printing, and delivery be automated and scaled?

### Immediate priorities
- Customer interviews and market research
- Competitor analysis
- Digital and physical prototype production
- Printing and delivery cost quotations (variable-data printing, digital production printing)
- Small paid pilot

### Markets under consideration
- **Bangalore, India** — lower operational costs, existing newspaper delivery culture
- **Sydney, Australia** — local market access for testing

Neither market has been selected yet.

## Philosophy

- The physical newspaper is the product. AI is what makes it possible.
- Personalisation means every copy is genuinely different — not just filtered categories.
- Tone changes how it reads, never the accuracy of the information.
- Copyright matters. No republishing of scraped articles. Original summaries, licensed content, and proper attribution.
- Validate demand before building infrastructure.
- A newspaper should feel like a newspaper, not a website pretending to be one.

## License

Proprietary. All rights reserved.

## Contact

Pat - schwarzopat@gmail.com