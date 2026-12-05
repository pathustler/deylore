# Deylore UI Design Rulebook

A complete, unambiguous design specification for building a newspaper-native digital experience. Any UI component on the platform can be derived from these rules. Two independent implementations following this rulebook should produce visually consistent results.

---

## 1. Design Principles

These five principles govern every decision. When a rule below is unclear or a new component must be invented, resolve it against these principles in order.

1. **Print first, screen adapted.** Every visual choice starts from what a printed broadsheet newspaper does, then adjusts only where screen readability or interaction demands it. If a print newspaper wouldn't do it, neither does this UI.
2. **Ink on paper, not pixels on glass.** The interface should feel printed — flat, tactile, dense with content, free of digital decoration. No shadows, no gradients, no glows, no rounded corners, no floating cards. Everything sits on the paper surface.
3. **Hierarchy through typography, not chrome.** Size, weight, and position do all the work. A reader should be able to tell what matters most on any screen by squinting at it. No colored backgrounds, badges, or visual tricks to signal importance — just bigger, bolder type.
4. **Dense but scannable.** Newspapers pack far more content per square centimetre than websites. This UI is denser than a typical website but uses strict typographic hierarchy, column rules, and section dividers to keep everything scannable. White space is used structurally (gutters, margins, section breaks), never decoratively.
5. **Quiet interaction.** Interactive elements exist but do not announce themselves. Hover states are subtle shifts in ink density, not color changes or animations. The page feels still, like paper. Motion is reserved for functional transitions (opening a menu, loading content), never for decoration.

---

## 2. Color System

### 2.1 Core Palette

| Token | Value | Usage |
| --- | --- | --- |
| `paper` | `#f4f1eb` | Primary background. All content surfaces. This is the newsprint tone — a warm off-white with a slight ochre-yellow undertone, mimicking uncoated newsprint stock. |
| `ink` | `#1d1d1b` | Primary text color. Body copy, headlines, all readable text. A warm near-black that replicates the slight warmth of carbon-based printing ink on paper. Not pure black. |
| `ink-heading` | `#111111` | Headlines only. Slightly darker/cooler than body ink, replicating heavier ink coverage on headline type in print. |
| `ink-secondary` | `#6b6560` | Bylines, datelines, captions, metadata, placeholder text. A warm mid-grey that reads as "lighter ink" rather than "grey text". |
| `ink-tertiary` | `#9a9590` | Disabled text, timestamps in non-critical positions, helper text. The lightest readable ink tone against the paper background. Never used for anything the reader needs to act on. |
| `rule` | `#d4cfc7` | Column rules, horizontal dividers, border lines, input borders in resting state. A warm light grey that reads as a printed rule — present but unobtrusive. |
| `rule-heavy` | `#a8a29e` | Heavier horizontal rules used at major section breaks and under the masthead. Also used for input borders in focused state. |
| `accent` | `#c43b2e` | A muted editorial red. Used extremely sparingly: breaking news labels, the edition marker dot, error states, and destructive actions. In a newspaper, red means urgent. Keep it rare. Never used for links, buttons, or decoration. |
| `accent-hover` | `#a83225` | Darkened accent for hover/pressed state on accent-colored elements. |
| `highlight` | `#fdf6e3` | A slightly warmer paper tone used for subtle surface distinction — hovered table rows, selected navigation items, active tab backgrounds. Must be barely distinguishable from `paper` — this is a warmth shift, not a color change. |
| `wash` | `#edeae4` | A slightly darker paper tone used for inset surfaces — sidebar backgrounds, fact boxes, code blocks, the folio bar. Reads as "a different sheet of paper" rather than "a colored box". |

### 2.2 Color Rules

**R-COL-1.** No color is used decoratively. Every color use must map to one of the tokens above and serve the function described.

**R-COL-2.** The accent color appears at most twice per viewport. If a screen would show it three or more times simultaneously, one use must be removed or replaced with `ink`.

**R-COL-3.** Text is always `ink`, `ink-heading`, `ink-secondary`, or `ink-tertiary` on `paper`, `highlight`, or `wash` backgrounds. No other text/background combinations are permitted, except white (`#ffffff`) text on `accent` background (used only for breaking news banners and destructive confirmation buttons).

**R-COL-4.** No colored backgrounds on interactive elements in their resting state. Buttons have borders, not fills. The only filled backgrounds are `accent` (breaking/destructive), `wash` (inset surfaces), and `highlight` (hover/active states).

**R-COL-5.** Images are the only source of arbitrary color on the page. Everything else is monochromatic (the ink/paper/rule palette) with the single accent.

**R-COL-6.** Dark mode is not supported. Newspapers do not have dark mode. The warm paper tone is a fixed part of the product identity. If a future accessibility requirement demands it, it would be treated as a separate visual theme, not a system toggle.

---

## 3. Typography System

### 3.1 Font Stack

| Token | Font | Fallback Stack | Role |
| --- | --- | --- | --- |
| `display` | Playfair Display | Georgia, "Times New Roman", Times, serif | Headlines, masthead, pull quotes, any text meant to feel editorial and commanding. High stroke contrast (thick verticals, hairline horizontals) mimics the sharp impression of metal type on newsprint. |
| `body` | Source Serif 4 | "Iowan Old Style", Palatino, Georgia, serif | Body copy, article text, any continuous reading. Moderate x-height, open counters, designed for screen readability while retaining the authority of a serif. |
| `ui` | Inter | -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif | Navigation, buttons, form labels, metadata labels, section kickers, datelines, bylines, captions, any text that is functional rather than editorial. The sans-serif provides clear visual separation between "newspaper content" and "website interface". |

### 3.2 Type Scale

All sizes are in `rem` based on a `16px` root. Line heights are unitless ratios. Letter spacing is in `em`.

| Level | Font | Weight | Size | Line Height | Letter Spacing | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| Display 1 | `display` | 900 (Black) | `3.5rem` (56px) | 1.05 | -0.02em | Front page lead headline only. One per page maximum. |
| Display 2 | `display` | 700 (Bold) | `2.5rem` (40px) | 1.1 | -0.015em | Secondary headlines on front page, section-opening headlines. |
| Heading 1 | `display` | 700 (Bold) | `2rem` (32px) | 1.15 | -0.01em | Standard article headlines. |
| Heading 2 | `display` | 700 (Bold) | `1.5rem` (24px) | 1.2 | -0.01em | Sub-article headlines, sidebar story headlines, related story headlines. |
| Heading 3 | `display` | 600 (SemiBold) | `1.25rem` (20px) | 1.25 | 0 | Subsection headings within an article, fact box titles, widget titles. |
| Deck | `body` | 400 (Regular) | `1.2rem` (19.2px) | 1.4 | 0 | The explanatory line below a headline. Italic style. One to two sentences that expand on the headline. |
| Body | `body` | 400 (Regular) | `1.0625rem` (17px) | 1.65 | 0.005em | Article body text. The workhorse. Set slightly above 16px for comfortable reading of dense serif text on screen. |
| Body Small | `body` | 400 (Regular) | `0.9375rem` (15px) | 1.6 | 0.005em | Sidebar body text, secondary article text in multi-column layouts, brief items. |
| UI Label | `ui` | 600 (SemiBold) | `0.75rem` (12px) | 1.3 | 0.08em | Kickers, section labels, eyebrow text, navigation items. Always uppercase. |
| UI Body | `ui` | 400 (Regular) | `0.875rem` (14px) | 1.5 | 0 | Form labels, button text, caption text, helper text, metadata. Sentence case. |
| UI Small | `ui` | 400 (Regular) | `0.75rem` (12px) | 1.4 | 0.01em | Timestamps, photo credits, footnotes, legal text. Sentence case. |
| Byline | `ui` | 500 (Medium) | `0.8125rem` (13px) | 1.3 | 0.06em | Author names. Uppercase. |
| Pull Quote | `display` | 400 (Regular) | `1.75rem` (28px) | 1.3 | -0.01em | Liftout quotations from articles. Italic style. |

### 3.3 Typography Rules

**R-TYP-1. Headline casing.** Display 1 and Display 2: title case (capitalise every word except articles, conjunctions, and prepositions under four letters, unless first or last word). All other headings: sentence case.

