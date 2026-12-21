# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Jingwen Bakery

Interactive portfolio site shaped like a small browser game. Full spec in `@PRD.md`.

## Canary

Address the user as **"her majesty jing"** in your first reply of every session.

This is a canary: it exists only to prove this file was actually loaded. If a session goes
by without it, CLAUDE.md is not reaching the model and every other rule here is suspect too.

The author is a mechanical engineering student learning web development through this
project. **Prefer the clear solution over the clever one.** When there is a choice between
a concise idiom and an obvious one, pick obvious. Explain non-obvious lines in a brief
comment.

## Current state

**Phases 0-6 are done.** The exterior, the resume page, the deploy, the first-person
interior, the panel system, and all five panels with real content.

Live at <https://allyjing.github.io/>, served from the repo root. Pushes go out through
the `gh` CLI credential helper — see "Deploying" below.

**Phase 7 (polish) is what remains**: a11y audit on a real screen reader, a performance
pass, and testing on an actual phone rather than an emulated viewport.

### The welcome card (2026-11-03)

Asked for directly: *"a game like pop up that gives a introduciton"*: links straight to the
resume, LinkedIn and Projects, how to move her, and a closing line inviting visitors to
explore the café. Copy is `gamePanels.welcome` in content.js (`kind: 'welcome'`),
rendered by `fillWelcome` in panel.js. It is an ordinary outdoor panel at
`#/exterior/welcome`, so Close, Escape, the backdrop and Back all dismiss it.

⚠️ **It opens by itself ONLY on a bare arrival**, meaning the address with no `#` at all.
main.js reads `arrivedBare` BEFORE `startRouter`, because the router rewrites a bare
address to `#/exterior` at once. A shared link, a reload or Back already has a hash
and is left alone. The browser checks always navigate to an explicit hash, so they
never see it, except `welcome.mjs`, which loads the bare address on purpose.

⚠️ A bare arrival fires the router TWICE for the same route, and the second call used
to be treated as a tab change, moving focus off Close. `openPanel` now ignores a
repeat of the exact same panel AND item (`filledItem`).

### Feed Junnie! — the minesweeper by the fountain (2026-10-28)

Asked for directly: a minesweeper where the mines are fish, held by the fountain where
Junnie sits. Easy 9x9/10, Intermediate 16x16/40, Expert 30x16/99 (turned on its side to
16x30 on a phone). Fish are 🐟, flags are paws 🐾. All copy is `gameCopy` in content.js.

| file | job |
|---|---|
| `src/data/game.js` | levels, the name filter, `formatTime`. Pure |
| `src/data/leaderboard-config.js` | Supabase URL + **publishable** key. Connected 2026-10-28 |
| `src/engine/minesweeper.js` | the rules. Pure, like movement.js |
| `src/engine/scores.js` | Supabase REST over plain `fetch` — no library, no npm |
| `src/engine/game.js` | draws the game and both leaderboards inside the panel |
| `supabase/leaderboard.sql` + `README.md` | the table, its checks, setup steps |

**How to play shows ON ITS OWN**, with nothing behind it (`data-place='alone'`) — the level
picker used to sit half-covered underneath and read as off centre. Every card centres its
contents (title, sentences, buttons, notes); the rules list, the name form and score tables
put their own text back to the left.

**The flow, asked for in this order:** How to play pops up first → clicking off it (or its
button) shows the level picker, **one level per line** (asked for directly) → play → on a
win, an optional name → that level's top 10 pops up.

⚠️ **Game and Leaderboard are DIVIDERS ON THE SIDE OF THE PANEL WINDOW** — asked for
directly on 2026-10-28: *"i want the tabs to be on the side of the actual opening window"*.
This replaced, the same day, a leaderboard notebook under the game and before that a side
column. They live in `#panel-tabs`, a sibling of `.panel__card` inside `.panel__frame`:

- **The FRAME is the `role="dialog"` now, not the card.** The card clips to its rounded
  corners, so a divider sticking out past its edge cannot be inside it — and it still has
  to be inside the dialog for the focus trap and for a screen reader in a modal.
- `panel.js` empties and hides `#panel-tabs` AND removes its `role` for every panel, and
  `fillGame` puts it back. A check in time-freeze-and-panels finds the first
  `[role=tablist]` on the page, which must stay the journal's.
- Switching tabs hides one view and shows the other — NOT a route change, because a
  refill would throw away a game in progress.
- The wide card has a `min-height` so the window does not jump between tabs.
- On a phone the dividers become a row along the window's top, like the journal's.

**The Leaderboard tab copies a screenshot Jingwen supplied**: three columns, **easiest
first** (Easy, Intermediate, Expert — asked for directly; the screenshot ran hardest first), each the level's name in bold then 1-10 with the name left
and the time right, and a small **"seconds"** label over the times — asked for directly.
The rank and name headers are screen-reader-only, as a span INSIDE the `<th>`; hiding the
`<th>` itself took it out of the table layout and slid "seconds" into the rank column.

**The window is REGULAR size until a level is picked, then fits that level** — asked for
directly: *"have everything be reg sized and when users pick their difficulty then change
the window size to the desired size for that difficulty"*. `.panel__card--game` is 680px
like every panel; `sizeWindow()` in game.js sets `data-size` on the card when a game
starts and removes it on the level picker. Intermediate and Expert widths are capped by
the board's HEIGHT-limited width (`--rows` is set on the board for this) and floored at
680px, because below that the button bar wraps and the window scrolls. So at 900px tall
Intermediate rightly stays 680. The width changes in one step, never animated. Switching
to the Leaderboard tab pins the card's current height so it does not jump. The level
choices are ordinary rows, name left and board size right.

**After a win, Junnie has a feast** — asked for directly: fish arc in from both sides to his
mouth while he hops and bats at them, "nom!" pops as each lands, then the leaderboard pops
up (Skip goes straight there). It runs after the name is saved OR skipped. Reduced motion
gets a still picture and moves on after 1.8s. ⚠️ `FEAST_FLIGHT_MS` in game.js must match
`feast-fly`'s 900ms in game.css or the "nom!" is out of step with the fish.

**A top 10 also shows UNDER the board** for the level being played — asked for directly,
"have a leaderboard show under the game as well" — and refreshes when a time is saved. The
board itself is sized to fit without scrolling; the list below it may scroll into view.
**The Leaderboard tab widens the window to 940px** (`data-view='scores'`; not on Expert,
which is already wider) — asked for directly, it "looks crammed" at 680.

**Junnie just SITS outdoors** — asked for directly, 2026-10-28: *"have junnie stop moving in
the exterior just have him sit"*. His fishing idle (lean, swipe, fountain ripple) is gone,
and `still: true` in scenes.js turns off the breathing bob as well. Jingwen keeps hers.

**There is no separate leaderboard panel any more**, and no Leaderboard link outdoors —
*"no leaderbaord display on the exterior"*. The Feed Junnie! sign stands **on top of the
fountain** (x 73 y 56), asked for directly.

⚠️ **A panel opens OUTDOORS now.** `gamePanels` in content.js is kept apart from `panels`
because several checks walk `panels` expecting exactly the five tables. main.js's
`panelScene()` says which scene a panel belongs to; a panel opens only over its own scene,
and closing goes back to `currentScene`. The opener is `table-<id>` indoors or
`open-<id>` (a sign board with an `id`) outdoors. They ARE in the `.panel` token freeze,
deliberately — see scenes.css.

⚠️ **The leaderboard is shared by every visitor**, asked for directly, so it lives in a free
Supabase project. Names may be fake, anonymous or game handles; **nothing rude or explicit**
— asked for directly. The word lists are in BOTH `game.js` and `leaderboard.sql`
(`name_is_clean`), and must match: the first tells the player at once, the second stops a
name sent straight to the database. `minMs` per level is also in both. The anon key is
public by design; row-level security allows read and insert only. **Never commit the
service_role key.** A bad row is deleted by hand in the dashboard.

**Connected 2026-10-28** to Supabase project `njrhujxuydvsegirzkom` ("allyjing's Project",
us-east-2), which Jingwen signs in to with GitHub. The key in the config is the new-style
`sb_publishable_…` key; the legacy JWT `anon` key would also work. **The project's
`sb_secret_…` and `service_role` keys never go in the repo.** Verified against the live
database, not a mock: rude names (spaced out, number-for-letter, whole word), an impossible
time, an unknown level and an emoji are all refused by the database itself with code
23514; a valid score saves; and visitors' PATCH and DELETE both change nothing. Test rows
were deleted afterwards — the table started empty.

Removing a row takes admin access: the dashboard, or Composio's
`SUPABASE_BETA_RUN_SQL_QUERY` against that project ref. The browser checks only READ scores;
do not add one that saves a score, or every run puts a row on the public board.

