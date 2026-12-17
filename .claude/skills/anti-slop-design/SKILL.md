---
name: anti-slop-design
description: Method, references, and scripts for distinctive, brief-driven visual and UX design that avoids generic AI output (default fonts, purple gradients, template layouts, filler copy). Use when designing or critiquing a landing page, app screen, brand direction, design system, deck, email, or data visualization, and whenever someone says the output "looks like AI" or "looks generic".
---

# Anti-Slop Design

Generic AI design isn't ugly. It's _average_: the most common answer, with no
reason behind any choice. This skill replaces defaults with decisions.

The core loop is **brief → three directions → system → build → verify → log**.
The `creative-director` agent (`.claude/agents/creative-director.md`) runs this
loop end to end. Any agent can use the pieces on their own.

## References

Read only what the task needs.

| File                             | Use it to                                                                                       |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `references/slop-blacklist.md`   | Check what's banned as a default: color, type, layout, components, copy, imagery, motion.       |
| `references/direction-engine.md` | Generate three distinct directions from reference domains outside software, with a fixed card.  |
| `references/craft-playbook.md`   | Apply expert craft: type scales, OKLCH palettes, grids, motion, copy, and per-discipline modes. |
| `references/critique-rubric.md`  | Score work on 10 dimensions, run the four named tests, and decide whether it ships.             |

## Scripts

No dependencies beyond Node 18+. `shoot.mjs` uses Playwright if it's already
installed and tells you what to do if it isn't.

```bash
# Scan source for slop patterns. Exit code 1 with --strict when the index is high.
node .claude/skills/anti-slop-design/scripts/slop-scan.mjs [paths...] [--json] [--strict]

# Screenshot a running page at 390px (mobile) and 1440px (desktop).
node .claude/skills/anti-slop-design/scripts/shoot.mjs http://localhost:3000 [outDir]
```

To waive a finding on purpose, put `slop-ok: <reason>` in a comment on the same
line or the line above. The reason is the written defense the blacklist asks
for; the scanner lists waivers so reviewers can check them.

## Ten-second version

When there's no time for the full loop, at minimum:

1. Write one sentence on who this is for and what they must do.
2. Choose a typeface pairing that isn't on the overused list, and say why it fits.
3. Build the palette from a real-world source (a material, a place, an object),
   not from a framework's default palette.
4. Give the page one signature move and one dominant element per screen.
5. Rewrite every headline without the banned phrases.
6. Run `slop-scan.mjs` on what you changed.

## Cross-project memory

`docs/design/DIRECTIONS_LOG.md` records each shipped direction's reference
domain, type pairing, accent hue, and signature move. Read it before proposing
directions and append to it after shipping, so the portfolio doesn't converge
on one house look by accident. Copy this skill and the log template into other
repos to share the method; keep one log per product.