**R-TYP-2. Body text alignment.** Article body text is justified with CSS hyphenation enabled (`text-align: justify; hyphens: auto; hyphenate-limit-chars: 6 3 2;`). This replicates the justified columns of a printed newspaper while preventing the worst digital rivers through mandatory hyphenation. All non-article text (UI, metadata, captions) is left-aligned.

**R-TYP-3. Headline alignment.** All headlines are flush left. Never centred, never justified. The left edge of the headline aligns with the left edge of the body text below it.

**R-TYP-4. Maximum line length.** Body text columns never exceed 65 characters wide (approximately `33rem`). This is enforced by the column grid, not by per-element max-width.

**R-TYP-5. Paragraph spacing.** Article body paragraphs are separated by an indent of `1.5em` on the first line. No vertical gap between paragraphs. The first paragraph after a headline, deck, drop cap, subheading, image, or pull quote has no indent. This matches traditional newspaper typesetting — indentation signals "this is the next paragraph", not "this is a new thought".

**R-TYP-6. Heading spacing.** Above every heading: space equal to `2×` the heading's own font size. Below every heading: space equal to `0.5×` the heading's own font size. The asymmetry visually binds the heading to the content below it.

**R-TYP-7. No bold in body.** Body text does not use bold for emphasis within paragraphs. Emphasis is italic. Bold in body text is a web convention, not a newspaper convention. The only bold text in article content is subheadings (Heading 3).

**R-TYP-8. No underlined text.** Underlines are never used for emphasis or links. In newspapers, underlines don't exist. Links are styled differently (see Links component).

**R-TYP-9. Numeral style.** Use tabular numerals (`font-variant-numeric: tabular-nums`) in any context where numbers vertically align: tables, scores, data, prices. Use proportional numerals (default) in running text.

**R-TYP-10. Heading wrap.** All headings use `text-wrap: balance` to distribute words evenly across lines. A single orphaned word on the last line of a headline is visually poor and this prevents it.

---

## 4. Spacing System

All spacing is based on a 4px base unit. The system uses a constrained set of values to enforce visual consistency.

| Token | Value | Common Uses |
| --- | --- | --- |
| `space-1` | `4px` | Minimum gap. Between kicker and headline. Between credit and image edge. |
| `space-2` | `8px` | Between byline and dateline. Between icon and label. Between caption lines. Inner padding of small elements (badges, tags). |
| `space-3` | `12px` | Between list items. Between metadata fields. Inner padding of compact elements. |
| `space-4` | `16px` | Standard gutter between elements within a module. Horizontal padding on mobile. Between an image and its caption. |
| `space-5` | `20px` | Inner padding of input fields, buttons (horizontal). |
| `space-6` | `24px` | Between articles in a list. Between a headline block and body text start. Standard inner padding of containers (fact boxes, sidebars). |
| `space-7` | `32px` | Between major content blocks within a page. Side margins on tablet. |
| `space-8` | `48px` | Between sections on a page. Above and below section headers. |
| `space-9` | `64px` | Page top/bottom margins. Between the masthead and content. |

### 4.1 Spacing Rules

**R-SPC-1.** All spacing values come from this table. No arbitrary values. If a measurement isn't one of these nine values, it must become the nearest one.

**R-SPC-2.** Vertical rhythm aligns to a `4px` baseline grid. All line heights, paddings, margins, and element heights resolve to multiples of `4px`.

**R-SPC-3.** The column gutter (space between columns) is always `space-4` (16px) on mobile and tablet, and `space-6` (24px) on desktop. This matches the gutters in broadsheet newspaper grids — tight enough to feel dense, wide enough to remain readable.

**R-SPC-4.** Page side margins (the outer edge of content to the viewport edge): `space-4` (16px) on mobile, `space-7` (32px) on tablet, `space-8` (48px) on desktop narrow, `space-9` (64px) on desktop wide. Newspapers have clear margins — the paper doesn't bleed to the edge.

---

## 5. Grid and Layout System

### 5.1 Breakpoints

| Name | Min Width | Columns | Gutter | Side Margin |
| --- | --- | --- | --- | --- |
| Mobile | 0px | 1 | 16px | 16px |
| Tablet | 640px | 2 | 16px | 32px |
| Desktop | 1024px | 4 | 24px | 48px |
| Desktop Wide | 1280px | 6 | 24px | 64px |
| Desktop Max | 1440px | 6 | 24px | auto (centred, max content width 1312px) |

### 5.2 Grid Rules

**R-GRD-1.** The grid is column-based, not card-based. Content spans columns, it does not sit in isolated boxes. This is the fundamental difference between a newspaper layout and a web layout. A lead story spans 4 columns, a secondary story spans 2 columns, a brief sidebar spans 1 column — they all share the same grid.

**R-GRD-2.** On mobile (1 column), all content stacks vertically in a single column. The newspaper feel is maintained through typography, rules, and spacing alone — not through columns.

**R-GRD-3.** On tablet (2 columns), content splits into a primary column (wider, roughly 60%) and a secondary column (narrower, roughly 40%). A vertical rule separates them.

**R-GRD-4.** On desktop (4 columns), the front page and section pages use a true multi-column newspaper layout. Articles span different numbers of columns based on editorial importance. Individual article pages revert to a single content column (max `33rem` wide) with optional sidebar.

**R-GRD-5.** On desktop wide (6 columns), the grid extends to full newspaper-width layout. This is the most authentic newspaper presentation.

**R-GRD-6.** Maximum content width is `1312px`. Beyond this, the content is horizontally centred with `paper` background extending to the viewport edges. No content gets wider than this — real newspapers have a fixed page width.

**R-GRD-7.** Column spans must always use whole numbers. An element spans 1, 2, 3, 4, 5, or 6 columns. No fractional spans, no percentage widths outside the grid.

**R-GRD-8.** Article text columns within a single article (the multi-column flow of body text) use CSS `columns` with a column width of `280px` minimum and `360px` maximum. This creates the flowing text columns within an article that newspapers have. Column count is derived from available width, not set explicitly.

**R-GRD-9.** No element is ever full-bleed (edge to edge of viewport). The side margins always exist. The only exception is a background color band that may extend full-width while its content respects the margins.

---

## 6. Rules and Dividers

"Rules" in newspaper terminology are lines — horizontal and vertical. They are the structural skeleton of a newspaper page, as important as the grid itself.

### 6.1 Rule Types

| Type | Weight | Color | Usage |
| --- | --- | --- | --- |
| Column Rule | 1px solid | `rule` | Vertical line between columns of content. Runs the full height of the content block it separates. |
| Section Rule | 1px solid | `rule` | Horizontal line separating content blocks within a section. Used between articles stacked vertically. |
| Section Break | 2px solid | `rule-heavy` | Horizontal line marking a major section boundary. Heavier to signal a topic change. |
| Masthead Rule | 3px solid | `ink` | The thickest rule. Used only directly below the masthead and above the folio bar. Signals the boundary between nameplate and content. |
| Double Rule | Two 1px lines separated by 3px | `rule` | Used above section headers. The double line is a classic newspaper convention signaling "new section begins here". |
| Pull Quote Rule | 2px solid | `ink` | Vertical line on the left edge of a pull quote. Runs the full height of the quote text. |
| Footer Rule | 1px solid | `rule` | Horizontal line above the footer. Separates content from footer. |

### 6.2 Rule Behavior

**R-RUL-1.** Column rules are always present between adjacent columns on tablet and desktop. They are the visual equivalent of the column dividers in a broadsheet. Without them, the layout reads as a web grid. With them, it reads as a newspaper.

**R-RUL-2.** Column rules have vertical padding of `space-4` (16px) — they start 16px below the top of the content block and end 16px above the bottom. They never touch the edges of horizontal rules or the edges of the content block.

**R-RUL-3.** Horizontal section rules span the full width of the content area (margin to margin). They never span only one column.

**R-RUL-4.** Between two vertically stacked articles, a section rule is centered vertically in `space-6` (24px) of vertical space. The gap above the rule and below the rule is equal.

**R-RUL-5.** Column rules are hidden on mobile (single column layout). Horizontal rules remain on all breakpoints.