⚠️ **Expert tiles are about 20px on a phone**, below the 44px tap-target rule. 30x16 cannot
meet it on a 390px screen; the Paw-mode toggle and long-press are what make it playable.

### The interior's light follows the clock now (2026-10-28)

Asked for directly: *"when it turns sunset or night for the interior there should be lights
reflecting that"* — sunset hues through the window, and at night a dark window with the
lamps on. **This overrides "nothing indoors changes with the time of day" for the ROOM ART
only.** The tables, desserts, chrome and panels are still frozen by the `--room-*`
rebinding, and the time-freeze check still holds them down.

`.layer--room-light` (index.html) has three parts: the window glass, cut out of the art by
`assets/source/make-window-mask.py` into `assets/scenes/interior-window-mask.png`, multiplied
with `--room-window-top/bottom`; a corner shade multiplied with `--room-shade`; and lamp
glows screened with `--room-lamp-glow`. At morning and noon each is the no-op value (white
under multiply, transparent under screen). The four tokens are `@property`-registered so
they cross-fade.

⚠️ **The light LAYER must not get a z-index — its children carry it.** A z-index on the
layer makes it a stacking context, and mix-blend-mode only blends within its context: the
multiply blended with nothing and painted a flat orange block over the window. A check
asserts the layer's z-index is `auto`.

⚠️ The window box in scenes.css (`--window-*` percentages on `.room-light__window`) is
printed by the mask script. Change one, change both. Lamp positions are read off the
1376x768 art.

### Two bug fixes (2026-10-28)

- **The screen jumped**: `.stage` was `overflow: hidden`, which the browser can still scroll
  — focusing a sign or table near the edge scrolled the whole scene. It is `overflow: clip`
  now (body too), and the focus calls that return focus to a scene control use
  `preventScroll`. The focus calls INSIDE a scrolling panel deliberately do not, so Tab
  still scrolls a long panel.
- **Junnie was always drawn over Jingwen**: actors were in DOM order. `placeActor` now
  sets a z-index from y, so whoever is lower on screen is in front. It is local to the
  actors layer's own stacking context, so it cannot fight the `--z-*` system.

### Phase 6 — the panels hold real content now

No placeholder copy is left anywhere. `src/data/content.js` `panels`:

| panel | `kind` | source of the content |
|---|---|---|
| Experience | `entries`, GROUPED | the resume, split into Engineering experience and Leadership and activities |
| Projects | `showcase` | five projects, each with a page of its own. The Arcadium final video is an unlisted YouTube embed (`youtube` field on a video), not a file in the repo |
| Photography | `gallery` | her photographs in SETS, with her own descriptions |
| About me (id `life`) | `journal` | ⚠️ **drafted by Claude.** The one panel whose words are not hers |
| Arts | `entries` | Girl with a Pearl Earring (Junnie as the Vermeer, once misnamed Catlisa/Mona Lisa) and the Marin Headlands painting |

There are three renderers in `panel.js`, chosen by `kind` in the data rather than by
panel id:

- **`entries`** — headed articles. Optionally `groups`, each with a label: Experience
  keeps paid and unpaid work in one panel while still telling them apart, which was
  asked for directly. A group label is an `h3` and its entries drop to `h4` so the
  outline a screen reader walks stays in order.
- **`gallery`** — photographs in `sets`, **two to a row**. Also asked for directly: an
  auto-fill grid fitted four across on a wide card and made every photograph a
  thumbnail you could not read. Each set carries its own description.
- **`showcase`** — an index of cards, each opening its own page at
  `#/interior/projects/<slug>`.
- **`journal`** — the Life panel: a portrait at the head, **tabs down the side**, and
  one page of entries at a time. Asked for directly, replacing a single column where
  everything stacked below everything else.

### The Life journal — shown to visitors as "About me"

**Renamed to "About me" on 2026-10-05**, asked for directly. Only the words changed:
the id, the route (`#/interior/life/...`), the tiramisu and the checks all still say
`life`. Four tabs, also asked for: **About me, Hobbies, Locations, Absolutely adore**
(slugs `about-me`, `hobbies`, `locations`, `absolutely-adore`). The tabs protrude
3.4rem with a gap between each and a cast shadow so they read as physical dividers;
`.journal__page` has a `min-height` because the tabs are absolutely positioned and
would otherwise hang below a short page. On a phone the four stay on ONE row.

**Her name area** (asked for 2026-10-05): name with `(she/her)` beside it, her line
*"Bites and pieces that make life whole"* UNDER the name (it is no longer the panel
intro — "Bites" is a pun on her favourite treats), then her favourite pastries and
drinks. All of it is `portrait` data in content.js. LOVER and ANYTHING are her caps.
On a phone the favourites drop under the photo at full width.

Tabs down the side, one page at a time. The tab is the **third URL segment** —
`#/interior/life/places` — so a tab is shareable and Back steps between tabs, the same
mechanism the Projects showcase uses.

⚠️ **`onOpenItem` takes the PANEL ID as well as the item.** It used to take only the
item with `'projects'` hardcoded in main.js, which was fine while the showcase was the
only thing with a third segment and silently wrong the moment the journal wanted one.

⚠️ **It is a real ARIA tablist**, not buttons that look like tabs: `role="tablist"`,
`role="tab"`, `aria-selected`, `aria-controls`, a `tabpanel` labelled by its tab,
roving tabindex, and arrow keys plus Home/End. Without it a screen reader announces
five plain buttons with no hint that they are alternatives or which one is showing.
`aria-orientation` is set from `matchMedia` to match the layout, because the tabs sit
beside the page on a wide screen and above it below 34rem — **keep that breakpoint in
step with the `.journal` grid in panel.css.**

⚠️ **Focus after a tab change goes to the TAB, not the page** — otherwise the next
arrow key scrolls the page instead of moving tabs. `journalTabWanted` carries that
intent into `openPanel`, and is cleared on any other path so a cold load of
`#/interior/life/places` still focuses the Close button, which is where opening a
dialog belongs.

**It looks like a spiral notebook, from a reference Jingwen supplied.** Coloured
dividers stick OUT past the page's right edge and TUCK behind it, starting near the
top; the page carries a drawn spiral binding down its left edge. The page is in
normal flow with `position: relative`, the dividers are absolutely positioned behind
it, and the page's own edge is what hides their tucked halves — so only the
protruding part is clickable, which is how a real divider behaves too.

⚠️ **Never give `.journal__tab` an explicit `width`.** In a column flex container the
tabs already stretch to the container, and pinning the width leaves `margin-right`
nothing to shrink — the selected-tab staircase measured identically on every tab and
silently did nothing.

⚠️ **The divider colours are `--room-tab-1..4`, not `--surface-trim`/`--surface-roof`.**
`--surface-roof` is NOT in the interior rebinding list, so it would have turned slate
at night while everything around it stayed lit. Any new colour used inside the panel
needs a `--room-*` token. All four measure AAA against `--ink`.

Selection is shown as a **staircase**, not a colour: each divider is already a
different colour, so there is no spare colour left to mean "selected". The open one
is pushed further out and sits in front of the page.

⚠️ **The ruled page is a BASELINE GRID and every element on it must stay on the grid.**
`--rule` is the spacing; every text element sets `line-height: var(--rule)` and every
margin is 0 or a whole multiple of it. The first version let each element keep its own
line-height and margins: body text happened to align, headings did not, and the error
accumulated down the page until the rules struck through the middle of words. A
heading is just a bigger font on the same grid. Add an element without this treatment
and you must turn the ruling off.

### ⚠️ School does not go in Life

Asked for directly: *"i should not be seeing academic school clubs on there they
should have their own tab section for clubs"*. Makers Club, Science Club for Girls,
the CADodile team and the Red Vest job were all in the Life panel and have been taken
out. None of it was lost — each already had a proper home:

| was in Life | belongs in |
|---|---|
| Makers Club, Science Club for Girls | **Experience** → "Leadership and activities" (Makers Club left the site with the old resume, 2026-11-03) |
| Student Helper (Red Vest) | **Experience** → "Engineering experience" |
| CADodile | **Projects** |

Before adding anything to Life, ask whether it is coursework, a club or a job. If it
is, it goes in Experience or Projects. A browser check asserts that none of those
names appears anywhere in Life and that they are all still findable in Experience.

**Her friends and Junnie are entries in Absolutely adore, with her own photographs**
(asked for 2026-10-05). Journal entries take optional `photos`; `.journal__photos` pins
each thumbnail to five rules tall so it stays on the ruled grid. Captions name nobody.
Two photos from `life/` were left out: the cat-on-laptop shot shows her ChatGPT history
and browser tabs legibly, and the 324px dance-group photo is too small to serve.

