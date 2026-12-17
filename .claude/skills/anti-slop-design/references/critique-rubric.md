# Critique Rubric

Score each dimension from 1 to 5 using the screenshots, not the code. Write
one line of evidence per score.

**Ship bar:** no dimension below 3, and Specificity, Hierarchy, and Signature
at 4 or higher. Anything lower gets another pass, and the report names what
changed between passes.

| Dimension   | 1 (generic)                               | 3 (competent)                       | 5 (authored)                                                      |
| ----------- | ----------------------------------------- | ----------------------------------- | ----------------------------------------------------------------- |
| Specificity | Could be any product in any category      | Fits the category                   | Could only be this product; every choice traces to the brief      |
| Hierarchy   | Everything has equal weight               | Clear headline, unclear second step | One dominant element; the eye path is obvious                     |
| Typography  | Default face, timid scale, poor measure   | Good face, standard scale           | Pairing with a reason, strong contrast, refined details           |
| Color       | Framework palette, accent everywhere      | Coherent palette, some meaning      | Sampled palette; the accent has one meaning; neutrals have warmth |
| Layout      | Template stack, symmetric, uniform rhythm | Tidy grid                           | Intentional grid with tension and varied rhythm                   |
| Signature   | None                                      | A stylistic flourish                | An ownable device that carries meaning                            |
| Copy        | Banned phrases, category-speak            | Clear but generic                   | Specific outcome in the customer's words; CTAs say what happens   |
| States      | Only the happy path                       | Loading and error exist             | Empty, loading, error, and edge cases are designed and on-voice   |
| Mobile      | Desktop squeezed down                     | Works at 390px                      | Designed for the thumb first; nothing is lost at 360px            |
| Access      | Fails contrast or keyboard                | Passes AA                           | Passes AA, focus is styled, and it works at 200% zoom             |

## The four tests

1. **Logo swap.** Replace the product name with a competitor's. If the design
   still works, it fails Specificity.
2. **Squint.** Blur your eyes or the screenshot. Exactly one thing should win,
   and it should be the right thing.
3. **Thumbnail.** Shrink the screenshot to 200px wide. You should still
   recognize it by its signature move and palette.
4. **Delete.** Remove each decorative element one at a time. If nothing is
   lost, leave it deleted.

## Conversion check

For pages with a business goal, answer these from the first viewport only:

- What is it?
- Who is it for?
- Why should I believe it?
- What do I do next, and what happens when I do?

Any question without an answer in the first viewport is the first fix.

## Critique output format

```txt
Verdict:        ship / one more pass / rethink direction
Scores:         Specificity n, Hierarchy n, Typography n, Color n, Layout n,
                Signature n, Copy n, States n, Mobile n, Access n
Tests:          logo swap pass/fail, squint pass/fail, thumbnail pass/fail,
                delete pass/fail
Top 3 changes:  1. <change>: before → after, and why it matters
                2. ...
                3. ...
Slop findings:  file:line and rule, or "none"
```
