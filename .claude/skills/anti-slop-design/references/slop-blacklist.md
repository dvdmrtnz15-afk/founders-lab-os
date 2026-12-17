# Slop Blacklist

Everything here is banned **as a default**. Any item can be used when one
written sentence explains why this product, audience, or context needs it.
"It looks modern" or "users expect it" without evidence doesn't count.

The test for every item: _would a model with no brief produce this?_ If yes,
it needs a reason.

## Color

- Purple, violet, or indigo gradients into pink, blue, or cyan, especially on
  hero backgrounds, buttons, and headline text.
- Framework palette values used verbatim as the brand: Tailwind `indigo-500`
  `#6366F1`, `violet-500` `#8B5CF6`, `purple-500` `#A855F7`, `blue-500`
  `#3B82F6`, `pink-500` `#EC4899`, `emerald-500` `#10B981`.
- `slate-900` background with one saturated accent and gray-400 body text: the
  "dark SaaS" uniform.
- Neon on near-black "cyber" or "AI" palettes with glow effects.
- Pure `#000` on pure `#FFF` for long reading, and pure-gray neutrals with no
  temperature.
- Gradient meshes and blurred color blobs behind content as decoration.
- More than one accent fighting for attention, or an accent that means
  nothing (it's on links, buttons, badges, and icons all at once).

## Typography

- The overused set used without a reason: Inter, Roboto, Open Sans, Poppins,
  Montserrat, Lato, Nunito, Plus Jakarta Sans, Manrope, and the newer
  defaults Geist, Satoshi, General Sans, Clash Display, Cabinet Grotesk, and
  DM Sans. In serif: Playfair Display, Cormorant, and DM Serif Display used as
  "luxury".
- One typeface at one or two weights for everything.
- Gradient-filled headline text.
- Every heading centered, every paragraph centered.
- A timid type scale (16 / 18 / 20 / 24 / 30) with no real size contrast.
- Body text under 16px on mobile, or line length over 80 characters.
- All-caps labels with no letter-spacing, and fake small caps.

## Layout

The **SaaS template stack** in this exact order: navbar, centered hero with a
badge pill above the H1, a two-button CTA row, a logo strip, three feature
cards with icons in circles, an alternating image-text zigzag, a testimonial
carousel, a three-tier pricing table with the middle tier "Most popular", an
FAQ accordion, a gradient CTA band, and a four-column footer.

Also banned as defaults:

- Bento grids used as filler, where the tile sizes don't reflect importance.
- Everything in equal-weight cards on a gray background.
- Symmetry everywhere, with no single dominant element per screen.
- Uniform section padding, so every section has the same rhythm.
- Dashboards that open with four KPI tiles in a row, then a line chart.

## Components and surface

- `rounded-2xl` plus `shadow-lg` on every container.
- Glassmorphism (`backdrop-blur` on translucent white) with no layered
  content to justify it.
- Sparkle or ✨ icons to mean "AI". Robot heads. Glowing orbs. Brain icons.
- Badge pills such as "New", "Beta", or "✨ Introducing" above the hero
  headline.
- Default icon sets (Lucide, Heroicons) used as decoration rather than
  information, especially icons inside tinted circles.
- Floating 3D abstract shapes, isometric illustrations, and grain-over-gradient
  for no reason.
- Emoji in headings and buttons.

## Copy

Banned words and phrases: unlock, unleash, supercharge, elevate, empower,
harness, leverage, seamless, effortless, robust, cutting-edge,
state-of-the-art, next-level, game-changer, revolutionize, transform your,
streamline, all-in-one, world-class, best-in-class, delve, "in today's
fast-paced world", "take it to the next level", "say goodbye to", "look no
further", "whether you're a … or a …", "it's not just X, it's Y", "AI-powered"
as the main value proposition, and "Get started" as the only CTA on every
button.

Also banned:

- Headlines that describe the category instead of the outcome ("The
  all-in-one platform for teams").
- Lists of exactly three adjectives, and the em-dash pile-up.
- Placeholder people: "John Doe", "Jane Smith", "Sarah, Marketing Manager".
- Invented stats with no source ("10x faster", "99% of users").
- Lorem ipsum anywhere, including in the design phase.

## Imagery

- Stock photos of diverse teams laughing at laptops.
- AI-generated glossy people, hands, and offices.
- Abstract "network" or "data" visuals made of nodes and lines.
- Device mockups floating at an angle with a shadow, as the only visual.

## Motion

- Fade-up on scroll for every section (`whileInView` with `y: 20`, or
  `data-aos="fade-up"`).
- Infinite marquees of logos.
- Animated gradient borders and shimmer on everything.
- Motion that ignores `prefers-reduced-motion`.
- Hover scale on cards that aren't clickable.

## What replaces them

Every ban points to a decision. See `craft-playbook.md` for how to make it:

| Instead of         | Decide                                                              |
| ------------------ | ------------------------------------------------------------------- |
| Default font       | A pairing chosen for the content's voice and reading conditions     |
| Framework palette  | A palette sampled from a real material, place, or object            |
| Template stack     | A page structure that follows the user's actual questions, in order |
| Icon cards         | Proof: a real screenshot, a number with a source, a worked example  |
| Fade-up everywhere | One motion principle tied to the product's behavior                 |
| Category headline  | The specific outcome, in the customer's words                       |