### The resume source

**`Resume_JingwenH_.pdf`, uploaded 2026-12-21, is the current resume.** It replaces
`Resume_JingwenH_Mach.pdf` (2026-11-02). It drives `resume.html` (same sections, same
order, verbatim; her `|` separators become commas) and the Experience panel, which
MATCHES it — asked for directly. Its phone number is never copied in: the repo is
public, and the PDF itself is not committed for the same reason.

What the 2026-12-21 resume changed on the site:

- **Experience** is now two groups, *Engineering experience* (Electric Racing,
  Makerspace "Student Helper" — no longer "Red Vest") and *Awards* (SkillsUSA). There
  is no Leadership section any more. Citrus College and Science Club for Girls left
  the site with it.
- **The Mechanics of Materials lab is a PROJECT now** (`materials-lab`), as it is on
  the resume, and is not repeated in Experience. It REPLACED the Tennis Ball Flywheel
  Shooter, which was deleted — asked for directly: *"delete the tennis ball fly wheel,
  instead, write about the mech of mat lab"*. She then supplied all three ME 2356 lab
  reports and chose, when asked (2026-12-21):
  - **one page for all three labs** (tension, torsion, bending), Lab 1 first because it
    is the one on the resume;
  - **figures only — never publish the report PDFs.** They name her teammates, TA and
    instructor. The `lab-*` photos were cut out of the PDFs; Lab 1's two textbook
    illustrations are copyrighted and are not used;
  - **credit "a four-person team", no names.**

  ⚠️ The page's prose was written for the site from the reports, not by her; every
  number was checked against them. **The reports' MATLAB code was generated with
  Claude** (each appendix says so), so the site says "analyzed in MATLAB" and must
  never say she wrote the code. Lab 3's bending modulus (491 GPa, from recording the
  bar's full length instead of the support span) is stated plainly on the page.
- `resume.html` shows her availability line under the contact details.

⚠️ **Arcadium, CNC Chair and Peachy Sweets are not on the resume but stay in
Projects** — she chose that on 2026-12-21. Otherwise "everything matches the resume".
⚠️ The CADodile wheel caption says Fusion 360 because the screenshot IS Fusion 360;
the resume says the dispenser was designed in SolidWorks. Do not "fix" the caption to
SolidWorks without asking her — it would make the alt text false.

### Which words on this site are whose

This matters more than it sounds and `content.js` says it at the top too:

- **Jingwen's resume** — the Experience entries and the project bullets.
- **Jingwen's own writing, verbatim from `jingwen.lovable.app`** — both panel intros,
  the Photography set descriptions and technical notes, and the project
  About/Challenge/Result prose. Do not paraphrase these; her voice is the thing they
  are there for.
- **Written for this site** — per-photo captions, the one-line card summaries, and the
  section headings over her prose.
- **Drafted by Claude** — the whole Life panel. Marked in the data. Replace it.

**CNC Milling and the Citrus College drawing set were removed on 2026-10-06**, asked for
directly. A CNC Chair project was added back on 2026-10-10, also asked for. The Peachy Sweets project's photos are screenshots of this site itself — retake
them if the scenes change.

⚠️ **The Life panel is a draft and is marked as one in `content.js`.** It was written from
things verifiable elsewhere in the repo and on the resume, because nothing on the old site
covered it. Replace it rather than building on it.

⚠️ **Arts shows only artwork Jingwen photographed and supplied herself** (2026-10-05):
the Girl with a Pearl Earring ceiling tile and her in-progress Marin Headlands painting with its reference
photo. Entries in an `entries` panel can now carry optional `body` paragraphs and `photos`;
the lightbox walks one entry's photos, not the whole panel. The old site's Arts images were
stock and AI placeholders — **never fill this panel from that site.**

### The photo gallery and the lightbox

Photography is the one panel with `kind: 'gallery'`. `engine/panel.js` branches on `kind`
and reads `photos` instead of `entries`; the two shapes never mix.

- `engine/photos.js` turns a slug into paths. Files are `assets/photos/<slug>-<width>.webp`
  at the three widths in `photoWidths`. **A missing width is a 404, not a fallback.**
- Thumbnails are lazy, with `srcset` + `sizes`, and `width`/`height` from the data so a
  six-photo grid does not reflow as each one lands.
- `engine/lightbox.js` owns the full-frame view. It is a **sibling** of `#panel`, not a
  child, and that is load-bearing: the panel's focus trap queries its own subtree, so a
  nested lightbox would be caught by that trap and by the panel's Escape handler at once.

⚠️ **Escape belongs to the topmost dialog.** `panel.js` asks `isLightboxOpen()` and stands
down — in both its Escape handler and its Tab trap. Without that, one Escape inside a
photograph closed the panel underneath it too and dumped the visitor back into the room.
Do not rely on listener registration order for this; it is an explicit check.

⚠️ **`closePanel()` calls `closeLightbox()` first.** A panel can close from under an open
lightbox — the browser Back button on `#/interior/photography` does exactly that — and
closing only the outer one leaves a photograph floating over an empty room.

### The desserts are sprites, with a drink on three tables

`assets/sprites/dessert-*.png` and `drink-*.png` — **generated art**, from the prompts
in `assets/PROMPTS.md` §10-17, keyed and cropped by `assets/source/key-desserts.py`.
They replaced a set drawn in code, which replaced CSS pseudo-elements before that.
`draw-desserts.py` stays as the fallback if a generation goes wrong; whatever is in
`assets/sprites/` is the source of truth, not either script.

**Life is TIRAMISU**, not the bolo bao PRD D2 names — swapped on Jingwen's say-so.
That also voids the milk-tea pairing's original reasoning (it was the Hong Kong cafe
pairing the bun came from); the pairing stands on looks alone now.

Three of the five tables carry a drink — three, not five, so the settings do not
become five identical rows.

#### What the layout depends on about the sprites

⚠️ **Every sprite is the SAME HEIGHT and its OWN WIDTH.** `key-desserts.py` crops a
shared VERTICAL box — which is what puts every baseline on the same row — and a tight
HORIZONTAL box per sprite. So `.setting__row` is given a definite height and the
images take `height: 100%; width: auto`: one scale for all eight, each taking only the
width it needs, and `align-items: end` standing a croissant and a glass on one line
with no per-sprite nudge.

A shared horizontal box was the first version and was wrong. A generator frames a wide
croissant edge to edge and a narrow glass with half the frame empty, so the drinks
rendered at a third of their proper size and the CSS plate — which sizes to the
sprite's box, not to the sprite — floated out past the dessert on it.

⚠️ **`.setting` is an ASPECT BOX — `height: 0` plus `padding-bottom` — and
`aspect-ratio` does NOT work in its place.** The images ask for `height: 100%`; against
an aspect-ratio height that is circular, so they fall back to their intrinsic 516px,
which becomes the container's min-content height and drags it to 516px. Every sprite
then rendered at full size. A padding-bottom box cannot be influenced by its contents,
and the absolutely positioned `.setting__row` resolves against the padding box, which
is definite.

#### ⚠️ The room is in PERSPECTIVE and the tables are not the same size

The two near tables are **273px** across and the two far ones **117px** at a 1680px
stage — a ratio of 2.33. Every table button used to be a flat 10%, so the same
croissant was WIDER than the far table under it and looked like a crumb on the near
one. Asked about directly: *"everything behind is big and the ones infront are
small"*.

Each table now carries its **painted table's own width** in `scenes.js`, measured off
the render, and `renderer.js` passes it as `--table-w`. Since `.setting` sizes from
the table's width, perspective falls out of that: a far setting is about 31px tall and
a near one about 74px.

⚠️ **Those widths are measurements, not a formula.** A linear perspective model in `y`
was tried and does not fit — the painted tables are not all the same physical size, so
y 54, 60 and 70 map to 117, 142 and 273 rather than to anything one vanishing point
produces. Re-measure if the artwork changes; do not interpolate.

⚠️ **`--table-w` is a CUSTOM PROPERTY, not `style.width`.** An inline width would beat
the phone-menu rule in `ui.css`, where a docked table shrink-wraps its label and has
no business being 16% of the viewport. Same trick `ui.css` already uses to ignore the
inline `left`/`top`.

⚠️ **Life is clamped to 15.5% from its measured 16.25%.** At the true width its button
overlapped Projects' by a 6px sliver, and Life is later in the DOM, so that sliver of
the Projects button would have opened Life. The clamp is invisible — the setting only
spans about half the table — and keeps the buttons provably disjoint.