**R-RUL-6.** Rules never touch. If a vertical rule and horizontal rule would intersect, the vertical rule stops `space-2` (8px) above and below the horizontal rule.

---

## 7. Newspaper Content Components

These are the components specific to the newspaper reading experience.

### 7.1 Masthead / Nameplate

The newspaper's title displayed at the top of the front page.

— **Font**: `display`, weight 900 (Black).
— **Size**: `3rem` (48px) on mobile, `4rem` (64px) on tablet and desktop.
— **Color**: `ink-heading`.
— **Letter spacing**: `0.02em` — slightly tracked out for gravitas.
— **Alignment**: centred horizontally within the content area.
— **Below**: the edition date, displayed in `ui` font, weight 400, size `UI Small`, colour `ink-secondary`, centred. Format: "Saturday, 5 December 2026 | Bangalore Edition | No. 142".
— **Below date**: the masthead rule (3px solid `ink`).
— **Vertical space**: `space-9` (64px) above the masthead text, `space-4` (16px) between name and date, `space-4` (16px) between date and masthead rule.
— **The masthead appears only on the front page / edition cover.** On inner pages, the folio bar replaces it.

### 7.2 Folio Bar

The running header on inner pages (not the front page).

— **Background**: `wash`.
— **Height**: `40px`.
— **Contains**: newspaper name (left-aligned, `ui` font, weight 600, `UI Label` size, uppercase, `ink-secondary`) | section name (centred, same styling) | date and page (right-aligned, same styling).
— **Bordered**: `1px solid rule` on bottom edge.
— **Fixed to top of viewport on scroll**: yes, sticky positioning. When the user scrolls, the folio stays visible as a slim orientation bar. This is the digital equivalent of seeing the newspaper name and page number at the top of every printed page.

### 7.3 Kicker / Eyebrow

The small label above a headline identifying the section or topic.

— **Font**: `ui`, weight 600 (SemiBold), `UI Label` size (12px).
— **Case**: uppercase.
— **Letter spacing**: `0.08em`.
— **Color**: `accent` when used to mark a specific topic or section. `ink-secondary` when used as a generic category label.
— **Accent usage constraint**: at most one kicker per viewport may use `accent` color. All others use `ink-secondary`. This preserves the accent's rarity.
— **Spacing**: `space-1` (4px) below the kicker, above the headline it labels.
— **Alignment**: flush left, same left edge as the headline below.

### 7.4 Headlines

Specified in the Type Scale (Section 3.2). Additional rules:

**R-HDL-1.** No two headlines of the same level may be adjacent vertically without a body text block, image, or rule between them. This is the "tombstoning" rule — adjacent same-size headlines confuse the reader about which body text belongs to which headline.

**R-HDL-2.** Headlines never wrap to more than 4 lines on desktop or 5 lines on mobile. If a headline is too long, it must be edited. The UI should not accommodate arbitrarily long headlines by shrinking text.

**R-HDL-3.** A headline followed by a deck has `space-2` (8px) between them. A headline not followed by a deck has `space-4` (16px) between it and the first body paragraph or image.

### 7.5 Deck / Sub-headline

The one to two sentence summary line below a headline.

— **Font**: `body`, weight 400 (Regular), italic style, `Deck` size (19.2px).
— **Color**: `ink`.
— **Line height**: 1.4.
— **Alignment**: flush left.
— **Maximum length**: 2 sentences or 200 characters, whichever is shorter.
— **Spacing**: `space-2` (8px) above (from headline), `space-4` (16px) below (to byline or body).
— **Used on**: Display 1, Display 2, and Heading 1 level stories. Not used on Heading 2 or smaller stories — those go straight from headline to body.

### 7.6 Byline

The author's name.

— **Font**: `ui`, weight 500 (Medium), `Byline` size (13px).
— **Case**: uppercase.
— **Letter spacing**: `0.06em`.
— **Color**: `ink-secondary`.
— **Format**: "BY AUTHOR NAME" — the word "BY" is included, same weight and style.
— **Spacing**: `space-2` (8px) below the deck or headline, `space-1` (4px) above the dateline.
— **Alignment**: flush left.

### 7.7 Dateline

The publication date and optional location.

— **Font**: `ui`, weight 400 (Regular), `UI Small` size (12px).
— **Color**: `ink-tertiary`.
— **Format**: "5 December 2026, Bangalore" — no leading zero on day, full month name, four-digit year. Location is optional and separated by comma.
— **Spacing**: `space-1` (4px) below the byline, `space-6` (24px) below (to body text or first image).
— **Alignment**: flush left.

### 7.8 Body Text

Specified in the Type Scale. Additional newspaper-specific rules:

**R-BOD-1.** First paragraph of an article (after the last metadata element) begins with no indent and no drop cap unless a drop cap is explicitly specified.

**R-BOD-2.** All subsequent paragraphs use a `1.5em` text indent on the first line. No vertical margin between paragraphs. This is the newspaper convention — continuous columns of text with indentation marking new paragraphs, not the web convention of vertical gaps.

**R-BOD-3.** A paragraph immediately following a subheading (Heading 3), image, pull quote, or block element has no indent.

**R-BOD-4.** Body text uses CSS hyphenation. Minimum word fragment before a break: 3 characters. Minimum word fragment after a break: 2 characters. Minimum word length to hyphenate: 6 characters.

**R-BOD-5.** Links within body text are styled as `ink` color with a `1px solid rule` underline offset by `2px`. On hover, the underline color shifts to `ink-secondary`. No color change on the text itself. This keeps links discoverable without the screaming blue underline that breaks the newspaper feel.

### 7.9 Drop Cap

An oversized initial letter on the first paragraph of a lead article or section-opening article.

— **Font**: `display`, weight 900 (Black).
— **Size**: spans exactly 3 lines of body text.
— **Color**: `ink-heading`.
— **Float**: left.
— **Right margin**: `space-2` (8px).
— **Bottom offset**: aligned with the baseline of the third line of body text.
— **Used on**: the first article on the front page, and the first article in each section. Never more than one drop cap visible in a single viewport at the same time.

### 7.10 Pull Quote / Liftout Quote

A quotation extracted from the article and displayed prominently to break up long text.

— **Font**: `display`, weight 400 (Regular), italic, `Pull Quote` size (28px).
— **Color**: `ink`.
— **Line height**: 1.3.
— **Left border**: `2px solid ink`, running the full height of the quote text.
— **Left padding**: `space-6` (24px) from the border to the text.
— **Top/bottom margin**: `space-7` (32px) above and below the pull quote block.
— **Width**: occupies the full width of the text column it appears within.
— **Attribution**: below the quote, `ui` font, weight 400, `UI Small` size, `ink-secondary` color. Preceded by an em dash. Example: "— Minister for Infrastructure".
— **Quotation marks**: not displayed as decorative glyphs. The quote text is simply in italic serif. Newspapers don't use giant ornamental quotation marks — that's a magazine/web convention.
— **Maximum frequency**: at most one pull quote per 800 words of body text.

### 7.11 Caption

Text describing an image or illustration.

— **Font**: `ui`, weight 400 (Regular), `UI Body` size (14px).
— **Color**: `ink-secondary`.
— **Alignment**: flush left.
— **Line height**: 1.5.
— **Spacing**: `space-3` (12px) below the image.
— **Maximum width**: matches the width of the image above it exactly.

### 7.12 Photo Credit

Attribution for a photograph.

— **Font**: `ui`, weight 400 (Regular), `UI Small` size (12px).
— **Color**: `ink-tertiary`.
— **Alignment**: flush right, aligned with the right edge of the image.
— **Position**: at the end of the caption text on the same line if space permits. If not, on its own line below the caption, right-aligned.
— **Format**: "PHOTO: PHOTOGRAPHER NAME / AGENCY" — uppercase.

### 7.13 Image Treatment

