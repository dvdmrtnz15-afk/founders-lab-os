# Direction Engine

Models produce generic design because they sample from other software. Expert
designers borrow from the rest of the visual world, then translate. This file
gives the agent that habit in a repeatable form.

## Rules for three directions

1. Each direction starts from a **different reference domain** below, or a
   better one you name. A domain is a source of ideas, not a costume: take its
   logic (how it orders information, why it uses its colors), not its clip art.
2. The three directions must differ on at least **four** of these six axes:
   concept, type genre (serif, grotesque, mono, display, slab), palette value
   (light, dark, mid), palette temperature (warm, cool, neutral), layout grammar
   (editorial, modular, linear, poster, ledger), and density (airy, standard,
   dense).
3. At least one direction should feel slightly too bold for the brief. Clients
   pull back from bold; they rarely push forward from safe.
4. Check `docs/design/DIRECTIONS_LOG.md` and don't reuse a domain, type
   pairing, or accent hue (within about 20° of hue) that another product in
   the portfolio already shipped.
5. Map each domain back to the brief in one sentence. If you can't, pick
   another domain.

## Reference domains

Each entry lists what to borrow. Mix within a direction only if the result
still has one clear idea.

### Information and wayfinding

- **Transit signage** (Swiss railways, the NYC subway manual, airport signs):
  color-coded lines that mean something, big numerals, strict pictograms, a
  grotesque at heavy weight, and information hierarchy readable at speed.
- **Aviation and nautical charts**: hairline rules, coordinates as decoration
  that is also data, muted blues and magentas, and dense annotated labels.
- **Railway and bus timetables**: tabular figures, column rhythm, and
  highlighted rows as state.
- **Topographic and geological maps**: contour lines, layered earth tones, and
  legends that teach the system.
- **Weather and meteorology**: isobar curves, scale bars, and color ramps with
  real meaning (temperature, pressure).

### Print and editorial

- **Newspaper broadsheets**: column grids, rules, datelines, a serif headline
  with a tight leading, and kicker labels.
- **Literary quarterlies and university presses**: generous margins, old-style
  figures, a single-color accent, and footnotes as features.
- **Field guides and botanical plates**: specimen layouts, Latin labels, plate
  numbers, and illustrations with leader lines.
- **Encyclopedia and dictionary entries**: headwords, pronunciation keys,
  numbered senses, and cross-references.
- **Zines and photocopy culture**: misregistration, a two-color print look,
  hand-cut edges, and stamped type.
- **Swiss/International Style posters**: asymmetric grids, flush-left rag,
  huge type contrast, and photography in tension with type.

### Packaging and objects

- **Pharmacy and prescription labels**: strict information zones, warning
  colors that carry meaning, condensed type, and dosage-style numerals.
- **Seed packets and agricultural labels**: illustrated hero, practical data
  panel, and a warm uncoated-paper palette.
- **Record sleeves** (Blue Note, ECM, Factory): bold type crops, one photo,
  spot color, and a catalog number as identity.
- **Penguin paperbacks and book spines**: color-coded series, horizontal bands,
  and a centered serif title.
- **Matchbooks and hotel ephemera**: tight compositions, ornamental borders,
  and two inks.
- **Industrial safety and hazard marking**: diagonal stripes, ISO colors, and
  ruthless clarity.
- **Luggage tags, tickets, and stubs**: perforations, punched holes, serial
  numbers, and a tear-off structure that implies a step-by-step flow.

### Instruments and interfaces outside software

- **Lab equipment and test instruments**: readouts, units always shown,
  calibration marks, and monospace values.
- **Analog audio gear** (mixers, synths, tape decks): knobs and sliders as
  metaphors for control, engraved labels, and VU meters.
- **Cockpit and control rooms**: alert priority colors (red, amber, cyan),
  grouped controls, and dark, low-glare surfaces.
- **Financial ledgers and receipts**: double rules, tabular figures, running
  totals, and stamps for verified states.
