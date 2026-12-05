# Deylore — Full Project Context

---

## Overview

Deylore is a personalised newspaper platform. Every subscriber gets a newspaper tailored to their interests, preferences, and reading habits. An AI-powered system researches, curates, writes, and lays out the content for each individual edition. The finished newspaper is available digitally through a web app and optionally printed and physically delivered.

The physical newspaper is the actual product. AI is the technology that makes individualised publishing economically and operationally possible. This is not a news aggregator or AI summariser.

---

## Origin

The concept came from the observation that, despite the volume of information online, people still have to actively search across multiple platforms to follow the things they care about. Traditional newspapers offer a convenient, curated reading experience, but content is designed for a general audience.

Deylore combines the convenience of traditional newspapers with the personalisation that modern AI makes possible. A subscriber wakes up and their personalised newspaper is ready — digitally, with the option of a physical copy delivered to their doorstep.

---

## Core Product

Subscribers configure their newspaper once and receive new editions automatically.

### Customisation Options

#### 1. Content and Sections
- General headlines and current affairs
- Technology and AI
- Business and finance
- Gaming
- Science and research
- Sports
- Local news
- Entertainment
- Lifestyle
- Puzzles, sudoku, and crosswords
- Comics and recurring comic stories
- Any other topics

Users can add specific interests and entities within a category:
- Technology → NVIDIA, OpenAI, Microsoft
- Gaming → Minecraft, GTA, specific upcoming releases
- Business → particular companies or industries

The system identifies relevant developments while still including important broader stories.

#### 2. Editorial Tone
- Neutral
- Pragmatic
- Conversational
- Critical
- Optimistic
- Pessimistic
- Fun and entertaining
- Analytical

Tone influences presentation and writing style, never the accuracy of information.

#### 3. Visual Themes
- Traditional broadsheet
- Vintage newspaper
- Pastel and minimalist
- Retro 1950s
- Futuristic / cyberpunk
- Fantasy-inspired gazette
- Superhero-inspired tabloid
- Modern editorial magazine

Themes control typography, colours, spacing, illustrations, column layouts, decorative elements, and overall visual identity. Existing publishers' logos, mastheads, distinctive trade dress, or copyrighted fictional branding are not to be copied.

#### 4. Physical Customisation
- Paper type and finish
- Newspaper dimensions
- Number of pages
- Delivery frequency
- Publication name and masthead

Initial concept: weekday delivery (~20 editions/month), six-page default edition. Additional pages as paid upgrades.

---

## Product Surfaces

### Digital Edition
- Dedicated web application, mobile-friendly
- Browse previous editions
- Access articles and their sources
- Navigate between sections
- Interact with puzzles and suitable content
- Notifications when a new edition is ready
- Retains the feeling of reading a newspaper, not a generic feed

### Physical Edition
- Printed and delivered to the subscriber's doorstep
- Proper editorial hierarchy, columns, typography, illustrations, headlines
- Real newspaper feel — paper characteristics, folding, weight
- Customisable paper stock, dimensions, and page count

### Four Frontend Surfaces
1. **Marketing site** — public-facing, explains the product, drives signups
2. **Onboarding/configuration wizard** — where subscribers set up their newspaper
3. **Digital reading experience** — the newspaper itself
4. **Account dashboard** — manage subscription, preferences, billing, edition archive

---

## Content Generation and Editorial Pipeline

1. Retrieve the subscriber's saved configuration
2. Research relevant and current stories from reliable sources
3. Identify important developments; rank by relevance, significance, recency
4. Curate content to avoid repetition and maintain variety
5. Generate original summaries and editorial content
6. Adapt writing to the subscriber's selected tone
7. Fact-check claims, preserve attribution, retain source references
8. Generate structured content for the newspaper layout
9. Compose the edition using deterministic templates and layout rules
10. Export a print-ready PDF
11. Validate the PDF against printing requirements
12. Send the edition to the printing and fulfilment partner

**Key constraints:**
- Do not rely on an LLM to generate arbitrary HTML or PDFs directly — use structured content and a deterministic composition engine
- Copyright is important — prefer licensed material, openly licensed sources, public-domain content, original reporting, and original summaries based on multiple sources
- Preserve appropriate attribution

---

## Technical Direction

### Stack
Backend stack is not yet decided. Architecture priorities:

- Scalable backend architecture
- Multi-tenant subscriber configuration
- Agentic research and content curation
- Reliable scheduled generation
- Structured content schemas
- PDF generation and print preflight
- Batch production of personalised editions
- Integration with printing and fulfilment providers
- Cost optimisation
- Monitoring and quality assurance

Subscriber configuration is kept separate from daily edition generation. Preferences are stored persistently; each edition is generated from the saved configuration.