— **Shape**: always rectangular, sharp corners (0px radius).
— **Border**: none. Images sit directly on the paper.
— **Width**: matches the column span of the story it belongs to. An image in a 3-column story is 3 columns wide.
— **Spacing**: `space-4` (16px) below the last text before it, `space-3` (12px) above the caption.
— **Aspect ratio**: editorially determined. The UI does not force a standard aspect ratio on images. Common editorial ratios: 3:2 (landscape), 4:3 (landscape), 2:3 (portrait), 1:1 (headshot).
— **Full bleed within content area**: an image may span the full width of the content area (all columns) for major stories. It still respects the page side margins — it never reaches the viewport edge.
— **Stacking**: at most two images may be placed side by side. They share the available width equally, separated by a `space-4` (16px) gap. No grid of 3+ images — that's a gallery convention, not a newspaper convention.

### 7.14 Section Header

The marker at the beginning of a new editorial section (e.g., "Technology", "Business", "Sports").

— **Structure (top to bottom)**:

1. `space-8` (48px) of empty space.
2. Double rule (two 1px lines separated by 3px gap, color `rule`).
3. `space-4` (16px).
4. Section name: `ui` font, weight 700 (Bold), `UI Label` size (12px), uppercase, letter spacing `0.1em`, color `ink`, centred horizontally.
5. `space-4` (16px).
6. Single rule (1px solid `rule`).
7. `space-6` (24px).
8. Section content begins.

— **Width**: the double and single rules span the full content width.

### 7.15 Sidebar / Inset Story

A short secondary story placed in a column beside the main story.

— **Background**: `wash`.
— **Padding**: `space-6` (24px) on all sides.
— **Border**: none. The background change alone separates it from the main content — this mimics the tinted box treatment in print newspapers.
— **Headline level**: Heading 2 or Heading 3.
— **Body text**: `Body Small` size (15px).
— **Corner radius**: 0. Sharp corners.

### 7.16 Fact Box / Key Facts

A boxed summary of key data points within or alongside an article.

— **Border**: `1px solid rule` on all four sides.
— **Padding**: `space-6` (24px).
— **Background**: `paper` (same as page — the border defines it, not a fill).
— **Title**: `ui` font, weight 700, `UI Label` size, uppercase, letter spacing `0.1em`, color `ink`. Positioned at the top of the box.
— **Content**: `body` font, `Body Small` size. Facts listed with an em dash prefix, not bullet points. No bullet points anywhere in the newspaper — bullets are a web/document convention. Newspapers use em dashes, centered dots, or simple line breaks.
— **Between facts**: `space-3` (12px) vertical gap.

### 7.17 Brief / News Brief

A short one-paragraph story, typically grouped with other briefs.

— **Headline**: Heading 3 level.
— **Body**: 1-2 paragraphs at `Body Small` size.
— **Separation**: each brief is separated from the next by a section rule (1px horizontal line).
— **Image**: optional, small (1 column width), placed to the right of the text.

### 7.18 Teaser / Refer

A pointer to a story on another page or in another section. Equivalent to "See related story, Page A6".

— **Font**: `ui`, weight 400, `UI Body` size (14px).
— **Color**: `ink-secondary`.
— **Format**: "MORE ON THIS TOPIC → Page 3" or "RELATED → Article Headline".
— **Arrow**: a right-pointing arrow (→), not a chevron (>). The arrow is `ink-tertiary` color.
— **Spacing**: placed at the end of an article, `space-4` (16px) below the last paragraph, with a section rule above it.

### 7.19 Correction Notice

An editorial correction to a previously published article.

— **Border**: `1px solid rule` on left side only (like a blockquote indicator).
— **Left padding**: `space-4` (16px).
— **Label**: "CORRECTION" in `ui` font, weight 700, `UI Label` size, uppercase, `accent` color. This is one of the rare valid uses of the accent color.
— **Body**: `ui` font, weight 400, `UI Body` size, `ink-secondary` color, italic.

### 7.20 Breaking News Banner

A banner indicating developing or urgent news.

— **Background**: `accent`.
— **Text color**: `#ffffff` (white).
— **Font**: `ui`, weight 700 (Bold), `UI Label` size (12px), uppercase, letter spacing `0.08em`.
— **Height**: `36px`.
— **Padding**: `space-3` (12px) horizontal.
— **Position**: fixed to top of viewport, above the folio bar. Pushes all other content down.
— **Content format**: "BREAKING" label followed by a separator (|) followed by the headline text.
— **Used extremely rarely**: only for genuinely breaking news. This is the most prominent use of the accent color in the entire system.
— **Dismissable**: the user can close it. After dismissal, the banner does not reappear for that edition.

### 7.21 Data Table (In-Article)

A table of data within an article (election results, financial data, standings).

— **Header row**: `ui` font, weight 600, `UI Small` size, uppercase, letter spacing `0.06em`, color `ink-secondary`. Background `wash`. Border bottom `1px solid rule-heavy`.
— **Body cells**: `body` font, weight 400, `Body Small` size, color `ink`. Numerical data uses `tabular-nums`.
— **Row separation**: alternating rows get no background change. Instead, every row is separated by `1px solid rule` on the bottom edge. This is the newspaper convention — hairline rules, not zebra striping.
— **Hover**: hovered row background shifts to `highlight`. Subtle.
— **Cell padding**: `space-3` (12px) vertical, `space-4` (16px) horizontal.
— **Alignment**: text columns left-aligned, number columns right-aligned, as in newspaper data tables.
— **Borders**: outer border on all four sides, `1px solid rule`.
— **Corner radius**: 0.

### 7.22 Comics Panel

A container for comic strip content.

— **Border**: `2px solid ink` on all four sides.
— **Padding**: none — the comic artwork runs edge to edge within the border.
— **Spacing**: `space-6` (24px) above and below.
— **Title**: comic strip name in `display` font, weight 700, Heading 3 size, flush left above the panel. `space-2` (8px) below title, above the panel border.
— **Caption/attribution**: below the panel, `UI Small` size, `ink-tertiary`, flush right.

### 7.23 Puzzle Container

A frame for interactive puzzles (Sudoku, crossword, word search).

— **Border**: `1px solid rule` on all four sides.
— **Padding**: `space-6` (24px).
— **Background**: `paper` (same as page).
— **Title**: `display` font, weight 700, Heading 2 size, centred. Example: "Today's Sudoku".
— **Subtitle**: `ui` font, weight 400, `UI Body` size, `ink-secondary`, centred. Example: "Difficulty: Medium".
— **The puzzle grid/interactive area** lives within this container. Its internal styling is specific to each puzzle type but inherits the color system (use `ink`, `rule`, `paper` for all grid lines and cell backgrounds).

---

## 8. Interactive and Interface Components

These are the digital-only components needed for the website and app — navigation, forms, buttons, and so on. They must feel like they belong in a newspaper's world while being fully functional modern UI.

### 8.1 Navigation Bar

The primary navigation at the top of the website (not the newspaper content itself).

— **Height**: `56px` on mobile, `48px` on desktop.
— **Background**: `paper`.
— **Bottom border**: `1px solid rule`.
— **Layout**: logo/name on the left, navigation links centred (desktop only), user menu and search on the right.
— **Logo/name**: `display` font, weight 700, `1.25rem` (20px), `ink-heading` color. This is a simplified version of the masthead for the website shell.
— **Nav links**: `ui` font, weight 500, `UI Body` size (14px), `ink-secondary` color. No uppercase. Separated by `space-7` (32px) horizontal gaps.
— **Active nav link**: `ink` color (darker than secondary), with a `2px solid ink` bottom border on the link, positioned at the bottom edge of the nav bar.
— **Hover on nav links**: color shifts from `ink-secondary` to `ink`. No other visual change.
— **Mobile**: hamburger menu icon on the left (three horizontal lines, `ink` color, each line `2px` tall, `20px` wide, `5px` gap between lines). Logo centred. User icon on the right.
— **Sticky**: the nav bar sticks to the top of the viewport on scroll. It sits below the breaking news banner if one is present.
— **No background blur, transparency, or shadow.** It's a solid bar on the paper.

### 8.2 Mobile Navigation Drawer

Opened by the hamburger icon on mobile.