- **Scientific papers and lab notebooks**: figure numbering, captions,
  gridded paper, and annotations in the margin.

### Places and materials

- **A specific city's material palette** (Lisbon tile, Marrakech plaster,
  Tokyo night signage, Brutalist concrete, Scandinavian pine): sample real
  colors and textures from it.
- **Museums and gallery wall text**: quiet, precise labels, lots of air, and
  one object per wall.
- **Sports kits and team graphics**: numbers as hero, stripes, crests, and
  bold condensed type.
- **Workwear and utility** (Carhartt, mil-spec, hi-vis): stitched labels,
  utilitarian type, and color for function.
- **Hand-painted shop signs and menu boards**: chalk or enamel lettering,
  prices as display, and lived-in warmth.

### Culture and movements

- **Bauhaus and constructivism**: primary shapes, diagonal tension, and red
  with black.
- **1970s corporate identity** (manuals for NASA, Lufthansa, British Rail):
  systematic grids, a precise logo usage spec, and confident flat color.
- **Memphis and postmodernism**: clashing pattern and play, used with restraint.
- **Japanese editorial and packaging**: vertical rhythm, extreme negative
  space, and small precise type next to big image.
- **Brutalist web and early net art**: raw HTML honesty, system fonts used on
  purpose, and visible structure.

## Direction card

Fill in every field. A direction missing its refusal or its signature move
isn't finished.

```md
### Direction <letter>: <Name>

**Concept:** one sentence that a stranger would understand.
**Reference domain:** <domain>, and what exactly we borrow from it.
**Why it fits the brief:** one sentence tied to audience, job, or emotion.

**Type**

- Display: <family>, <weights>, and why.
- Text: <family>, <weights>, and why.
- Utility or mono (optional): <family>.
- Fallback stack: <stack>.
- Scale: ratio <n> from base <px>, because <reason>.

**Palette** (hex, role, and where it's used)

- Ground: #…… page and large surfaces
- Ink: #…… body text (contrast against ground: n:1)
- Accent: #…… one meaning only: <meaning>
- Signal: #…… status (success, warning, error) if needed
- Support: #…… rules, borders, secondary surfaces
- Source: the real-world material or place these were sampled from.

**Layout grammar:** grid, alignment, density, and what dominates each screen.
**Signature move:** the one ownable device, and where it appears.
**Motion principle:** one rule (for example "things settle like paper; 180ms,
no bounce") and what never moves.
**Voice sample:** a real headline, subhead, and primary CTA label.
**Refuses:** three defaults this direction rejects on purpose.
**Risk:** what could go wrong, and how to check it.
```

## Worked example

Brief: a budgeting app for freelancers with uneven income. They open it on a
phone when a payment lands, anxious about tax. Emotion: calm, in control.
Category cliché: mint-green fintech with rounded cards, confetti, and a donut
chart.

- **Direction A: Pay Envelope.** Domain: 1950s pay envelopes and bank
  passbooks. Each payment is "split into envelopes" (tax, rent, buffer, you) on
  a cream ground with a stamped rubber-red accent, Newsreader for headings,
  and IBM Plex Mono figures. Signature: a perforated tear line that animates
  when a payment is split. Refuses: donut charts, confetti, and mint green.
- **Direction B: Weather Report.** Domain: meteorology. Income is weather: a
  forecast of the next 90 days as an isobar-style band, cool slate ground,
  a single warm "sun" accent for safe-to-spend, and Familjen Grotesk with
  tabular figures. Signature: the forecast band on every screen. Refuses: KPI
  tiles, red-for-everything alerts, and gamification.
- **Direction C: Ledger Night.** Domain: an accountant's green-shaded desk
  lamp and ledger. A dark low-glare green-black ground, brass accent, and
  Source Serif 4 with old-style figures. Signature: double-ruled running
  totals. Refuses: pure black, neon, and glass cards.

Recommendation: A, because the envelope metaphor directly answers "how much of
this payment is actually mine?", which is the job, and the stamped split is a
moment worth sharing.