The system must support generating hundreds or thousands of different PDFs and batching them into a single production workflow.

### Design System

The digital experience follows a newspaper-first design language. Full specification documented in the UI Design Rulebook (see below).

**Core fonts:**
- Playfair Display — headlines, masthead, pull quotes (display/editorial)
- Source Serif 4 — body copy, article text (reading)
- Inter — navigation, buttons, forms, metadata (UI/functional)

**Color system:** Monochromatic ink-on-paper palette
| Token | Value | Purpose |
|---|---|---|
| paper | #f4f1eb | Background — warm off-white newsprint tone |
| ink | #1d1d1b | Primary text — warm near-black |
| ink-heading | #111111 | Headlines only — slightly darker |
| ink-secondary | #6b6560 | Bylines, captions, metadata |
| ink-tertiary | #9a9590 | Disabled text, timestamps, helper text |
| rule | #d4cfc7 | Column rules, dividers, input borders |
| rule-heavy | #a8a29e | Major section breaks, focused inputs |
| accent | #c43b2e | Breaking news, errors, destructive — used sparingly |
| accent-hover | #a83225 | Hover on accent elements |
| highlight | #fdf6e3 | Hovered rows, active tabs — barely distinct from paper |
| wash | #edeae4 | Inset surfaces, sidebars, fact boxes |

**Spacing:** 4px base unit, 9 constrained tokens (4px → 64px)

**Grid:** Multi-column responsive
- Mobile (0px): 1 column
- Tablet (640px): 2 columns
- Desktop (1024px): 4 columns
- Wide (1280px): 6 columns
- Max content width: 1312px

**Key design rules:**
- No shadows, gradients, rounded corners (except radio buttons and toggle switches)
- No dark mode
- No decorative animations
- Justified text with CSS hyphenation for article body
- Paragraph indentation (1.5em) instead of vertical gaps
- Em dashes instead of bullet points in article content
- Column rules between adjacent content columns
- Dense but scannable layout — hierarchy through typography, not chrome

---

## Business and Operations

### Areas to Investigate
- Printing costs per edition
- Variable-data printing (VDP)
- Digital production printing
- Newsprint availability
- Folding and finishing
- Automated sorting
- Last-mile delivery
- Subscription pricing
- Customer acquisition
- Retention and churn
- Unit economics
- Partnerships with local printers and delivery networks

**Important:** Do not assume a printing company supports fully personalised PDFs just because it advertises variable-data printing. Verify whether it can batch many independently designed PDFs into one production run.

---

## Markets Under Consideration

### India (Bangalore as launch city)
- Lower operational costs
- Existing culture of physical newspaper delivery
- Needs evaluation on printing infrastructure, distribution, purchasing power

### Australia (Sydney)
- Local market access for testing and research
- Needs evaluation on the same criteria

Neither market has been selected. Both need evaluation on: printing infrastructure, distribution networks, newspaper reading habits, purchasing power, subscription behaviour, operational costs, regulatory requirements.

---

## Validation Priorities

The biggest question: **will people actually pay for and regularly read a personalised physical newspaper?**

### Immediate Priorities
- Customer interviews and market research
- Competitor analysis
- Digital and physical prototype production
- Printing and delivery cost quotations
- Small paid pilot
- Pricing experiments
- Retention measurement
- Supplier quotations

Distinguish between people saying an idea sounds interesting and people actually paying for it.

---

## Working Principles

1. Be direct and honest — do not hype the idea unnecessarily
2. Challenge assumptions when they are weak
3. Distinguish verified facts from estimates and speculation
4. Research current information when needed (prices, suppliers, regulations, competitors)
5. Prefer concrete recommendations over generic startup advice
6. Consider operational feasibility and unit economics in every major product decision
7. Do not recommend building unnecessary infrastructure before validating demand
8. When discussing technical architecture, provide implementation-level detail
9. Keep the physical newspaper experience central to product decisions
10. Do not treat AI as the selling point — the selling point is having a newspaper that genuinely feels like your own

---

## Project Status

**Stage:** Early-stage exploration / pre-validation

**Completed:**
- Project concept and scope definition
- UI Design Rulebook — comprehensive, unambiguous specification covering all UI components (1100+ lines)
- Design system: typography, color, spacing, grid, rules/dividers, all newspaper content components (23), all interactive/interface components (36+), state/behavior rules, responsive behavior, iconography, accessibility

**Decisions pending:**
- Backend stack selection
- Market selection (India vs Australia vs other)
- Printing and delivery partner identification
- Pricing model
- Demand validation approach

---

## Founder

Gokul Kannan — based in Sydney, Australia. Technology Intern (AI automation) at Potentia Energy. Bachelor of Artificial Intelligence from University of Technology Sydney (2026). Full-stack developer and ML engineer — technical discussions can be detailed.