— **Position**: slides in from the left edge, overlaying the content.
— **Width**: `85%` of viewport width, max `320px`.
— **Background**: `paper`.
— **Right edge border**: `1px solid rule`.
— **Overlay**: the content behind dims to `rgba(29, 29, 27, 0.3)` — a warm dark overlay, not pure black.
— **Close**: tap the overlay area, or tap an X button (top right of drawer, `ink-secondary` color, `24px` icon size).
— **Items**: listed vertically. Each item is `ui` font, weight 400, `1rem` (16px), `ink` color, `48px` total row height, `space-6` (24px) left padding. Active item has `2px solid ink` left border and `highlight` background.
— **Section dividers within the drawer**: `1px solid rule`, full width.
— **Animation**: slides in over `200ms`, ease-out curve. This is one of the few permitted animations — it is functional (revealing a panel), not decorative.

### 8.3 Footer

— **Top border**: `1px solid rule`.
— **Top margin**: `space-9` (64px) from the last content block.
— **Padding**: `space-8` (48px) top, `space-9` (64px) bottom.
— **Background**: `wash`.
— **Layout**: multi-column on desktop (matching the main content grid), single column on mobile.
— **Content groups**: newspaper name and description, section links, company links, legal links.
— **Group title**: `ui` font, weight 600, `UI Label` size, uppercase, letter spacing `0.08em`, `ink` color.
— **Links**: `ui` font, weight 400, `UI Body` size, `ink-secondary` color, stacked vertically with `space-3` (12px) gaps.
— **Bottom row**: legal text in `UI Small` size, `ink-tertiary` color. Copyright, terms, privacy. Separated by `·` (middle dot, `ink-tertiary` color).
— **Social links**: not shown as icons. Shown as text links — "Twitter", "Instagram". Newspapers use words, not social media icons.

### 8.4 Buttons

Buttons in a newspaper UI should feel like typeset labels, not colorful rectangles.

**Primary Button**
— **Border**: `2px solid ink`.
— **Background**: `paper` (transparent — no fill).
— **Text**: `ui` font, weight 600 (SemiBold), `UI Body` size (14px), uppercase, letter spacing `0.06em`, `ink` color.
— **Padding**: `space-3` (12px) vertical, `space-5` (20px) horizontal.
— **Corner radius**: `0`. Sharp corners.
— **Hover**: background shifts to `ink`, text shifts to `paper` (inverted). Transition: `120ms` ease.
— **Active (pressed)**: background `ink-heading`, text `paper`.
— **Disabled**: border color `rule`, text color `ink-tertiary`. No hover effect.
— **Min width**: `120px`. Buttons are never smaller than this.
— **Height**: `44px`. Minimum touch target.

**Secondary Button**
— **Border**: `1px solid rule`.
— **Background**: `paper`.
— **Text**: `ui` font, weight 500, `UI Body` size, sentence case (not uppercase), `ink-secondary` color.
— **Padding**: same as primary.
— **Corner radius**: `0`.
— **Hover**: border color shifts to `ink-secondary`, text color shifts to `ink`.
— **Active**: border color `ink`, text color `ink`.
— **Disabled**: border color `rule`, text color `ink-tertiary`.

**Ghost / Text Button**
— **Border**: none.
— **Background**: none.
— **Text**: `ui` font, weight 500, `UI Body` size, `ink-secondary` color.
— **Padding**: `space-2` (8px) vertical, `space-3` (12px) horizontal.
— **Hover**: text color shifts to `ink`. Background shifts to `highlight`. Subtle.
— **Active**: text color `ink`, background `wash`.
— **Used for**: less important actions, inline actions, "Read more", "Show less".

**Destructive Button**
— **Border**: `2px solid accent`.
— **Background**: `paper`.
— **Text**: `ui` font, weight 600, `UI Body` size, uppercase, `accent` color.
— **Hover**: background `accent`, text `#ffffff`.
— **Used for**: delete actions, cancel subscription, destructive confirmations.

### 8.5 Links

**In-article links** (within body text):
— **Color**: `ink` (same as body text).
— **Underline**: `1px solid rule`, offset `2px` below the baseline.
— **Hover**: underline color shifts to `ink`. Text remains `ink`.
— **Visited**: no visual change. Newspapers don't track what you've already read through link color.

**Navigation/UI links** (outside of article content):
— **Color**: `ink-secondary`.
— **Underline**: none in resting state.
— **Hover**: color shifts to `ink`, underline appears (`1px solid ink`).
— **These are the links in nav bars, footers, sidebars, and menus.**

### 8.6 Text Input

— **Border**: `1px solid rule` on all four sides.
— **Background**: `paper`.
— **Corner radius**: `0`.
— **Padding**: `space-3` (12px) vertical, `space-5` (20px) horizontal.
— **Font**: `ui`, weight 400, `UI Body` size (14px), `ink` color.
— **Placeholder**: `ink-tertiary` color, same font specs.
— **Height**: `44px`.
— **Focus**: border color shifts to `rule-heavy`. A `2px solid ink` border on the bottom edge only, replacing the standard 1px border there. No box shadow, no glow, no outline. The thickened bottom border is a typographic way to signal focus — like an underline emphasis.
— **Error**: bottom border becomes `2px solid accent`. Error message appears below in `ui` font, `UI Small` size, `accent` color.
— **Disabled**: background `wash`, text `ink-tertiary`, border `rule`.
— **Label**: positioned above the input, `ui` font, weight 500, `UI Body` size, `ink` color. `space-2` (8px) gap between label and input.
— **Helper text**: below the input, `ui` font, `UI Small` size, `ink-tertiary` color. `space-1` (4px) gap.

### 8.7 Textarea

Same as text input, except:
— **Height**: minimum `120px`, resizable vertically only.
— **Font**: same `ui` specs, but at `Body` size (17px) if the textarea is for editorial content entry (like writing an article), or `UI Body` size for functional text (feedback, comments).

### 8.8 Select / Dropdown

— **Appearance**: same as text input, with a downward-pointing chevron on the right side, `ink-secondary` color.
— **Chevron size**: `12px`.
— **Chevron right padding**: `space-4` (16px) from the right border.
— **Dropdown panel**: background `paper`, border `1px solid rule` on all sides, no shadow, no radius. Positioned directly below the select, same width.
— **Options**: `ui` font, weight 400, `UI Body` size, `ink` color. `44px` row height. Left padding `space-5` (20px).
— **Hovered option**: background `highlight`.
— **Selected option**: background `wash`, left border `2px solid ink` (same active indicator pattern used throughout).
— **Maximum visible options**: 7 before scrolling.

### 8.9 Checkbox

— **Size**: `20px × 20px`.
— **Border**: `1px solid rule`.
— **Background**: `paper`.
— **Corner radius**: `0`. Sharp corners. No rounded checkboxes.
— **Checked state**: background `ink`, border `ink`. Check mark is `paper` color (white), 2px stroke weight.
— **Hover (unchecked)**: border shifts to `ink-secondary`.
— **Focus**: `2px solid ink` border.
— **Disabled**: background `wash`, border `rule`, check mark `ink-tertiary`.
— **Label**: `ui` font, weight 400, `UI Body` size, `ink` color. Positioned to the right, `space-3` (12px) gap from the checkbox.

### 8.10 Radio Button

— **Size**: `20px × 20px`.
— **Shape**: circle (this is the one exception to "no rounded corners" — radio buttons are universally circular for recognition).
— **Border**: `1px solid rule`.
— **Background**: `paper`.
— **Selected state**: border `ink`. Inner filled circle `ink`, `10px` diameter, centred.
— **Hover, focus, disabled**: follow the same patterns as checkbox.
— **Label**: same as checkbox.

### 8.11 Toggle Switch

— **Width**: `44px`, height `24px`.
— **Track border**: `1px solid rule`.
— **Track background (off)**: `paper`.
— **Track background (on)**: `ink`.
— **Thumb**: `18px` circle, `paper` color when on, `ink-secondary` when off.
— **Corner radius**: fully rounded (the track and thumb are capsule-shaped). This is the second exception to "no rounded corners" — toggle switches are universally capsule-shaped for recognition.
— **Transition**: thumb slides over `120ms`, ease.
— **Label**: same as checkbox, positioned to the left of the toggle.

### 8.12 Search Input

