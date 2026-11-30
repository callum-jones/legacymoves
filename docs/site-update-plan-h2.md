# Legacy Moves H2 site update plan

Copy source: `docs/legacy-moves-h2-copy-v4.md` (page structure and all copy).
Design reference: Legacy Moves two-pager v8 (PDF).

Run `git pull` first: local `main` is behind `origin/main`.

## Decisions (confirmed)

- Fellowship page: hide it. Remove from nav and from build output links; keep the file in the repo for now. Fellowship content lives as a section on The Year.
- Caroline Frankum attribution: "CAROLINE FRANKUM · BOARD DIRECTOR & FORMER GLOBAL CEO". Remove "Legacy Moves® · November 2025" (currently in `index.html`, dark quote section).
- From the Room: leave the two lorem ipsum quotes as placeholders.
- Blog: out of scope for this update.

## Sitemap

| Current file | New page | Action |
|---|---|---|
| index.html | Home | Rewrite to V4 |
| who-its-for.html | Who it's for | Rewrite to V4 |
| system-3.html | System 3 | Update copy; nav label "System 3", fix nav link (currently points to the-thinking.html) |
| the-year.html | The Year | Rewrite; add "The year ends. The Fellowship doesn't." section |
| the-fellowship.html | (hidden) | Remove from nav and all internal links |
| (new) the-foundation.html | The Foundation | New page |
| about-sara.html | About Sara | Rewrite as Sara's first-person letter + credentials list + Rob Bullock quote |
| from-the-room.html | From the Room | Intro line ("Sara is the person leaders turn to...") moves here; Rob Bullock moves to About Sara; add two lorem ipsum quotes + Tatyana |
| start-the-conversation.html | Light the first spark | Rename to light-the-first-spark.html, rebuild |

## Global

- Replace all "eight leaders" / "Eight places" language with "one small, hand-picked group". "Leaders" becomes "people" where V4 says so.
- `build.py` DEFAULT_QUOTE: "Intimate by design. One small, hand-picked group, one year together."
- Nav: Who it's for, System 3, The Year, The Foundation, About Sara, From the room. CTA "Light the first spark" (header, mobile nav, footer).
- Home info cards: four cards (Who it's for, System 3, The Year, The Foundation) with V4 copy and CTAs.
- Remove em dashes from copy; follow V4 punctuation.
- Light the first spark: remove £16,000 + VAT and payment options; April 2027 becomes October 2027; contact becomes ignite@legacymoves.com; keep "Travel costs are not included."

## Design updates (match two-pager v8)

1. Two-tone headings using `.text-teal` on the highlighted phrase:
   - What if the [most important work] of your life [hasn't happened yet?]
   - If that's you, [keep reading.]
   - Make the impossible, [inevitable]
   - [One threshold,] two paths
   - It isn't for [everyone]
   - Light the [first spark · October 2027]
   - After that, [it's your choice.]
2. Persona cards (Who it's for): two beige cards side by side, small teal caps label (BUILD FROM WHERE YOU STAND / BUILD SOMETHING NEW), body copy, closing question in italics. Remove the h3 headings and quote lists.
3. Write / Watch / Talk: three columns, large teal numerals, then a white "CHOOSE TWO" card with questions in a 2x2 grid, teal letters a to d.
4. About Sara: letter left, portrait right, legacy quote under the portrait with a teal quote mark, "Sara" signature in the script font at the end of the letter.
5. "The people who come to Legacy Moves® are the ones who can't *not* come." Bold, with "not" in italics.
6. Footer: add "Legacy Moves® is created and led by Sara Milne Rowe · Coaching Impact".

After edits run `python3 build.py` so header and footer partials are reinjected.
