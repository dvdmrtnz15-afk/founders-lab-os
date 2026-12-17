# Craft Playbook

How experts make each decision. Use it after a direction is chosen, to turn
taste into specifics.

## Typography

### Choosing

Pick type for three things in this order: the **reading conditions** (size,
device, light, speed), the **voice** of the product, and the **contrast** with
the category. Write one sentence for each choice.

### Pairings by voice

These families are free (Google Fonts or Fontshare). They are starting points.
Check `docs/design/DIRECTIONS_LOG.md` so the portfolio doesn't reuse one.

| Voice                 | Display                            | Text                       | Utility / figures          |
| --------------------- | ---------------------------------- | -------------------------- | -------------------------- |
| Editorial authority   | Newsreader (display optical size)  | Hanken Grotesk             | IBM Plex Mono              |
| Quiet literary        | Instrument Serif                   | Instrument Sans            | —                          |
| Warm craft            | Fraunces (raise the SOFT axis)     | Commissioner               | —                          |
| Technical precision   | Familjen Grotesk                   | Familjen Grotesk           | Martian Mono               |
| Loud consumer         | Bricolage Grotesque, 700–800, wide | Onest                      | —                          |
| Industrial / utility  | Archivo at width 62–75, 800        | Archivo at width 100       | JetBrains Mono             |
| Luxury without cliché | Bodoni Moda at large optical sizes | Switzer (Fontshare)        | —                          |
| Heritage              | Libre Caslon Display               | Libre Caslon Text          | —                          |
| Kinetic / sport       | Big Shoulders Display              | Chivo                      | Chivo Mono                 |
| Playful, not childish | Unbounded                          | Rethink Sans               | —                          |
| Scholarly             | Source Serif 4 or Literata         | Source Serif 4 or Literata | Fragment Mono              |
| Accessibility first   | Atkinson Hyperlegible Next         | Atkinson Hyperlegible Next | Atkinson Hyperlegible Mono |
| Editorial grotesque   | Schibsted Grotesk                  | Schibsted Grotesk          | Red Hat Mono               |
| Contemporary serif    | Zodiak or Gambetta (Fontshare)     | Host Grotesk               | Azeret Mono                |

A system font stack is a valid choice when speed, native feel, or a brutalist
honesty is the point. Say so.

### Scale

Pick a ratio by density, then let one moment break it:

- 1.125–1.2: dense tools, dashboards, and settings.
- 1.25: most product UI.
- 1.333–1.5: marketing and editorial pages.
- 1.618 or more: posters, hero moments, and decks.

The hero headline may jump outside the scale (for example 3–5× body size).
Contrast between sizes is what reads as designed; a timid scale reads as
default.

Use fluid sizes for display type, for example
`font-size: clamp(2.5rem, 1.6rem + 4.5vw, 6rem)`.

### Details that separate expert from average

- Body text is 16–18px on mobile and 17–20px on desktop for reading pages.
- Measure is 60–72 characters (`max-width: 66ch`).
- Line height is 1.45–1.6 for body and 0.95–1.1 for large display.
- Display sizes get negative tracking (−0.02em to −0.04em); all-caps labels get
  positive tracking (+0.06em to +0.12em).
- Numbers in tables, prices, and timers use `font-variant-numeric:
tabular-nums`. Prose can use `oldstyle-nums` with a serif.
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Use real typographic quotes (’ “ ”), en dashes for ranges, and the
  multiplication sign × for dimensions.
- Use variable-font axes (weight, width, optical size) for hierarchy before
  you reach for a second family.
- Give no more than three weights per page an active role.

## Color

### Method: sample, assign, derive, check

1. **Sample.** Pick a real source that fits the brief: a material (uncoated
   paper, oxidized copper, terracotta), a place (a station at dusk), or an
   object (a 1970s calculator). Pull 5–8 colors from it.
2. **Assign roles.** Ground, ink, one accent, signals, and support. Write down
   what the accent _means_ ("money that is yours to spend"), and use it only
   for that.
3. **Derive in OKLCH.** Keep hue and chroma steady and step lightness for
   ramps. Tint neutrals toward the accent hue or its complement (chroma
   0.005–0.02) so grays have temperature.