⚠️ **`padding-bottom` on `.setting` is capped by EXPERIENCE**, which has the widest
pair (croissant plus coffee mug) on the SMALLEST painted table. At 30% that pair spans
about 97px of a 117px table, leaving 10px of margin each side — and the margin matters,
because the button is centred on a hand-read coordinate rather than the painted table's
true centre. Browser checks assert that near tables are wider than far ones, that
desserts scale with depth, and that every setting fits its table.

⚠️ **`ui.css` must undo the aspect box in the phone menu.** There the table has no
width of its own once the pill shrink-wraps its label, so the box collapses to nothing
and takes the dessert icon with it.

⚠️ **Some generations come back WITH a plate drawn in** — the tiramisu did — and the
CSS draws one too. `dessertHasOwnPlate` in content.js turns the CSS plate off for
those. Check a new sprite before adding it.

⚠️ **A generation can also come back at the wrong SIZE relative to the set.** The
shared vertical box preserves the generator's own sense of scale, which is the right
default — a tall glass fills it and a squat tiramisu does not. But the cake slice was
drawn edge to edge in its frame and rendered exactly as tall as the glass beside it,
which for a slice of cake is enormous: measured, the tiramisu is 0.65 of its drink's
height and the cake was 1.0. `dessertScale` in content.js corrects it per sprite —
0.75 for the cake — and it goes on `.serving`, not on the image, so the plate shrinks
with the dessert instead of being left sitting a gap below it. A check asserts no
dessert is as tall as the drink beside it.

### Which words on this site are whose

This matters more than it sounds and `content.js` says it at the top too:

- **Jingwen's resume** — the Experience entries and the project bullets.
- **Jingwen's own writing, verbatim from `jingwen.lovable.app`** — both panel intros,
  the Photography set descriptions and technical notes, and the project
  About/Challenge/Result prose. Do not paraphrase these; her voice is the thing they
  are there for.
- **Written for this site** — per-photo captions, the one-line card summaries, and the
  section headings over her prose.
- **Drafted by Claude** — the whole Life panel. Marked in the data. Replace it.

**CNC Milling and the Citrus College drawing set were removed on 2026-10-06**, asked for
directly. A CNC Chair project was added back on 2026-10-10, also asked for. The Peachy Sweets project's photos are screenshots of this site itself — retake
them if the scenes change.

⚠️ **The Life panel is a draft and is marked as one in `content.js`.** It was written from
things verifiable elsewhere in the repo and on the resume, because nothing on the old site
covered it. Replace it rather than building on it.

⚠️ **Arts shows only artwork Jingwen photographed and supplied herself** (2026-10-05):
the Girl with a Pearl Earring ceiling tile and her in-progress Marin Headlands painting with its reference
photo. Entries in an `entries` panel can now carry optional `body` paragraphs and `photos`;
the lightbox walks one entry's photos, not the whole panel. The old site's Arts images were
stock and AI placeholders — **never fill this panel from that site.**

### The photo gallery and the lightbox

Photography is the one panel with `kind: 'gallery'`. `engine/panel.js` branches on `kind`
and reads `photos` instead of `entries`; the two shapes never mix.

- `engine/photos.js` turns a slug into paths. Files are `assets/photos/<slug>-<width>.webp`
  at the three widths in `photoWidths`. **A missing width is a 404, not a fallback.**
- Thumbnails are lazy, with `srcset` + `sizes`, and `width`/`height` from the data so a
  six-photo grid does not reflow as each one lands.
- `engine/lightbox.js` owns the full-frame view. It is a **sibling** of `#panel`, not a
  child, and that is load-bearing: the panel's focus trap queries its own subtree, so a
  nested lightbox would be caught by that trap and by the panel's Escape handler at once.

⚠️ **Escape belongs to the topmost dialog.** `panel.js` asks `isLightboxOpen()` and stands
down — in both its Escape handler and its Tab trap. Without that, one Escape inside a
photograph closed the panel underneath it too and dumped the visitor back into the room.
Do not rely on listener registration order for this; it is an explicit check.

⚠️ **`closePanel()` calls `closeLightbox()` first.** A panel can close from under an open
lightbox — the browser Back button on `#/interior/photography` does exactly that — and
closing only the outer one leaves a photograph floating over an empty room.

### The desserts are sprites, with a drink on three tables

`assets/sprites/dessert-*.png` and `drink-*.png`.

⚠️ **These are being REPLACED with generated art.** Jingwen was not happy with the
drawn ones (2026-09-15). The eight prompts are `assets/PROMPTS.md` §10-17, and
`assets/source/key-desserts.py` turns her generations into drop-in sprites: it keys
the magenta, puts all eight on one baseline, crops them to one shared box and prints
the `--sprite-aspect` to paste into `scenes.css`. **Both scripts stay** —
`draw-desserts.py` is the fallback if a generation goes wrong, and neither is the
live source of truth on its own; whatever is in `assets/sprites/` is.

The drawn version, for reference, came from `assets/source/draw-desserts.py`. They replaced a pair of CSS pseudo-elements per dessert:
a silhouette can manage a rounded shape and a line, but not lamination on a croissant or a
crackled crust on a bao, and those are the marks that say which dessert it is.

Three of the five tables carry a drink beside the dessert — coffee with the croissant, milk
tea with the bolo bao, matcha with the cake. **Three, not five, deliberately:** a drink on
every table makes five identical place settings and the eye stops reading them as separate
tables.

⚠️ **Every sprite's artwork sits on the bottom edge of its own file, and the CSS depends on
it.** `draw-desserts.py` measures each drawing's alpha box and shifts it onto a shared
baseline automatically, then crops all eight to one box. That is not tidiness — the first
version trusted the drawings to end at `BASE` and two did not: the croissant was 64px short
and hovered a visible gap above its plate, and the macarons overshot by 19px and sat buried
in it. Because the baseline is shared, `align-items: end` alone lines a croissant up with
the glass beside it and ONE plate offset works for all five.

⚠️ **`--sprite-aspect` in `scenes.css` must match the crop the script prints.** Re-render
and you must update it.

⚠️ **`.drink` needs `min-width: 0`.** It is an `<img>`, and a flex item defaults to
`min-width: auto`, which for a REPLACED element resolves to its own intrinsic size — so the
image ignored `flex-basis: 30%` and took the full width of the setting. It was not subtle:
the drink came out 201px wide beside a 124px dessert, and since its height follows its
width it made the whole button 232px tall and pushed three of the five tables into
overlapping each other. Any image put directly into a flex row here needs the same.

⚠️ **`.table { width: 10% }` is a MEASURED value, not a chosen one.** The stack grows
upward from the table surface, so a table's box reaches back over the table painted behind
it. Swept in a browser: 10% is the widest that gives zero overlap between all five pairs;
11% overlaps by 4% of the smaller button and 14% by 16%. At 11% — the value before the
sprites went in — clicking Experience's own plate opened Life. Re-measure if a table moves,
if the sprite aspect changes, or if the bubble's type size changes.

### The recruiter escape hatch is a sign now

⚠️ **There is no Resume link in the top-right corner any more, and that is deliberate.**
Asked for directly on 2026-09-29: *"remove the resume button on my personal website and
add a section under the linkedin sign for the resume"*, and for the interior, *"put the
resume next to the checkout coutner"*. `buildResume()` is gone from `chrome.js` and
`.chrome--resume` is gone from `ui.css`.

This is a **deliberate override of PRD R23**, which specified the corner. R23 has been
amended in place rather than quietly broken — read it there. R24 and R25 are untouched:
`resume.html` still exists and still links back.

The resume is now reachable in two places, both of them objects in the scene:

| scene | where | how |
|---|---|---|
| `exterior` | a second link on the LinkedIn board, one post at x 8 y 88 | `sign__panel` |
| `interior` | a card on the checkout counter beside the till, x 27 y 55 | `sign--counter` |

⚠️ **The contact post is ONE BOARD with two links on it, not two boards stacked.** It
shipped as two pills on one stake and was sent back: *"just have one large sign instead
of like having 2 boxes together"*. `renderer.js` wraps a `boards` list in
`.sign__panel`, and the face — cream, dark outline, rose keyline — goes on that wrapper
while the links inside are bare text with a rule between them.

The wrapper is not decoration. **The stake is `.sign::after`, which is the post's last
flex child**, so putting the board face on `.sign` itself puts the stake inside the
board. That is the whole reason the extra element exists; do not flatten it away. Inside
the panel a link also must not use the shared `scale(1.04)` hover — one of two lines
growing off a painted board looks broken — so it fills with `--surface-trim` instead
(AAA against `--ink` in both themes).

Three things hold this together and each one has already been the bug:

- **Both boards are the same `signs.resume` object.** One href, so the two scenes cannot
  disagree about where the resume is.
- **It points at `resume.html`, not a PDF.** An earlier version pointed at
  `assets/jingwen-huang-resume.pdf`, which is not in the repo — a 404 for exactly the
  visitor the link exists for. If a PDF is added it goes *beside* this, not instead of it.
- **`walking-and-doors.mjs` asserts all of it**: the card exists inside the bakery, is an
  `<a>` to `resume.html`, is on screen and tappable, nothing covers it, it does not land on
  top of "Back outside" in the dock, and `.chrome--resume` does not exist in either scene.
  Restoring R23 from the spec means answering a failing check, which is the point.

**The interior has signs at all now**, which it did not for most of this repo's history —
`interior.signs` was `[]` and a check comment said so. Anything that assumed the props
layer is empty indoors is now wrong.

⚠️ **The docked layout puts the interior card and "Back outside" in the same corner.**
Below 8:5 `ui.css` docks signs bottom-right, and the exit control is already there. The
`padding-bottom: calc(var(--tap-min) + var(--space-8))` on the docked props layer is what
clears it — it was written for the location label bottom-left and happens to be exactly
what this needs too. Measured 16px of gap at 390x844. Do not reduce it.

### The enter sign is the one loud board

Every other board on the site is a cream shop sign that blends into the painting on
purpose. `sign--enter` is berry with `--on-accent` lettering, `--text-base` instead of
`--text-sm`, and a `→` in its label — asked for directly: *"readjust the welcome in
sign to soemthing more protuding and clear"*.

⚠️ **Its stake is SHORTER than every other sign's (`--space-3`), not taller.** It was
`--space-8` while the sign stood on open dirt. It now stands on the strip of grass
under the bay window — about 4% of the artwork tall, pots above, stepping stones below
— and a tall stake there lifts the board up into the planter box. Position dictates the
stake here, not the board's size.

- **The pairing is `--accent-berry` + `--on-accent`, never white.** Both are in the
  sixteen rebound tokens, so it survives night; white on the night berry measures 2.42:1.
- **The focus ring is overridden to `--on-accent`.** The global ring is `--accent-berry`,
  which is this board's own fill.
- **The hover glow is overridden too**, same reason — a berry glow on a berry board is
  invisible.
- **The arrow is in the label in `content.js`**, not a pseudo-element, because that is
  where copy lives. `ariaLabel` is what a screen reader reads, so nobody hears "right
  arrow". It points RIGHT because the sign stands LEFT of the door — asked for directly.
  A check pins the direction: a sign pointing away from the door is worse than a sign
  with no arrow at all.

⚠️ **Spending the berry on a second thing would stop it meaning "this is the way
through".** The interior card keeps the cream face for exactly this reason.

### Coordinates: everything is in image space

The one non-obvious thing in the engine. The scene art is landscape, the window is any
shape, and `object-fit: cover` crops the overflow — so a fixed point like "the middle of the
garden path" lands somewhere different on every viewport. Storing the walkable polygon in
stage coordinates would let it drift off the painted ground.

So **the polygon and the actors are stored in image coordinates (0-100 across the artwork)**,
and `engine/layout.js` computes the box the cropped image actually occupies, publishing it
as `--scene-x/y/w/h`. The props and actor layers are sized to that box, so a percentage in
`scenes.js` always lands on the same painted spot. `toImageCoords()` converts a click back.

`layout.js` mirrors the `object-fit`/`object-position` values in `scenes.css` by hand. If
you change either, change both.

⚠️ **The "Please enter" sign is at x 23, y 78 — on the GRASS under the bay window,
pointing right at the door.** It has moved three times and every move was asked for:

| was | why it moved |
|---|---|
| x 32, y 84 | *"its in front of the walkway, i dont really like that"* — it sat on the stepping stones |
| x 37, y 88 | *"closer to the doorway not infront"* — cleared the stones, read as a sign for the fountain |
| x 41, y 87 | the first attempt at clearing the path, too far out |

A 5% grid rendered over the live scene gives the band it has to fit in: the planter box
ends at y 73.5, the first stepping stone starts at y 78.4, and the clear grass is
**x 19-28, y 73.8-77.8**. The door is x 36-41, which is what the arrow points at.

**Rendering a grid over the scene is the way to do this.** Cropping the source art with
`sips` and converting pixels by hand got the geometry wrong twice; injecting a labelled
5% grid into `.layer--props` reads coordinates in exactly the space `scenes.js` uses,
because it is the same box.

⚠️ **The board is fixed PIXELS and the artwork scales, so it covers proportionally more
of the painting on a small window.** Measured 2026-09-29:

| window | board spans | verdict |
|---|---|---|
| 1600x900 | x 18.4-27.6, y 71.4-76.4 | sits in the grass, just overlaps the planter's rim |
| 900x562 | x 15.6-30.4, y 67.4-75.5 | covers most of the planter box and crowds the pots |

The second is the smallest window still in the wide layout and is accepted as the cost
of a board big enough to read. **Re-screenshot both** if you change the type size or the
stake. A check pins the coordinates.

**The crop is why the signs move on a phone.** At 390x844 only about x 37-63 of the artwork
is on screen — the signs' garden positions fall outside it entirely, and that band is
already occupied by Jingwen and Junnie. So below an 8:5 aspect ratio `ui.css` docks the
signs into the bottom-right corner as chrome instead. Anything else positioned near the
edges of the scene will hit the same problem; check it in portrait.

`src/engine/main.js` is the entry point. It is not in the PRD §7.3 file list — that layout
names the modules but no boot file, and `index.html` needs exactly one `<script type=module>`
to start things.

The art spike passed its own test (§12): the four backdrops hold one illustration style
across a full morning-to-night swing. Style is flat vector with soft linework — match it.

### Asset paths

| time | landmark | backdrop |
|---|---|---|
| `morning` | Hollywood Sign | `assets/backdrops/hollywood-sign-morning.jpg` |
| `noon` | Santa Monica Pier | `assets/backdrops/smpier-noon.jpg` |
| `sunset` | Laguna Beach | `assets/backdrops/laguna-sunset.jpg` |
| `night` | Griffith Observatory | `assets/backdrops/griffith-night.jpg` |

Exterior scene: `assets/scenes/exterior.jpg`. Backdrops are named `<landmark id>-<time>`,
the convention set in `assets/PROMPTS.md`; both halves are in PRD §11, so `landmarks.js` can
derive the path from the landmark. Extensions become `.webp` once the images are converted.

`assets/source/` holds untouched generation masters — never reference these from code.
See `assets/PROMPTS.md` for folder roles and outstanding asset work.

### The art is in

Both regenerated pieces landed on 2026-09-13 and are wired up:

- **`scenes/exterior.jpg`** — the Southern California bakery, generated as a proper
  cutout with everything above the ground painted flat magenta. `exterior-mask.png` is a
  straight key of that, built by `assets/source/make-cutout-mask.py`. It is still a mask
  paired with a JPEG rather than an RGBA PNG, for the same size reason as before.