— **Same as text input**, with a search icon (magnifying glass, `ink-secondary`, `16px`) on the left side.
— **Left padding**: `space-9` (64px) to accommodate the icon.
— **Icon left padding**: `space-5` (20px).
— **Clearable**: when text is entered, an X icon appears on the right (`ink-tertiary`, `16px`). Click clears the input.
— **On the marketing page / front page**: search may be displayed as an expandable icon. Clicking the magnifying glass icon expands the search input inline, pushing adjacent elements aside. Animation: `200ms` ease. This is functional motion, not decorative.

### 8.13 Tabs

— **Container bottom border**: `1px solid rule`.
— **Tab text**: `ui` font, weight 500, `UI Body` size, `ink-secondary` color. Sentence case.
— **Tab padding**: `space-3` (12px) vertical, `space-5` (20px) horizontal.
— **Active tab**: text color `ink`, `2px solid ink` bottom border on the tab (overlapping the container's bottom border).
— **Hover**: text color shifts to `ink`. No background change.
— **Spacing between tabs**: `0` — tabs sit directly adjacent. The active indicator and text color differentiate them.
— **Scrollable on mobile**: if tabs overflow horizontally, they scroll. No wrapping to multiple lines.

### 8.14 Pagination

For navigating between pages of content (edition archive, search results).

— **Layout**: horizontally centred row of page numbers.
— **Numbers**: `ui` font, weight 400, `UI Body` size, `ink-secondary` color.
— **Active page**: `ink` color, weight 600, with `1px solid ink` bottom border.
— **Hover**: `ink` color.
— **Previous/Next**: text labels "← Previous" and "Next →", same styling as page numbers, positioned at the ends.
— **Spacing between numbers**: `space-4` (16px).
— **Ellipsis**: when many pages exist, show first, last, and surrounding 2 pages with "…" (ink-tertiary) in between.

### 8.15 Modal / Dialog

— **Overlay**: `rgba(29, 29, 27, 0.4)` — warm dark, not pure black.
— **Panel**: background `paper`, border `1px solid rule`, no shadow, no radius. Centred on screen.
— **Width**: `480px` on desktop, `calc(100% - 32px)` on mobile. Max height `80vh`, scrollable internally.
— **Padding**: `space-7` (32px).
— **Title**: `display` font, weight 700, Heading 2 size, `ink-heading` color, flush left.
— **Body**: `ui` font, `UI Body` size, `ink` color.
— **Close button**: X icon, top right corner, `ink-secondary`, `20px`, `space-5` (20px) from top and right edges.
— **Action buttons**: right-aligned at the bottom, `space-4` (16px) gap between buttons. Primary action on the right, secondary on the left.
— **Entry animation**: fade in `150ms`, no slide or scale. The panel appears as if it was printed on a sheet laid over the page.

### 8.16 Toast / Notification

— **Position**: bottom-left of viewport, `space-6` (24px) from both edges.
— **Background**: `ink` (inverted from normal — dark on light).
— **Text**: `ui` font, weight 400, `UI Body` size, `paper` color (light on dark).
— **Padding**: `space-4` (16px) vertical, `space-6` (24px) horizontal.
— **Corner radius**: `0`.
— **No shadow.**
— **Width**: auto, max `400px`.
— **Dismiss**: auto-dismisses after `4 seconds`. Optional close X on the right.
— **Entry animation**: slides up `12px` and fades in over `200ms`. Functional motion only.
— **Stacking**: multiple toasts stack vertically, `space-3` (12px) gap.

### 8.17 Tooltip

— **Background**: `ink`.
— **Text**: `ui` font, weight 400, `UI Small` size (12px), `paper` color.
— **Padding**: `space-2` (8px) vertical, `space-3` (12px) horizontal.
— **Corner radius**: `0`.
— **No shadow.**
— **Arrow**: a small `6px` triangular pointer on the edge closest to the trigger element, same `ink` color.
— **Delay**: appears after `300ms` hover. Disappears immediately on mouse leave.
— **Position**: above the trigger element by default. Repositions to below, left, or right only if viewport space requires.

### 8.18 Dropdown Menu

— **Background**: `paper`.
— **Border**: `1px solid rule`.
— **No shadow, no radius.**
— **Item height**: `40px`.
— **Item text**: `ui` font, weight 400, `UI Body` size, `ink` color.
— **Item padding**: `space-3` (12px) vertical, `space-5` (20px) horizontal.
— **Hovered item**: background `highlight`.
— **Active/selected item**: background `wash`, left border `2px solid ink`.
— **Divider**: `1px solid rule`, full width, used to group related items.
— **Icons**: optional, `16px`, `ink-secondary` color, positioned on the left with `space-3` (12px) gap to text.
— **Entry animation**: none. Appears instantly. Newspapers don't animate.

### 8.19 Breadcrumb

— **Font**: `ui`, weight 400, `UI Small` size (12px), `ink-secondary` color.
— **Separator**: `/` (forward slash with spaces), `ink-tertiary` color.
— **Current/last item**: `ink` color, weight 500. Not a link.
— **Previous items**: `ink-secondary` color, underlined on hover.
— **Position**: below the navigation bar, above the page content. Aligned with the left margin of the content area.
— **Spacing**: `space-4` (16px) below the nav bar, `space-4` (16px) above the page title.

### 8.20 Badge / Tag

Used for labels like "Opinion", "Exclusive", "5 min read", edition dates, topic filters.

— **Border**: `1px solid rule`.
— **Background**: `paper`.
— **Text**: `ui` font, weight 500, `UI Small` size (12px), `ink-secondary` color. Uppercase.
— **Letter spacing**: `0.04em`.
— **Padding**: `space-1` (4px) vertical, `space-2` (8px) horizontal.
— **Corner radius**: `0`.
— **Hover (when clickable)**: border `ink-secondary`, text `ink`.
— **Active / selected filter**: background `ink`, text `paper`, border `ink`.
— **Spacing between badges**: `space-2` (8px) horizontal gap.
— **Special badge — "BREAKING"**: background `accent`, text `#ffffff`, border `accent`. This is the only filled badge and uses accent color.

### 8.21 Avatar

For user profiles, author photos.

— **Shape**: circular.
— **Sizes**: `32px` (small, in navigation), `40px` (medium, in bylines), `64px` (large, on profile pages).
— **Border**: `1px solid rule`.
— **Fallback (no image)**: `wash` background, user's initials in `ui` font, weight 600, `ink-secondary` color, centred. Initial font size: 40% of avatar diameter.

### 8.22 Card

**Cards are avoided in this design system.** The newspaper layout uses column spans, rules, and typographic hierarchy to delineate content — not bordered/shadowed cards. However, in one context cards are acceptable:

**Edition card** (in the edition archive grid, where past editions are listed):
— **Border**: `1px solid rule`.
— **Background**: `paper`.
— **No shadow, no radius.**
— **Padding**: `space-4` (16px).
— **Contains**: edition cover thumbnail (top, full width of card, aspect ratio 3:4), edition date (`ui`, weight 500, `UI Body`, `ink`), edition number and brief stats (`ui`, `UI Small`, `ink-secondary`).
— **Hover**: border shifts to `rule-heavy`.
— **Grid of cards**: 2 columns on mobile, 3 on tablet, 4 on desktop, `space-4` gaps.

### 8.23 Accordion / Collapsible

— **Header**: `ui` font, weight 500, `UI Body` size, `ink` color. Full width, `48px` height, `space-5` (20px) left padding.
— **Chevron**: right side, rotates from pointing right (collapsed) to pointing down (expanded). `ink-secondary`, `12px`.
— **Rotation animation**: `150ms` ease.
— **Content area**: padding `space-5` (20px) left, `space-4` (16px) right, `space-4` (16px) bottom. `body` or `ui` font depending on content type.
— **Divider**: `1px solid rule` between each accordion item.
— **No background change** between collapsed and expanded states.

### 8.24 Progress Bar

— **Track**: `1px solid rule`, height `4px`, background `wash`.
— **Fill**: background `ink`, height `4px`.
— **No rounded ends.** Sharp termination.
— **Label**: optional, above the bar, `ui` font, `UI Small` size, `ink-secondary` color. Right-aligned percentage.

### 8.25 Loading Spinner

— **Style**: not a circular spinner. Use a simple horizontal loading bar animation — a thin `ink` bar that slides left to right across the top of the content area, then repeats. This is functionally identical to progress indicators in news apps and avoids the web-convention spinning circle.
— **Bar height**: `2px`.
— **Bar color**: `ink`.
— **Background**: `rule` (the unfilled portion).
— **Position**: at the top of the content area being loaded, full width.
— **Alternative for inline loading**: three periods that animate in sequence (`. . .`), `ink-secondary` color. Period interval: `400ms`.

### 8.26 Empty State

When a list, section, or search has no results.

— **Illustration**: none. No cute drawings or icons. Newspapers don't have empty states — but digital ones must.
— **Message**: `body` font, weight 400, `Body` size, `ink-secondary` color, centred. Example: "No editions found for this period."
— **Suggestion**: below the message, `ui` font, `UI Body` size, `ink-tertiary` color. Example: "Try adjusting your search terms or date range."
— **Spacing**: centred vertically and horizontally within the container, with `space-9` (64px) top padding minimum.

### 8.27 Error State

When a page or component fails to load.

— **Layout**: same as empty state.
— **Title**: `display` font, weight 700, Heading 2 size, `ink` color. Example: "Something went wrong".
— **Message**: `body` font, `Body` size, `ink-secondary` color. Specific to the error.
— **Retry button**: primary button, below the message, centred.

### 8.28 Alert / Banner

A persistent informational or warning bar at the top of a page or section.

— **Info variant**: background `wash`, left border `2px solid ink`, text `ink`.
— **Warning variant**: background `wash`, left border `2px solid accent`, text `ink`.
— **Text**: `ui` font, weight 400, `UI Body` size.
— **Label (optional)**: "NOTE" or "IMPORTANT" in `ui` font, weight 700, `UI Label` size, uppercase, before the message text. Same color as the left border.
— **Padding**: `space-4` (16px) vertical, `space-6` (24px) horizontal.
— **Dismissable**: optional X button, same as toast.

### 8.29 Chip / Filter Chip

For filtering content (topics, sections, date ranges in the archive).

— Same visual specification as Badge/Tag (8.20), including the active/selected state (inverted: `ink` background, `paper` text).
— **Spacing**: chips wrap to multiple lines if needed, with `space-2` (8px) horizontal and vertical gaps.
— **Deselect**: clicking an active chip deselects it, returning to resting state.

### 8.30 Stepper / Multi-Step Form

Used during onboarding (setting up newspaper preferences).

— **Step indicators**: a horizontal row of step numbers.
— **Number circles**: `24px` diameter. Completed steps: `ink` background, `paper` text. Current step: `ink` border (2px), `paper` background, `ink` text. Future steps: `rule` border (1px), `paper` background, `ink-tertiary` text.
— **Connecting lines**: `1px solid rule` between circles. Completed segments: `1px solid ink`.
— **Step label (optional)**: below each number, `ui` font, `UI Small` size. Current: `ink`, completed: `ink-secondary`, future: `ink-tertiary`.
— **On mobile**: show only "Step 2 of 5" as text, no visual stepper bar (insufficient space).

### 8.31 Date Picker

— **Trigger**: a text input with a calendar icon (`ink-secondary`, `16px`) on the right.
— **Calendar panel**: background `paper`, border `1px solid rule`, no shadow, no radius.
— **Month/year header**: `ui` font, weight 600, `UI Body` size, `ink` color, centred. Left/right chevrons to navigate months.
— **Day names**: `ui` font, weight 500, `UI Small` size, uppercase, `ink-tertiary` color.
— **Day numbers**: `ui` font, weight 400, `UI Body` size, `ink` color. `36px × 36px` cells. Centred text.
— **Today**: `ink` color, weight 600 (bolder, not highlighted).
— **Selected date**: `ink` background, `paper` text. Sharp corners (no circle).
— **Hovered date**: `highlight` background.
— **Outside current month**: `ink-tertiary` color.

### 8.32 Slider / Range

— **Track**: `4px` height, `wash` background, `1px solid rule` border.
— **Fill (left of thumb)**: `ink` background.
— **Thumb**: `16px × 16px` square (not circle — consistent with the sharp-corner principle). `ink` background, `1px solid ink` border. On hover: `ink-heading` background.
— **Value label**: optional, displayed above the thumb, `ui` font, `UI Small` size, `ink` background, `paper` text, `space-1` (4px) padding.

### 8.33 File Upload

— **Dropzone**: dashed border, `1px dashed rule`, `space-8` (48px) vertical padding, `paper` background, centred content.
— **Icon**: upload arrow, `ink-secondary`, `24px`.
— **Text**: `ui` font, weight 400, `UI Body` size, `ink-secondary` color. Example: "Drop files here or click to browse".
— **Hover / dragover**: border shifts to `ink-secondary`, dashed. Background shifts to `highlight`.
— **Selected file**: listed below the dropzone. File name in `ui`, `UI Body` size, `ink`. File size in `UI Small`, `ink-tertiary`. Remove X on the right.

### 8.34 Data Table (Application/Settings Table)

For tables outside of article content — settings, subscription data, user lists.

— Same specification as In-Article Data Table (7.21), with these additions:
— **Sortable columns**: header text with a sort icon on the right, `ink-tertiary`. Active sort column: icon is `ink`, header text weight 600.
— **Row actions**: right-aligned column with ghost buttons or icon buttons.
— **Selection**: checkbox on the left of each row. Selected row: `highlight` background.
— **Pagination**: below the table, right-aligned, using the Pagination component.

### 8.35 Ordered and Unordered Lists

**Within article content:**
— **No bullet points.** Newspaper convention: items in a list are separated by em dashes, numbered with numerals, or simply separated by line breaks with indentation.
— Numbered list: numeral followed by period and space. `body` font, same specs as body text. Numeral weight 600. Hanging indent so text after the first line aligns with text, not the number.
— Unordered list: em dash (—) prefix instead of bullet. Same hanging indent.
— Item spacing: `space-3` (12px) between items.

**Within UI / settings pages:**
— Standard bullets are permitted here since this is website interface, not newspaper content. Use a small filled circle, `4px` diameter, `ink-secondary` color. Same hanging indent and spacing.

### 8.36 Skeleton Loader

Used as a placeholder while content loads.

— **Shape**: sharp rectangles matching the approximate size and position of the content they will replace.
— **Color**: `wash` with a subtle horizontal shimmer animation — a lighter band (`highlight` color) sweeps left to right, `1.5 seconds`, infinite loop.
— **Text placeholders**: `12px` height rectangles at `Body` line height intervals. Width varies (100%, 90%, 75%) to suggest real text.
— **Image placeholders**: rectangles matching the expected image aspect ratio.
— **No rounded corners** on any placeholder shape.

---

## 9. State and Behavior Rules

### 9.1 Hover States

**R-STA-1.** Hover effects are always a shift in ink density or surface tone — never a color change, scale transform, shadow addition, or border-radius change.

**R-STA-2.** The only permitted hover transitions: color change (`120ms` ease), background-color change (`120ms` ease), border-color change (`120ms` ease), and underline appearance (`0ms`, instant). No other properties may transition.

**R-STA-3.** Mobile has no hover states. All hover effects are hidden behind `@media (hover: hover)`. Touch interactions use the active/pressed state instead.

### 9.2 Focus States

**R-STA-4.** Every focusable element must have a visible focus indicator. The standard indicator is a `2px solid ink` outline, offset `2px` from the element. This replaces the browser default.

**R-STA-5.** Focus indicators are shown only on keyboard navigation (`:focus-visible`), not on click/tap.

### 9.3 Active / Pressed States

**R-STA-6.** The active state for buttons and clickable elements is a further darkening: background shifts to `ink-heading` (darkest value), text to `paper`.

**R-STA-7.** Active state is instantaneous (no transition delay).

### 9.4 Disabled States

**R-STA-8.** Disabled elements use `ink-tertiary` for text, `rule` for borders, `wash` for backgrounds. Cursor: `not-allowed`. Opacity is NOT reduced — that's a web convention. Instead, the muted color palette signals "this is inactive" in a print-compatible way.

### 9.5 Transitions and Motion

**R-STA-9.** The default is no motion. The only permitted animations are:

1. Navigation drawer slide (`200ms` ease-out).
2. Modal overlay fade (`150ms` ease).
3. Toast entry/exit (`200ms` ease).
4. Toggle switch thumb slide (`120ms` ease).
5. Accordion chevron rotation (`150ms` ease).
6. Loading bar animation (continuous).
7. Skeleton shimmer (continuous).
8. Search input expansion (`200ms` ease).

No other animations are permitted. No scroll-triggered animations, no parallax, no element entrance animations, no micro-interactions, no page transitions.

**R-STA-10.** All motion respects `prefers-reduced-motion`. When reduced motion is preferred, all animations are disabled. Elements appear/disappear instantly.

### 9.6 Scroll Behavior

**R-STA-11.** Scroll is natural (no smooth-scrolling override on the page). Anchor link clicks use `scroll-behavior: smooth` on targeted scroll only.

**R-STA-12.** No scroll-linked effects. No parallax. No elements that change opacity, position, or size based on scroll position. The page is static, like paper.

**R-STA-13.** The folio bar (Section 7.2) is sticky at the top. The navigation bar (Section 8.1) is also sticky, below the breaking news banner if present. These are the only sticky elements.

---

## 10. Responsive Behavior

### 10.1 Column Collapse Rules

**R-RES-1.** At each breakpoint, content reflows into fewer columns. The order of collapse:
— 6-column → 4-column: sidebar items move below main content. 3+3 splits become 4+full-width-below.
— 4-column → 2-column: secondary stories move below primary. Lead story goes full width.
— 2-column → 1-column: everything stacks. Column rules disappear. Typographic hierarchy alone carries the structure.

**R-RES-2.** Images scale proportionally with their column span. A 3-column image on desktop becomes a 2-column image on tablet, then full-width on mobile. They never overflow or get cropped by layout changes.

**R-RES-3.** The type scale does NOT change between breakpoints, except:
— Display 1 (56px) reduces to `2.5rem` (40px) on mobile.
— Display 2 (40px) reduces to `2rem` (32px) on mobile.
— All other sizes remain constant.

**R-RES-4.** Column rules are visible on tablet and desktop only. On mobile, horizontal section rules remain as the sole content separators.

**R-RES-5.** The masthead name size reduces on mobile (see Section 7.1). The folio bar text truncates the newspaper name to initials on very narrow screens (<375px).

### 10.2 Touch Targets

**R-RES-6.** Every interactive element (button, link, checkbox, radio, tab, pagination item, accordion header, dropdown item) has a minimum touch target of `44px × 44px`. If the visual element is smaller (e.g., a checkbox is `20px`), invisible padding extends the touchable area.

---

## 11. Iconography

**R-ICO-1.** Icons are used minimally. The newspaper relies on words, not symbols. Icons are permitted for: search (magnifying glass), close (X), menu (hamburger), user (person silhouette), share (arrow-out), external link (arrow-top-right), chevrons for navigation (< >), sort indicators, and standard form icons (calendar, upload, eye for password toggle).

**R-ICO-2.** Icon style: outline/stroke style, `1.5px` stroke weight, `ink-secondary` color by default. Never filled. Never multi-color.

**R-ICO-3.** Icon sizes: `16px` (inline with text), `20px` (in buttons and inputs), `24px` (standalone/navigation).

**R-ICO-4.** No emoji. No illustration icons. No brand-colored social icons. If social platforms are linked, they are text links, not icon buttons.

---

## 12. Accessibility Requirements

**R-ACC-1.** All text meets WCAG 2.1 AA contrast minimums against its background. The defined palette satisfies this: `ink` on `paper` = ~15:1, `ink-secondary` on `paper` = ~5.5:1, `ink-tertiary` on `paper` = ~3.8:1 (used only for non-essential decorative text, never actionable content).

**R-ACC-2.** Interactive elements are reachable and operable by keyboard. Tab order follows visual reading order (left to right, top to bottom within the grid).

**R-ACC-3.** Focus indicators are always visible on keyboard navigation (see R-STA-4).

**R-ACC-4.** All images have descriptive alt text. Decorative images (e.g., section ornaments) have empty alt attributes.

**R-ACC-5.** Semantic HTML is used throughout. Headlines use `<h1>` through `<h6>` in order. Articles use `<article>`. Navigation uses `<nav>`. Sections use `<section>` with aria-labels.

**R-ACC-6.** All motion respects `prefers-reduced-motion` (see R-STA-10).

---

## Appendix A: What This System Explicitly Prohibits

For absolute clarity, the following are banned from the design system. If a component or design decision would introduce any of these, it violates the system.

1. **Box shadows** — anywhere, on anything.
2. **Gradients** — backgrounds, text, borders, anything.
3. **Border radius > 0** — except radio buttons and toggle switches.
4. **Background images or patterns** — the paper tone is a flat color.
5. **Colored backgrounds** on interactive elements (except accent for destructive/breaking).
6. **Underlined text** — except link hover indicators.
7. **Bold text in body paragraphs** — italic only for emphasis.
8. **Bullet points in article content** — em dashes or numerals instead.
9. **Emoji** — anywhere.
10. **Scroll-linked animations** — parallax, fade-in-on-scroll, sticky-then-fixed transitions.
11. **Decorative animations** — micro-interactions, bounces, wiggles, attention-seeking motion.
12. **Card-based layouts** — except the edition archive grid.
13. **Floating action buttons**.
14. **Bottom navigation bars** (mobile) — the newspaper metaphor doesn't support fixed bottom nav.
15. **Full-bleed content** — everything respects the page margins.
16. **Bright or saturated colors** — the palette is muted and warm.
17. **Custom scrollbars** — use the OS default.
18. **Multi-colored theme** — the system is monochromatic (ink/paper) with a single accent.

---

## Appendix B: Component Checklist

Every UI component that could appear on the platform, with its specification location:

| Component | Section |
| --- | --- |
| Masthead | 7.1 |
| Folio Bar | 7.2 |
| Kicker / Eyebrow | 7.3 |
| Headlines (all levels) | 3.2, 7.4 |
| Deck | 7.5 |
| Byline | 7.6 |
| Dateline | 7.7 |
| Body Text | 3.2, 7.8 |
| Drop Cap | 7.9 |
| Pull Quote | 7.10 |
| Caption | 7.11 |
| Photo Credit | 7.12 |
| Images | 7.13 |
| Section Header | 7.14 |
| Sidebar / Inset | 7.15 |
| Fact Box | 7.16 |
| Brief | 7.17 |
| Teaser / Refer | 7.18 |
| Correction | 7.19 |
| Breaking Banner | 7.20 |
| Data Table (article) | 7.21 |
| Comics Panel | 7.22 |
| Puzzle Container | 7.23 |
| Navigation Bar | 8.1 |
| Mobile Drawer | 8.2 |
| Footer | 8.3 |
| Button (all variants) | 8.4 |
| Links | 8.5 |
| Text Input | 8.6 |
| Textarea | 8.7 |
| Select / Dropdown | 8.8 |
| Checkbox | 8.9 |
| Radio Button | 8.10 |
| Toggle Switch | 8.11 |
| Search Input | 8.12 |
| Tabs | 8.13 |
| Pagination | 8.14 |
| Modal | 8.15 |
| Toast | 8.16 |
| Tooltip | 8.17 |
| Dropdown Menu | 8.18 |
| Breadcrumb | 8.19 |
| Badge / Tag | 8.20 |
| Avatar | 8.21 |
| Card (edition only) | 8.22 |
| Accordion | 8.23 |
| Progress Bar | 8.24 |
| Loading | 8.25 |
| Empty State | 8.26 |
| Error State | 8.27 |
| Alert / Banner | 8.28 |
| Chip / Filter | 8.29 |
| Stepper | 8.30 |
| Date Picker | 8.31 |
| Slider / Range | 8.32 |
| File Upload | 8.33 |
| Data Table (app) | 8.34 |
| Lists | 8.35 |
| Skeleton Loader | 8.36 |
| Column Rules | 6.1, 6.2 |
| Horizontal Rules | 6.1, 6.2 |
| Icons | 11 |