4. **Check.** Body text at 4.5:1 or better, large text and UI parts at 3:1, and
   the accent distinguishable for color-blind users (pair it with shape or
   text, never color alone).

### Proportion

Ground covers most of the screen (around 70–85%), ink and support make the
structure, and the accent covers 5–10% at most. If the accent is everywhere,
it means nothing.

### Dark mode

Dark mode isn't inversion. Raise the ground to OKLCH lightness 0.16–0.22
instead of pure black, lower chroma on large surfaces, lighten the accent so
it holds contrast, and replace shadows with lighter surfaces or borders.

### Example token block

```css
:root {
  /* Source: uncoated cream envelope paper + rubber-stamp red */
  --ground: oklch(0.96 0.015 85); /* #F5F0E4 */
  --ground-sunk: oklch(0.92 0.02 85);
  --ink: oklch(0.24 0.02 60); /* #2B241C, 13.9:1 on ground */
  --ink-muted: oklch(0.45 0.02 60);
  --accent: oklch(0.55 0.19 30); /* stamp red: "money set aside" */
  --rule: oklch(0.8 0.02 80);
  --signal-ok: oklch(0.55 0.12 150);
  --signal-warn: oklch(0.72 0.15 75);

  --font-display: "Newsreader", "Iowan Old Style", Georgia, serif;
  --font-text: "Hanken Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1: calc(var(--step-0) * 1.333);
  --step-2: calc(var(--step-1) * 1.333);
  --step-hero: clamp(2.75rem, 1.5rem + 6vw, 6.5rem);

  --ease-settle: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-micro: 140ms;
  --dur-move: 280ms;
}
```

The hex comments are approximate; verify contrast with a checker on the
final values. In Tailwind v4, map these with `@theme` so utilities use the
roles rather than the default palette.

## Layout

- **One dominant element per screen.** It should be 2–4× the visual weight of
  the next element. If you squint and nothing wins, nothing will be read first.
- **Choose a grid with intent.** A 12-column modular grid for products, an
  asymmetric 5/7 split for editorial, a single column with a margin column for
  long reading, a poster grid for campaigns, or a ledger with ruled rows for
  data. State which one you're using.
- **Create tension on purpose.** Asymmetry, a crop that bleeds off the edge,
  an overlap, or an oversized numeral. Calm layouts still need one point of
  tension.
- **Vary the rhythm.** Section spacing should change with the content's
  importance. Use a 4px or 8px base and skip steps for emphasis.
- **Align flush left by default.** Center only for short ceremonial moments.
- **Match density to frequency of use.** Daily tools can be dense; first-visit
  pages need air.
- **Use borders and rules, not just cards.** Hairlines, double rules, and
  dividers make hierarchy without boxing everything.

### Landing pages without the template stack

Order the page by the visitor's questions. Reorder them by how aware the
visitor already is of the problem and the product:

1. What is this, and is it for me? (headline, subhead, real product visual)
2. Does it work? (proof: a real number with a source, a customer quote with
   a full name and context, a live demo)
3. How does it work? (three steps at most, shown with the actual UI)
4. What does it cost, and what's the risk? (price, trial, guarantee, privacy)
5. What do I do now? (one primary action, repeated where the decision happens)

Show the product in the first viewport: a real screenshot, an interactive demo,
or the actual output. An illustration of "the product" is a missed chance.

## Signature moves

A signature move is a single device the user would recognize without the logo.
Some examples, to adapt rather than copy:

- A running total or ledger rule that persists across screens.
- Oversized numerals as the main visual (prices, steps, scores).
- A perforated or torn edge that marks a step being completed.
- A margin column with annotations, footnotes, or timestamps.
- A stamp or seal for verified or done states.
- A strict color code where every hue has one meaning (like transit lines).
- A cropped, bleeding display word that continues off the screen.
- Coordinates, serial numbers, or catalog codes as identity.
- A custom underline, highlight, or bracket style for emphasis.
- A distinctive corner treatment (cut, notched, or a single round corner).
- A texture with meaning (graph paper for planning, newsprint for news).
- A consistent photo treatment (duotone, hard flash, a fixed crop ratio).

## Motion

- Pick **one principle** that matches the product's behavior: things settle
  like paper, snap like a switch, flow like liquid, or tick like a counter.