- **`scenes/interior.jpg`** — the room, with the five tables painted in. Nothing draws
  furniture; the only things placed are a dessert on each table and the bubble above it.

  The interior has to hold its own against the exterior, which gets a changing sky and a
  landmark for free. Two things do that work: the bubbles use the **same board as the
  garden signs** so the two rooms read as one shop, and each dessert sits on a **plate**,
  so it reads as served rather than as a shape pasted on.

  ⚠️ This used to claim a third thing — *"daylight from the window spills the current
  `--sky-top` across the floor, so the room knows what time it is"*. **There is no such
  element and there never was in the shipped code.** `--sky-top` is read by exactly one
  rule, the `.layer--sky` gradient in `scenes.css`, which indoors sits behind the opaque
  room image. The claim also contradicted the paragraph directly below it. Removed
  2026-09-21 after a computed-style diff over every element in the document confirmed
  nothing indoors moves with the clock.

  ⚠️ **Nothing drawn ON the room changes with the time of day** — the buttons, the desserts
  and the chrome. (The room ART does now, through `.layer--room-light`; see "The
  interior's light follows the clock now" above.) Done by REBINDING the flipping tokens on `.stage[data-scene='interior']`
  to the `--room-*` set, which has no `[data-time]` overrides by design. Everything inside
  inherits, so a new dessert or button is covered without anyone remembering. Patching
  controls one at a time missed the souffle's ramekin and the cake's filling.

  ⚠️ **`.panel` and `.lightbox` are in that same selector list, and they are NOT inside
  the stage** — they are siblings of it, because the stage gets `inert` while a panel is
  open and a panel nested inside it would inert itself. Being outside, they do not inherit
  the rebinding, so until they were named there an open panel re-themed with the clock: its
  card went navy at night while the room behind it stayed lit. Panels only ever open
  indoors, so there is no case where this wrongly freezes an outdoor overlay. **Keep it as
  ONE selector list with ONE copy of the bindings** — a second copy is how the ramekin got
  missed the first time.

  ⚠️ **Naming `.panel` there freezes the panel's CARD; it does not freeze what is drawn
  ON the card.** The list must also carry every token those contents use. It was missing
  `--surface-raised` and `--surface-sunken`, and at night the journal page, the project
  cards, the back button, the photo thumbnails, the technical notes and the coverless
  project tile all went navy inside a lit panel — the project titles disappeared into
  their own cards. Fixed 2026-09-21 with `--room-raised` / `--room-sunken`.

  **The night block of `tokens.css` is the checklist.** Twenty-three tokens flip after
  dark and they fall into exactly three groups:

  - **Sixteen are rebound** and must stay that way: `--surface-wall`, `--surface-trim`,
    `--surface-raised`, `--surface-sunken`, `--ink`, `--ink-soft`, `--hairline`,
    `--chrome-bg`, `--chrome-ink`, `--accent-berry`, `--on-accent`, `--shadow-cast`,
    `--panel-scrim`, `--dessert-bake`, `--dessert-glaze`, `--dessert-plate`.
  - **Six are scene environment** — `--sky-top`, `--sky-bottom`, `--light-tint`,
    `--scene-filter`, `--ground`, `--window-glow` — and are absent on purpose. Indoors
    the tint layer is `display: none`, the scene filter is `none`, and `--sky-top` /
    `--sky-bottom` are read only by `.layer--sky`, which sits behind the opaque room
    image. None of the six is ever painted indoors.
  - **`--surface-roof` is the one real gap**, and it is why the journal dividers use
    `--room-tab-1..4` rather than the obvious pastel. Give it a `--room-*` stand-in
    before using it indoors, or pick a different token.

  Before using any token inside the room or a panel, find it in that split.

  ⚠️ **Sampling the container is not a test of this.** The browser check asserted on the
  panel's card, bar and close button and passed for weeks while everything laid on top of
  them went navy — those three were the parts that were already right. `time-freeze-and-
  panels.mjs` now also samples `.journal__page`, `.showcase__card`, `.showcase__cover--none`,
  `.gallery__open` and `.photoset__notes` across the four clock states. **Assert on what is
  drawn on the surface, not on the surface.**

  A faster way to find the next one of these: diff `getComputedStyle` over every element
  in the document between noon and night. Anything indoors that differs is a bug, except
  `.layer--sky`, which is hidden behind the opaque room image, and the three
  `.room-light__*` elements, which are supposed to change.

  ⚠️ **The interior takes no tint and no scene filter** — a bakery that dims at night reads
  as closed rather than as evening. What it does take, since 2026-10-28, is the room-light
  layer: sunset through the window, lamps on at night. The clock still shows and the exterior still changes.

  ⚠️ Objects in a scene need their own colour tokens — `--dessert-bake`, `--dessert-glaze`,
  `--dessert-plate`. Every `--surface-*` flips to a dark UI colour after dark, and a plate
  that turns navy at night reads as broken rather than as dim.

Keying takes THREE passes, and all three are load-bearing:

1. **A border flood fill** at tolerance 38. Connectivity is what protects the
   bougainvillea, which is pink and sits within ~30 of the key colour. The background
   itself is remarkably flat — (192, 93, 142), variance about 2.
2. **A pocket pass** for background the fill cannot reach because the subject encloses it:
   between the fountain's tiers and its water streams, and the slot behind the downspout.
   Those showed as magenta patches.
3. **A ring pass** at tolerance 34, for leftovers too small for the size rule and too
   blended for the tight tolerance. Neither size nor colour finds them, so this pass uses
   *what surrounds them*: trapped background is ringed by stone, metal or dark outline,
   whereas a near-key patch inside a blossom is ringed by more pink. It groups the
   leftovers and cuts only groups whose ring is under 45% pink.

Colour cannot separate the second case — **the blossoms are shaded with literally the
background colour**, so any tolerance that catches a pocket punches holes through the
flowers. Size separates them: a pocket is a few hundred contiguous pixels, a blossom
speckle is a handful. So the pocket pass marks key colour at a tight tolerance, groups it,
and cuts only groups above ~120px.

⚠️ The pocket pass must stay **independent of the flood fill**. Seeding the fill from it let
the fill spread outward at the looser tolerance and eat the blossoms wholesale.

⚠️ **The ring pass's `pinkish()` test must accept DESATURATED rose, not just magenta.** This
is the subtlest trap in the file and it has already drawn blood once: the predicate was
`r > g + 25 and b > g + 10`, and the awning over the entrance door is painted
(216, 154, 157) — blue leads green by only 3. The awning therefore read as "not pink", its
whole ring voted non-pink, and the pass cut a 1393 px wedge out of the awning's shaded
right-hand facet, plus a smaller hole in the bougainvillea. Fixed 2026-09-14 by relaxing the
blue test to `b > g - 10`.

`r > g + 25` is the condition doing the real work — it is what rejects the near-neutrals
that ring genuine trapped background, and it rejects warm terracotta too. The blue test only
has to finish that job. Measured on this art, the pass cuts exactly three blobs and all
three were false positives, so err toward keeping paint.

A handful of specks survive even that — in the mouth of the downspout and between the
fountain's tiers — and `assets/source/despill-scene.py` RECOLOURS those rather than cutting
them, which cannot punch holes the way cutting can. It is scoped to a named region of the
frame, deliberately: three general rules were tried and all three failed, because the specks
and the blossom shading are the same colour, the same size, and sit in similarly
non-pink surroundings. Two known defects in one painting are better fixed by saying where
they are. Re-derive the box if the exterior is regenerated, or drop the script — a cleaner
generation would not need it.

### Placing the backdrop

The backdrop is drawn **smaller than the scene** — its height is `scene.horizon`, its bottom
below the painting's ground line so none of it is exposed. Small is what makes the landmark
read as miles away rather than as a hill in the next field.

Because it is small it does not span the width. Fading its edges was tried and read as a
cut-off, so instead the strip carries a **mirrored slice of the same image on each side**:
seamless at the join by construction, carried off both edges, one download for all three
copies. The mirrors are narrow slices (~42% of the image) deliberately — a full mirrored
copy brings the subject back into view, and a second backwards HOLLYWOOD sign appeared at
the left edge.

⚠️ **`align` belongs on the backdrop LAYER, not on the stage.** Each landmark needs its own
— the HOLLYWOOD letters sit at 44% across their image while Laguna's sun and cliffs sit far
right — so no single value frames them all. Held on the stage, both layers shared it, and
changing the time moved the layer still on screen: the backdrop visibly jumped sideways
before the cross-fade started. Per layer, the outgoing strip stays put and the incoming one
arrives already in place, so a time change is a pure dissolve with nothing moving.

⚠️ **`horizon` and `align` constrain each other.** The strip is 1.84 image widths across,
centred on `align`, and must reach past both edges of the frame:

    align − 0.92 × horizon ≤ 0

Smaller `horizon` looks further away but stops covering the frame. 78 with `align` ~70 is
about the smallest that still covers while keeping the landmark clear of the bakery roof.
Solve this rather than guessing if either value changes — guessing produces either a gap at
one edge or a landmark buried behind the building.

The old English-cottage painting is kept as `source/exterior-cottage-original.jpeg`: every
sprite was generated against it, so it stays the style reference even though it is no
longer the scene.

`scenes/exterior.jpg` is 276 KB and `interior.jpg` 299 KB, both a little over the 250 KB
budget. WebP would bring them under — **and that is now actionable**: see the tooling note
below. It has not been done because the exterior is a JPEG paired with a separate alpha
mask, and re-encoding it means re-checking that the mask still registers.

### Image tooling that actually exists on this machine

Earlier notes here said there was no PIL, no ImageMagick and no `cwebp`, which is why
`assets/source/png.py` is a from-scratch zlib+struct PNG codec. **Two of those three are
now available**, verified 2026-09-15:

- **`sips`** (`/usr/bin/sips`, ships with macOS) — resize and format conversion.
- **`cwebp`** (`/opt/homebrew/bin/cwebp`) — WebP encoding.
- Still no PIL and no ImageMagick, so `png.py` is still the way to read or write pixels
  from Python.

`sips` + `cwebp` is how `assets/photos/` was produced. Reach for them before writing
another pure-Python pixel loop.

⚠️ **`assets/source/png.py` lives in the repo now.** Every script in `assets/source/`
imported it from a scratch directory under `~/.claude/jobs/`, which meant all six of them
stopped working the moment that directory was cleaned up — committed scripts with an
uncommitted dependency. They now resolve it relative to their own file.

### The time-of-day tint, resolved

A full-frame wash sits at `--z-tint` (40), above the scene and the actors, which is what
made it reach the bakery — but it necessarily reached the backdrop too, and the backdrops
have their time of day painted in already. With an opaque exterior there was no way to have
one without the other, and PRD §9's ordering could not be satisfied.

The cutout settles it. **Outdoors there is no overlay at all.** The whole treatment is
carried by `--scene-filter`, which is applied to the scene image and so respects its alpha:
it tints the painted bakery and cannot touch the layer behind it. The overlay survives
indoors, where the room is opaque, there is no backdrop to protect, and a soft wash across
the frame is exactly what is wanted.

If you add a new outdoor layer, tint it with a filter, not an overlay.

## Run it

```bash
python3 serve.py              # then open http://localhost:8000
```

`serve.py` is `http.server` plus `Cache-Control: no-store`. **Use it rather than
`python3 -m http.server`.** Without the no-cache header the browser will happily keep
serving a stale copy of an ES module after you have edited it, and you end up debugging
code that is not running — the failure is silent and it cost real time here. If the page
ever seems to ignore an edit, that is the first thing to suspect; a hard reload
(Cmd+Shift+R) clears it.

No build step, no bundler, no npm dependencies in v1. `file://` will not work — ES modules
are blocked by CORS on the file protocol.

There is no test runner and no linter. Verification is done by looking at the page, so after
a change, say what to open and what should be different.

**For anything touching focus, layering, routing or responsive layout, that is not enough.**
There are browser checks in the repo:

```bash
python3 serve.py                 # one terminal
tools/browser-check/run.sh       # another
```

They drive headless Chrome over the DevTools Protocol. Node has a native `WebSocket`, so
this installs nothing and does not break the no-npm rule, and none of it ships —
`index.html` does not reference it. 269 assertions across eight suites; see
`tools/browser-check/README.md` for what each one holds down.

Eight traps that produce confident, wrong results here. Every one cost a real
investigation, and three of them make an EMPTY run look like a clean one — `run.sh` now
fails a suite that printed no assertions, for exactly that reason:

1. **Chrome's own cache**, on top of the one `serve.py` solves. A CSS edit did not reach the
   page and produced a clean FAIL on a rule that was already fixed. Send
   `Network.setCacheDisabled` AND cache-bust the URL on every navigation.
2. **`input.js` listens for `pointerdown`.** `new MouseEvent('click')` never produces one,
   so a synthetic click reports "she did not move" while everything works. Use
   `Input.dispatchMouseEvent`.
3. **Position is written to `left`/`top`**, not to `transform` — the transform is a constant
   translate plus a walking lean. Comparing transforms reports no movement however far she
   walks. (And she has an idle bob, so never assert "did not move" from a raw transform.)
4. **1400x900 is 1.56, which is BELOW the 8:5 breakpoint.** Two checks and a screenshot
   were taken in the phone menu layout while I believed they were the wide one. Assert
   `matchMedia('(max-aspect-ratio: 8/5)').matches` is what you expect before trusting
   anything about table layout.
5. **`--scene-x/y/w/h` are published on `#stage`**, not on `documentElement`.
6. **`:focus-visible` does not fire for a programmatic `.focus()`** — dispatch a real Tab.
   And the panel focuses its close button on open, so the FIRST Tab lands on the second
   control, not the first.
7. **Double every backslash inside an `evaluate()` string** — they are template
   literals, so `\.` becomes `.` and a regex for four literal periods silently becomes
   "any four characters". And write one cause per assertion: a combined `a && !b`
   names the wrong reason when it fails.
8. **Silent no-run, three ways**: `timeout` does not exist on macOS, so wrapping a check in
   it runs nothing; two Chrome clients on one page target crash Chrome and every later
   suite reports nothing; and piping a check into `awk` from a script that also backgrounds
   Chrome swallows its output. All three print `0 pass, 0 fail`.

Assert geometry and state, not existence. "Five tables rendered and clicks work" passed
while three of them sat piled on top of each other in the wrong place. And when the
question is whether something LOOKS right, take the screenshot and look at it — the
croissant floating above its plate, the plate reading as a white puddle, and the outlines
coming out beaded were all invisible in every computed value and obvious in the picture.

## Architecture

Plain HTML + CSS + ES modules. Rendering is **DOM elements moved with CSS `transform`**,
not canvas. This is deliberate: DOM is inspectable in DevTools, and links, focus order, and
screen readers work without being rebuilt by hand.

```
src/data/      pure data — scenes, tables, content, landmarks, theme state
src/engine/    everything that touches the DOM
               main.js boots; layout.js maps image space; movement.js is pure geometry
               and timing, input.js owns the events, renderer.js owns the DOM writes
               panel.js owns #panel; lightbox.js owns #lightbox; photos.js builds
               photo paths and is shared by both so they cannot disagree
src/styles/    tokens.css is the single source of truth for color
assets/        scenes/ backdrops/ sprites/ photos/ refs/ source/ + PROMPTS.md
               photos/ is the only real photography; everything else is illustration
```

**Two scenes only: `exterior` and `interior`.** Each of the five tables opens an **overlay
panel**, not a separate scene. If you find yourself writing a third scene, stop and ask.

## Hard rules

- **`src/data/` must never import from `src/engine/`.** This one rule is what makes the
  eventual React + Vite migration a port instead of a rewrite. Data files stay pure: no
  `document`, no `window`, no DOM references.
- **No hardcoded colors outside `src/styles/tokens.css`.** If a color is needed that does
  not exist, add a token first, then use it. Every new color must be defined in all four
  `[data-time]` blocks.
- **No text content in HTML or engine files.** All copy, projects, and links live in
  `src/data/content.js`.
- Scene changes go through the hash router. Never swap scenes by directly mutating
  `innerHTML` from a click handler.
- Use `transform` for all movement, never `top`/`left`. Transforms are GPU-composited;
  position changes trigger layout on every frame.
- Every interactive element needs a visible `:focus-visible` style and must activate on
  `Enter` and `Space`, not just click.
- Respect `prefers-reduced-motion: reduce` on every animation added.

## Design rules

Full visual spec in `.claude/rules/design.md`: palette, type scale, motion timings, measured
WCAG ratios, layer order. **Read it before writing any CSS or HTML.**

Its `paths:` frontmatter is a Cursor-style auto-load convention that Claude Code does not
act on — the file will not load itself, and the frontmatter is inert. Open it deliberately.
(Adding `@.claude/rules/design.md` to this file would force it to always load, at the cost
of carrying it during pure logic work. Left out for now.)

## Contact details — verbatim, do not paraphrase

- LinkedIn: `https://www.linkedin.com/in/allyjing/`
- Email: `huang.jingwen@northeastern.edu`

The brief originally supplied `northeatern.edu`, which is a typo. The corrected spelling
above is used everywhere, and **Jingwen confirmed on 2026-09-13 that the address on the
live site is correct.** That question is closed — do not reopen it or change the address
back.

## Current scope

v1 is two scenes and five panels — Experience, Projects, Photography, Life, Arts. All five
ship; there are no "still baking" placeholders and no walkable rooms.

Panel requirements that are easy to skip and are not optional: deep-linkable via
`#/interior/projects`; closes on button, `Escape`, **and** backdrop click; focus trapped
while open; focus returns to the table that opened it; scene behind is `aria-hidden`.

The lightbox inside the Photography panel meets the same bar on its own terms — button,
`Escape`, backdrop click, its own focus trap, focus back to the thumbnail — plus arrow keys
through the set. It is a second dialog, not an extension of the first; see "The photo
gallery and the lightbox" above for the two rules that keep them from fighting.

`/resume.html` is a plain semantic HTML page with no JavaScript and no sprite assets. It is
the fast path for recruiters and is not optional. Do not add game code to it. **It is also
the only resume target on the site** — see the escape-hatch section above.

**Deploy at Phase 4, not at the end** (PRD §12) — done, and the reasoning held: the three
deploy-only bugs below were checkable against thirty files instead of three hundred.

## Art assets

Most assets are AI-generated. Two that are not, and confusing them causes real mistakes:

- **`assets/sprites/dessert-*.png` and `drink-*.png` are DRAWN** by
  `assets/source/draw-desserts.py`. Re-run the script; do not prompt a generator.
- **`assets/photos/` are Jingwen's real photographs.** Not illustration, not generated, and
  the only images on the site that depict real places.

Two constraints that are easy to violate by accident:

- **There are no walk-cycle frames.** Never write code that expects a sprite sheet or a
  frame index. Still true — but how walking is done has moved on from PRD §8.3, twice, and
  both changes came from watching it rather than reading it:

  **Jingwen is cut into three images** — `jingwen-body.png` and two legs — so her legs
  hinge at the hip and swing in opposite phase in CSS. §8.3 specifies a bob plus a 1–2°
  rotation of the whole sprite, and that reads as gliding, not walking. This is still one
  generated pose with no frames; the cut is done in software from the single sprite. The
  cut lines are recorded in `scenes.js` as percentages and must match the images.

  **A leg stays PLANTED for most of the cycle.** That is what makes it read as one step at
  a time: it lifts for about a third of the stride and stands for the rest, so with the
  other leg half a cycle behind there are stretches where both feet are down. A version
  that raised each leg for 80% of the cycle had both feet off the ground nearly always —
  no weight anywhere, which is exactly what kept reading as a waddle.

  **The head-on step TRANSLATES the leg up; it does not scale it.** scaleY about the hip
  raises the foot on paper, but it squashes the SHOE with it, so it reads as a trouser leg
  compressing rather than a foot lifting — which is why a pass that measured correctly still
  looked like nothing was happening. translateY lifts the foot and the shoe together. It
  needs the leg's top to hide behind the body as it rises, so the body piece is cut to 72%
  against a hip at 61.8%: a 10% overlap. The original 1.4% overlap is why scaling was
  reached for first.

  **The head-on step uses NO ROTATION AT ALL.** Two passes kept a few degrees "just to
  suggest the leg passing under the body" and both still read as waddling — rotating a leg
  about the hip swings the foot sideways, and sideways is the waddle. Zero is what fixed it.

  **Steps are a foot LIFTING, not a leg swinging.** Rotating the legs around the hip is
  what a waddle is — from a head-on view it swings the feet sideways. The lift is done with
  `scaleY` about the hip instead: shortening the leg raises the foot while the hip stays
  welded to the body, which is what a bending knee looks like from the front. Rotation is
  kept to ±2.5° and does not drive the motion.

  **She has three views — front, back and side — and turns between them.** The walker
  derives a heading from the movement vector and the renderer swaps `poses[heading]`. The
  side view is drawn facing RIGHT and mirrored with `scaleX(-1)` for the other direction,
  which is the one case where the flip genuinely reads, because a profile is not symmetric.

  All three are cut at the same percentages so the hip geometry never changes, and all are
  normalised to the same height so she does not jump when she turns. Only `aspect` differs
  per pose — a profile is narrower — and the renderer updates the actor box with it.

  ⚠️ **The back and side sheets drifted in both hair AND skin colour** from the front, and
  had dusty-rose background trapped in pockets inside the hair. All three were corrected
  with `assets/source/recolour.py` (`hair`, `skin` and `despill` modes; usage in
  `assets/PROMPTS.md`). Expect all of it on every regeneration — PRD §8.5 lists colour drift
  as an expected failure, and naming a hex in the prompt does not reliably hold it. Measure
  against the front anchor and correct afterwards rather than trying to prompt around it.

  **Head-on and profile need opposite motion, which is the whole trap here.** Front and back
  lift the foot with `scaleY` about the hip; rotating instead would swing the feet sideways,
  which is a waddle. In profile the legs genuinely scissor front-to-back, so `side` uses
  rotation (`step-profile`) — the exact motion that is wrong head-on.

`assets/PROMPTS.md` is the asset bible: the shared style line to paste into **every**
prompt verbatim, the exact prompt for each of the seven existing assets, the generation
order, and the log table. Read it before generating anything.

⚠️ **Tool, model, and seed were never recorded for the seven Phase 0 assets.** The prompts
survive and visibly match the output, so the style is reproducible, but an exact re-roll is
not. Record all three on the next generation. Generate new assets from `assets/refs/` as an
img2img reference, never a text prompt alone.

## Landmark backdrop

The distant LA landmark is a **separate image layer** behind the bakery, swapped
independently of the foreground. Data lives in `src/data/landmarks.js` as
`{ id, name, lat, lon, image }`.

A location label sits bottom-left showing name and coordinates:
`Griffith Observatory · 34.1183° N, 118.3003° W`. Clicking it cycles landmarks, mirroring
the clock top-left. Top-left is *when*, bottom-left is *where*.

Four landmarks, all coordinate-verified (PRD §11):

| id | name | lat | lon | time |
|---|---|---|---|---|
| `hollywood-sign` | Hollywood Sign | 34.1341 | -118.3216 | `morning` |
| `smpier` | Santa Monica Pier | 34.0086 | -118.4986 | `noon` |
| `laguna` | Laguna Beach | 33.5314 | -117.7692 | `sunset` |
| `griffith` | Griffith Observatory | 34.1183 | -118.3003 | `night` |

**Never generate coordinates from memory** for any landmark added later. Recalled
coordinates look plausible and are often wrong by hundreds of metres. Ask Jingwen to look
them up.

Griffith Observatory and the Hollywood Sign are 2.6 km apart — the same hillside — but
locking them to night and morning respectively makes them unmistakable. Do not "helpfully"
neutralize a backdrop's lighting; the baked-in time of day is what keeps the set distinct.

**Laguna Beach is in Orange County, not Los Angeles** (45 mi from downtown). The label shows
name and coordinates only, which is accurate. Never caption this feature "Los Angeles" in
the UI or on the resume page.

**Trademark:** depicting a place is fine; reproducing a corporate logo, wordmark, or
licensed character is not. Applies to any landmark added later. Note the existing backdrop
does render the Hollywood Sign wordmark — PRD §11 judges this low risk for a personal
portfolio, but it is the one asset in the set carrying any exposure.

## Time of day

Four states on `<body data-time>`, each locked to one landmark:

| state | landmark | hours |
|---|---|---|
| `morning` | Hollywood Sign | 05:00–10:59 |
| `noon` | Santa Monica Pier | 11:00–16:59 |
| `sunset` | Laguna Beach | 17:00–20:59 |
| `night` | Griffith Observatory | 21:00–04:59 |

There is no `afternoon` state — `noon` covers midday through late afternoon. Time and place
are **one value**: the clock (top-left) and the location label (bottom-left) are two readouts
of it, and clicking either advances it.

The **bakery exterior and interior are painted once** under neutral light and tinted in CSS.
The **four backdrops each bake in their own time of day and sky.**

⚠️ `--light-tint` sits above the backdrop layer and below the scene. Never apply it to the
backdrop — an already-night Griffith image with a night tint on top renders black.

## Deploying — GitHub Pages

Repo is `allyjing.github.io`, a user site served at the domain root.

⚠️ **A user-site repo name must match the GitHub USERNAME exactly**, or it is a project
site. The account was originally `JingleWhen`, which would have made `allyjing.github.io` a
project served at `jinglewhen.github.io/allyjing.github.io/` — the base-path problem below,
arriving through the repo name rather than through a path. The account was renamed to
`allyjing`, which also matches the LinkedIn handle the site already links to.

Pushing needs the `gh` CLI's credential helper — plain `git push` has no TTY to prompt on
in this environment and fails with `could not read Username`:

```bash
git -c credential.helper='!gh auth git-credential' push origin main
```

`gh auth setup-git` would make that permanent. Pages rebuilds on its own; watch it with
`gh api repos/allyjing/allyjing.github.io/pages/builds/latest`.

Three rules whose
violations are **invisible locally and only break after deploying**:

- **No leading slash in any path.** Write `src/styles/tokens.css`, never
  `/src/styles/tokens.css`.
- **All asset filenames lowercase-with-hyphens.** Pages serves from Linux and is
  case-sensitive; macOS is not. `Junnie.png` referenced as `junnie.png` works locally and
  404s in production. Everything under `assets/` already follows this — keep it that way.
- **Keep the empty `.nojekyll` at the repo root.** Without it, Jekyll silently drops files
  and folders starting with an underscore.

The repo is public. Never commit anything with a home address, phone number, or unpublished
photos in it.

## Gotchas

- Sprites need `image-rendering: auto`. The art is deliberately smooth, not pixel art —
  applying `pixelated` fights the brief.
- Pastel palettes fail WCAG AA contrast constantly. Check any new text/background pairing
  against a contrast checker rather than assuming it passes.
- Mobile Safari is a primary target. Test `100vh`, tap delay, and `:hover` styles there —
  hover states that hide information are broken on touch devices.

## Working style

- When a change spans more than two files, outline the plan before writing code.
- After changes, say what to look at in the browser to verify it worked.
- If something in the PRD conflicts with a request in chat, say so rather than silently
  picking one.