- Motion should explain a change of state (cause and effect), not decorate.
- Durations: 120–200ms for micro-interactions, 240–400ms for layout changes.
  Use custom easing, not `ease-in-out`.
- Stagger only when the order means something.
- Decide what never moves: core numbers, navigation, and anything the user is
  reading.
- Wrap all non-essential motion in `@media (prefers-reduced-motion: no-preference)`.

## Copy

- **Headline:** the specific outcome, in the customer's words. Take phrases
  from reviews, support tickets, and interviews.
- **Subhead:** who it's for and what it replaces, or the mechanism.
- **CTA:** describe what happens next ("See my tax set-aside", "Book a 15-minute
  call"), not "Get started" or "Learn more".
- **Proof:** a number with its source and date, or a named customer with a
  role and company.
- **Errors:** what happened, why, and how to fix it, with no blame.
- **Empty states:** teach the next action and show what success looks like.
- **Voice:** define it as three "this, not that" pairs, for example "plain,
  not folksy", "confident, not loud", "exact, not technical".

Read every line aloud. If a competitor could have written it, rewrite it.

## Imagery

- Prefer the real thing: product screenshots, real customers (with
  permission), real places, and real objects.
- Pick one photo treatment and keep it consistent.
- Illustration needs a style with a point of view (a fixed line weight,
  palette, and perspective), not a generic vector pack.
- Generated images need art direction like a photo shoot: subject, light, lens,
  palette, and crop. Then check hands, text, and faces.

## States

Design every state before calling a screen finished: empty, loading (skeletons
shaped like the final layout), partial, error, success, offline, permission
denied, and the very long name or number that breaks the layout.

## Discipline modes

### Brand and graphic

- Start a mark from the name's story or the product's truth, not a letter in a
  rounded square.
- Design in one color first. Test at 16px (favicon) and at billboard size.
- Define lockups, clear space, minimum size, and misuse examples.
- Posters carry one idea, with extreme scale contrast and a clear entry point.
- Social assets must stop the scroll at thumbnail size: 1080×1350 for feeds,
  1080×1920 for stories, with text inside the platform's safe zones.

### Apps (iOS, Android, web apps)

- Follow platform conventions for navigation, gestures, and system controls
  (Apple's Human Interface Guidelines, Material Design). Express the brand in
  content, color, type, and moments, not in rebuilt system controls.
- Keep primary actions in the thumb zone. Bottom navigation has five items at
  most.
- Support Dynamic Type or font scaling, dark mode, and 44pt / 48dp touch
  targets.
- Use haptics and sound to confirm meaningful actions, never as decoration.
- Optimize the most frequent task to the fewest taps; measure it.

### Websites and landing pages

- Follow the question order above, with one primary action.
- On mobile, keep the primary CTA reachable (sticky or repeated) without
  covering content.
- Performance is design: LCP under 2.5s, subset and self-host fonts with
  `font-display: swap`, and reserve space for images to avoid layout shift.

### Decks

- One idea per slide. The slide title is the takeaway sentence, not a topic
  label.
- Readable in three seconds from the back of the room. Big numbers, short
  labels, and sources in small type.

### Email

- 600px wide, live text rather than images of text, bulletproof (HTML) buttons,
  and a tested dark mode.
- One primary action per email.

### Data visualization

- Use the `dataviz` skill when it's available.
- Label lines directly instead of using a legend where possible. Use tabular
  figures, and use color for meaning, not decoration.
- Start the chart from the question the user is asking, then pick the form.

## Accessibility is part of craft

- Contrast meets WCAG AA at minimum.
- Visible focus styles that match the direction (a thick offset outline in the
  accent works).
- Semantic HTML first; ARIA only to fill gaps.
- Never use color as the only signal.
- Test with keyboard only and with 200% zoom.

## Implementation notes

- Self-hosting fonts (for example with `next/font/local`, or `next/font/google`,
  which downloads at build time) keeps runtime requests off third-party
  servers. Adding a font family follows the repo's approval rules for new
  assets.
- Put tokens in one place and use them everywhere. Raw hex values or
  framework palette classes in components are a smell.
- Keep the signature move as a reusable component so it survives later edits.
