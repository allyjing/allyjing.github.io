/* Repo path: src/data/content.js
 *
 * ALL copy, alt text, projects and links live here. No text is hardcoded in HTML or in
 * anything under engine/ (PRD R31). Adding a project is a one-object edit.
 *
 * Alt text counts as copy and belongs here too — every image needs a meaningful one.
 */

/* The name comes from the painted sign above the door. The PRD and this repo still
 * call the project "Jingwen Bakery"; the shop in the artwork is Peachy Sweets, and
 * the shop wins — a visitor reads the sign, not the spec. */
export const site = {
  name: 'Jingwen Huang',
  title: 'Peachy Sweets Bakery',
  tagline: 'A small bakery, and everything I have been working on.',
};

export const contact = {
  // Verbatim, do not paraphrase. The brief supplied `northeatern.edu`, a typo.
  // Jingwen confirmed on 2026-09-13 that this address is correct (see CLAUDE.md).
  email: 'huang.jingwen@northeastern.edu',
  linkedin: 'https://www.linkedin.com/in/allyjing/',
};

export const actorAlt = {
  jingwen: 'Jingwen, standing outside the bakery',
  junnie: 'Junnie, an orange tabby cat, sitting by the fountain',
};

export const sceneAlt = {
  exterior: 'A small pastel bakery with a garden and a stone fountain',
  interior: 'Inside the bakery, five tables each holding a dessert',
};

/* Backdrops are decorative: the location label already states the place in text, so
 * announcing it twice is noise for a screen reader. Empty alt is deliberate, not missing. */
export const backdropAlt = '';

/* The two garden signs (R20, R21). The email one is a plain mailto plus a copy
 * button — deliberately NOT obfuscated with JavaScript, which breaks it for screen
 * readers. Spam scraping is an accepted tradeoff; making a recruiter retype an
 * address is worse. */
export const signs = {
  linkedin: {
    label: 'LinkedIn',
    href: contact.linkedin,
    ariaLabel: 'Jingwen on LinkedIn, opens in a new tab',
  },
  /* One button that copies, rather than a mailto link with a Copy button beside it.
   *
   * ⚠️ This is a deliberate departure from PRD R21, which specifies both. Asked for
   * directly. The cost is that a recruiter can no longer click to open their mail
   * client — they get the address on the clipboard and have to paste it. The address
   * is still in the accessible name, so it is readable rather than hidden, which is
   * the part R21 actually cares about. */
  email: {
    label: 'Email',
    copyText: contact.email,
    ariaLabel: `Copy Jingwen's email address, ${contact.email}`,
    copied: 'Copied!',
  },

  /* ⚠️ THIS IS THE ONLY RESUME LINK ON THE SITE NOW. It is mounted TWICE by
   * scenes.js — as a second board on the LinkedIn post outdoors, and on the
   * checkout counter indoors — which is what replaced the top-right corner link.
   * See "The recruiter escape hatch is a sign now" in CLAUDE.md before touching it.
   *
   * It points at `resume.html`, the plain no-JavaScript page (R24), NOT at a PDF.
   * An earlier version of this board pointed at `assets/jingwen-huang-resume.pdf`,
   * which does not exist in the repo — a 404 for exactly the visitor the link is
   * there for. If a PDF is added later it goes BESIDE this, not in place of it.
   *
   * No leading slash, and the target is lowercase — GitHub Pages serves from Linux
   * and is case-sensitive. */
  resume: {
    label: 'Resume',
    href: 'resume.html',
    ariaLabel: "Jingwen's resume, a plain text page",
  },

  /* The post by the fountain, next to Junnie: the game. It opens a panel OUTDOORS,
   * by route — see gamePanels below. `id` gives the board a DOM id of
   * `open-<panel id>` so the panel can hand focus back to it on close, the way it
   * does for a table indoors. */
  feedJunnie: {
    id: 'feed-junnie',
    label: 'Feed Junnie!',
    href: '#/exterior/feed-junnie',
    ariaLabel: 'Play Feed Junnie!, a minesweeper game',
  },
};

/* The clock (R26) shows TWO things: the visitor's real wall-clock time, which keeps
 * ticking, and the name of the scene they are currently looking at. On arrival those
 * agree, because the scene is derived from their clock (R27). After they click to
 * cycle, the time stays true and the name tells them which view they have chosen. */
export const timeNames = {
  morning: 'Morning',
  noon: 'Noon',
  sunset: 'Sunset',
  night: 'Night',
};

export const chrome = {
  // Both readouts advance the same single value, so they say the same thing (R18).
  cycleHint: 'Change the time of day and the view',
};

/* The bakery door, and the way back out (R9). */
export const doors = {
  /* The arrow is part of the LABEL rather than a CSS pseudo-element, so it lives in
   * the data with every other piece of copy. It points RIGHT because the sign stands
   * on the grass to the LEFT of the door (sign x 23, door x 36-41) — asked for
   * directly, *"pointing right"*. Flip it if the sign ever crosses the path. Screen
   * readers read `ariaLabel` instead, so nobody hears "right arrow".
   *
   * `ariaLabel` must CONTAIN the visible words ("Please enter"), WCAG 2.5.3: someone
   * using voice control says what they see, "click Please enter", and a label of
   * "Go inside the bakery" gave them nothing to match. */
  enter: { label: 'Please enter →', href: '#/interior', ariaLabel: 'Please enter the bakery' },
  exit: { label: 'Back outside', href: '#/exterior', ariaLabel: 'Go back outside' },
};

/* The five tables (PRD D2). Each is a button that opens the overlay panel of the
 * same id in `panels` below — `projects` here pairs with `panels.projects`, and
 * with the route #/interior/projects. */
export const tables = [
  { id: 'experience', label: 'Experience', dessert: 'Croissant' },
  { id: 'projects', label: 'Projects', dessert: 'Souffle' },
  { id: 'photography', label: 'Photography', dessert: 'Macarons' },
  { id: 'life', label: 'About me', dessert: 'Tiramisu' },
  { id: 'arts', label: 'Arts', dessert: 'Layer cake' },
];

/* Which sprite sits on each table. The mapping is PRD D2 and it is not arbitrary —
 * a croissant is laminated, built in layers over time, for Experience; a souffle is
 * exacting and collapses if rushed, for Projects; macarons are colour matched in
 * rows like a contact sheet, for Photography.
 *
 * GENERATED art, keyed and cropped by assets/source/key-desserts.py from the prompts
 * in assets/PROMPTS.md §10-17. They replaced a set drawn in code, which replaced a
 * set of CSS pseudo-elements before that.
 *
 * These are `.webp`, not `.png`: they carry alpha and soft shading, which is the
 * worst case for PNG — the keyed masters were 140-355 KB each for something drawn at
 * about 50px. key-desserts.py exports them at 240px tall in WebP, under 14 KB each.
 *
 * ⚠️ Life is TIRAMISU, not the bolo bao PRD D2 names. Swapped on Jingwen's say-so —
 * "i switched bolo bun to tiramisu bc i like tiramisu more" — which also voids the
 * milk-tea pairing's original reasoning; see tableDrink below. */
export const dessertSprite = {
  experience:  'dessert-croissant',
  projects:    'dessert-souffle',
  photography: 'dessert-macarons',
  life:        'dessert-tiramisu',
  arts:        'dessert-cake',
};

/* A drink beside the dessert on SOME tables, not all. Three of five, deliberately:
 * a drink on every table makes five identical place settings and the eye stops
 * reading them as separate tables, which is the one thing the room has to do.
 *
 * The pairings are ones a bakery would actually serve: coffee with the croissant,
 * matcha with the cake, and bubble milk tea with the tiramisu.
 *
 * ⚠️ That last one used to be milk tea with a bolo bao, which is the Hong Kong cafe
 * pairing the bun comes from. The bun is now tiramisu, so that reasoning is gone and
 * the pairing is only "these two look good together" — tiramisu is already a coffee
 * dessert, and the coffee cup is taken by Experience. Worth revisiting if a fourth
 * drink is ever generated.
 *
 * An id missing from here means no drink. Do not add an entry with a falsy value. */
/* A per-sprite height correction, for when the generator drew something at the wrong
 * size relative to the rest of the set.
 *
 * key-desserts.py crops one shared VERTICAL box, which is the right default: a tall
 * glass fills it and a squat tiramisu does not, so the generator's own sense of
 * relative size is preserved. But the cake slice came back drawn edge to edge in its
 * frame, so it rendered exactly as tall as the glass beside it — measured, the
 * tiramisu is 0.65 of its drink's height and the cake was 1.0 of its own. A slice of
 * cake that tall is enormous.
 *
 * 1 means "as the generator drew it". Only list a sprite that needs correcting, and
 * correct it here rather than by re-cropping — the shared box is what keeps every
 * baseline on one row. */
export const dessertScale = {
  arts: 0.75,        // the cake slice, which came back as tall as a tumbler
};

/* Sprites that were generated WITH a plate already drawn in, so the CSS plate has to
 * be turned off for them — two plates is worse than either. The prompts ask for no
 * plate; a generator does what it likes. Check a new sprite before adding it here. */
export const dessertHasOwnPlate = {
  life: true,          // the tiramisu arrived on a blue plate
};

export const tableDrink = {
  experience: 'drink-coffee',
  life:       'drink-milk-tea',
  arts:       'drink-matcha',
};

/* The widths every photograph is exported at, smallest first. engine/panel.js turns
 * a photo's `slug` plus this list into a `srcset`, so the browser picks the file that
 * fits the box it is actually drawn into rather than always taking the largest.
 *
 * 480 is the grid thumbnail, 960 covers a thumbnail on a 2x screen, 1600 is what the
 * lightbox opens. Changing this list means re-exporting every photo — the files are
 * `assets/photos/<slug>-<width>.webp` and a missing one is a 404, not a fallback. */
export const photoWidths = [480, 960, 1600];

/* The portrait in the Life menu is drawn at 7rem — 112px — and never opens in the
 * lightbox, so it gets its own pair rather than the gallery's three widths.
 *
 * ⚠️ These used to be 240 and 480 and it looked soft. At 240 the arithmetic only just
 * works: a 112px box on a 2x screen needs 224 device pixels, so the browser served
 * the 240 file with 7% of headroom, and a FACE downscaled from a 1700px crop in one
 * step and encoded lossily at that size shows it. 480 is the smallest file now, which
 * covers up to a 4x screen, and a whole 34 KB is not worth being stingy about for the
 * one photograph of her on the site. */
export const portraitWidths = [480, 720];

/* The portrait is a fixed 7rem square on a wide card and 5.5rem on a phone; it never
 * grows with the viewport, so `sizes` is a plain length rather than a vw fraction. */
export const portraitSizes = '(min-width: 30rem) 7rem, 5.5rem';

/* How wide a grid thumbnail actually ends up, as a CSS length. This is the `sizes`
 * attribute, and it is not decoration: a srcset without sizes makes the browser
 * assume the image fills the viewport and download far more than it needs.
 *
 * TWO to a row now rather than three or four, so these are wider than they were and
 * this value had to grow with them. The card is min(680px, 90vw) with --space-4 of
 * padding, so a two-up thumbnail lands at about 20rem on a wide screen and a bit
 * under half the viewport on a phone. Keep it in step with the grid in panel.css. */
export const photoSizes = '(min-width: 46rem) 20rem, 44vw';

/* The same idea for a showcase card's cover image. Same width as a photo thumbnail
 * on a wide screen — both grids are two-up — but nearly the full viewport on a
 * phone, where the cards drop to one column and the photographs do not. */
export const cardSizes = '(min-width: 46rem) 20rem, 88vw';

/* A project photo shown WHOLE, one to a row (`layout: 'whole'` — the CADodile flow
 * chart). It spans the card, so it is twice a thumbnail's width. */
export const wholeSizes = '(min-width: 46rem) 40rem, 88vw';

/* Every panel's copy (PRD R31). Keyed by the table id in `tables` above — the same
 * string is the URL segment in #/interior/projects and the DOM id of the button
 * that opens it, so one typo fails loudly instead of opening nothing.
 *
 * `kind` selects the renderer in engine/panel.js. There are three:
 *
 *   'entries'   headed articles with a meta line and bullets. Optionally grouped —
 *               see Experience, which separates work from clubs.
 *   'gallery'   photographs in SETS, each set with its own description, and a
 *               lightbox over the lot. Photography only.
 *   'showcase'  an index of cards that each open an in-depth page of their own at
 *               #/interior/projects/<slug>. Projects only.
 *
 * A panel declares one kind and carries only that kind's keys.
 *
 * ⚠️ WHOSE WORDS ARE THESE. Experience and the project bullets are Jingwen's resume.
 * The Photography set descriptions, the project About/Challenge/Result prose, and
 * both intros are her own writing, carried over verbatim from jingwen.lovable.app.
 * Per-photo captions and the short card summaries are descriptive lines written for
 * this site. The Life panel is a DRAFT and is marked as one below. Keep track of the
 * difference: replacing her prose with a paraphrase loses the thing that makes the
 * site hers.
 */

/* Matches the resume, Resume_JingwenH_Mach.pdf (2026-11-02), and uses its two
 * headings as the groups — asked for directly: the panel should "match the resume".
 * One panel, two groups, because paid and lab work answer a different question from
 * the team and the volunteering (asked for earlier: "add experience and
 * clubs/volunteering together").
 *
 * Every bullet is hers, verbatim from that resume. CADodile and Arcadium are on the
 * resume under Engineering Experience too, but they have their own pages in Projects,
 * so they are not repeated here. Makers Club and the Oakland Ambassador job were
 * taken off with the old resume. */
export const panels = {
  experience: {
    title: 'Experience',
    kind: 'entries',
    intro: 'Where I work, test, build, and volunteer.',
    groups: [
      {
        label: 'Engineering experience',
        entries: [
          {
            heading: 'Student Helper (Red Vest)',
            meta: 'Northeastern College of Engineering Makerspace · Boston, MA · June 2026 – Present',
            bullets: [
              'Coach 30–45 first-year engineering students daily through cornerstone design projects, diagnosing why builds fail, proposing alternative approaches, and fabricating custom parts to unblock them.',
              'Lead woodshop workshops on the laser cutter, band saw, drill press, scroll saw, and belt/disc sander.',
            ],
          },
          {
            heading: 'Tensile and Photoelastic Stress Testing',
            meta: 'Mechanics of Materials Lab, Northeastern University · Boston, MA · October 2026',
            bullets: [
              'Ran unload–reload tensile tests on steel, analyzing force–displacement data in MATLAB to extract modulus, 0.2% offset yield (273 MPa), and ultimate strength within 8% of reference.',
              'Traced a 78% low modulus to tester compliance by comparing sample and measured stiffness; mapped stress concentrations around a hole and fillets with a polariscope.',
            ],
          },
          {
            heading: 'Architecture Coursework',
            meta: 'Citrus College · Glendora, CA · August 2023 – August 2024',
            bullets: [
              'GPA: 4.00/4.00; 10 credits transferred to Northeastern.',
              'Completed Mechanical Drawing, Introduction to Engineering, and Introduction to Maya Practices.',
            ],
          },
        ],
      },
      {
        label: 'Leadership and activities',
        entries: [
          {
            heading: 'Powertrain Subteam Member — Northeastern Electric Racing',
            meta: 'Formula SAE Electric · Boston, MA · September 2026 – Present',
            bullets: [
              'Built an Allen wrench organizer for the team bay’s tool drawer as a 3-person onboarding project.',
            ],
          },
          {
            heading: 'STEM Mentor — Science Club for Girls',
            meta: 'Amigos School · Cambridge, MA · September 2026 – Present',
            bullets: [
              'Deliver 2-hour weekly chemistry and math sessions to a classroom of about 25 K–8 girls.',
            ],
          },
        ],
      },
    ],
  },

  /* The showcase. `items` replaces `entries` — see `kind` above.
   *
   * `slug` is the third URL segment: #/interior/projects/arcadium. It is also the
   * DOM id of the card, so a typo fails loudly rather than opening a blank page.
   *
   * `cover` and `photos` are photo slugs, resolved the same way the gallery's are —
   * assets/photos/<slug>-<width>.webp at every width in `photoWidths`. An item with
   * no `cover` gets a drawn placeholder tile rather than a broken image, so a project
   * with nothing photographed still sits properly in the grid. */
  projects: {
    title: 'Projects',
    kind: 'showcase',
    intro: 'Five things I have designed and built. Open one to read how it went.',
    items: [
      {
        slug: 'arcadium',
        title: 'Arcadium',
        subtitle: 'Portable arcade game · Most Favorited Game',
        year: '2025',
        client: 'Northeastern University',
        tools: 'Raspberry Pi Pico · Python · laser cutting · AutoCAD',
        summary: 'A laser-cut arcade light game that dispenses candy when you win.',
        cover: 'arcadium-built',
        sections: [
          {
            title: 'The problem',
            body: [
              'Problem Statement: The problem/need is that entertainment systems became way too complicated. There are currently no simple and portable systems. This is important because modern users, especially students and hobbyists, seek fun, hands-on ways to explore electronics. Currently available designs are 3Ds and phones however many are way too big or expensive. The users need a design that is simple and affordable. Our solution will integrate the Raspberry Pi Pico to sense, react, display, and engage users through light, sound, and motion and will be interactive, portable, and user-friendly, within constraints of size, cost, and available components.',
            ],
          },
          {
            title: 'What was hard',
            body: [
              'We encountered many challenges when creating this project. Some of our challenges included not having enough pico pins — as we only had one microcontroller it is physically not possible to include all three components: 16 LED lights, LCD screen, and a servo. Additionally, the candy dispenser had malfunctions with candy falling out all at once, getting stuck, and the servo disconnecting.',
            ],
          },
          {
            // From what she said in chat 2026-10-10, written up semi-formally at her request.
            title: 'Hardware limitations',
            body: [
              'We did not have enough Picos to power every LED in the ring, so we made a deliberate trade-off: roughly four LEDs at the end of the ring were left unlit.',
            ],
            photos: [
              { slug: 'arcadium-pico', width: 1200, height: 1600,
                alt: 'Close up inside the plywood ring: one Raspberry Pi Pico on a breadboard, with bundles of jumper wires running out to the red LEDs around the rim',
                caption: 'A single Pico on the breadboard, wired to every LED in the ring.' },
              { slug: 'arcadium-ring-wired', width: 1200, height: 1600,
                alt: 'The LED ring from above on a workbench, the Pico in the middle and the button box taped to one side, with wires trailing off the table',
                caption: 'The LED ring fully wired during assembly.' },
            ],
          },
          {
            title: 'How it turned out',
            body: [
              'The game designed to resemble an arcade light game machine. The concept is for players to hit the displayed LED light number when the light shines on the said LED. As the rounds increase, the speed of the traveling LED lights will also increase. When players win the game (passing 5 rounds), candy will be dispensed on the side as a winning prize for the player.',
            ],
            videos: [
              { src: 'assets/videos/arcadium-play.mp4', poster: 'assets/videos/arcadium-play-poster.webp',
                width: 540, height: 960,
                label: 'A round of Arcadium being played: the screen reads Round 1, Hit LED 9, and a finger presses the button',
                caption: 'Gameplay: the LCD indicates which LED the player must hit.' },
              /* Hosted on YouTube (unlisted) rather than in the repo: the file was 55 MB. */
              { youtube: 'P21iywc9xA0',
                width: 960, height: 540,
                label: 'Arcadium: Portable Arcade Game (YouTube video)',
                caption: 'Final project video presenting the team, the build, and the game (approximately seven minutes).' },
            ],
          },
        ],
        photos: [
          { slug: 'arcadium-cardboard', width: 1600, height: 1600,
            alt: 'An early cardboard model of the cabinet, a round drum with a button box on the front, held together with blue painter’s tape',
            caption: 'The initial cardboard prototype.' },
          { slug: 'arcadium-built', width: 1200, height: 1600,
            alt: 'The finished Arcadium cabinet in laser-cut plywood, with a ring of red LEDs around a round window and two buttons on a side panel',
            caption: 'The finished cabinet: laser-cut plywood with slotted joints.' },
          { slug: 'arcadium-front', width: 1200, height: 1600,
            alt: 'The cabinet seen head on, the LED ring and breadboard visible behind its round window, with a red and a green button below',
            caption: 'Front view of the LED ring and the two player buttons.' },
          { slug: 'arcadium-inside', width: 1600, height: 1200,
            alt: 'The cabinet opened up from above, showing the Raspberry Pi Pico, a breadboard and ribbon wiring behind the LED ring',
            caption: 'The interior: a single Pico, with too few pins for every component.' },
          { slug: 'arcadium-wiring', width: 1600, height: 1485,
            alt: 'Hands wiring the LED ring inside the open plywood cabinet, the Pico and breadboard sitting in the base',
            caption: 'Wiring the LED ring by hand.' },
          { slug: 'arcadium-assembling', width: 1200, height: 1600,
            alt: 'The cabinet part assembled on a workbench, the LED ring wired, the button box in front and the back panel and candy tower standing behind',
            caption: 'Partial assembly, with the candy dispenser tower installed at the back.' },
        ],
      },
      {
        slug: 'cadodile',
        title: 'CADodile',
        subtitle: 'STEM trivia game for a 5th-grade classroom',
        year: '2026',
        client: 'Northeastern University · Melrose Leadership Academy',
        tools: 'Raspberry Pi Zero 2 WH · Python (Kivy) · SolidWorks · laser cutting · 3D printing',
        summary: 'A multiplayer trivia machine built for a real classroom, for about $87.',
        cover: 'cadodile-painted',
        sections: [
          {
            // The team's problem statement, verbatim from the design notebook
            // (daily log 1/28/26, completing M1). She supplied it as a screenshot.
            title: 'The problem',
            body: [
              'Fifth grade students at Melrose Leadership Academy (MLA) are the primary users of this project, with their teachers serving as key stakeholders who influence how the STEM game will be used in a classroom environment. Additional stakeholders include students with diverse learning needs (such as different ability levels, language backgrounds, or learning styles), school staff supporting classroom structure, and our engineering team, CADodiles, responsible for producing a safe, functional prototype. These users and stakeholders need a STEM game that is inclusive, engaging, and accessible, while also being easy for teachers to set up, explain, and use for a structured learning lesson. Based on initial research, effective educational games for this age group should include meaningful feedback, balanced challenge, collaboration opportunities, and follows the CommonCore, EUREKA, and FOSS (Full Option Science System) Fifth Grade structure that supports students without relying on addictive or unfair reward structures.',
              'The core challenge this project addresses is that many existing STEM learning games do not consistently meet the needs of real elementary classrooms: too reading-heavy, not accessible, does not follow grade-level standards, or engagement problems. Addressing this gap is important because inclusive STEM experiences at a young age can support cognitive growth and build confidence through mastery.',
              'The goal of this project is to design and prototype a safe, low-cost, interactive STEM game that integrates 4–5 electronic components from the Pico kit and supports active learning through user-centered design. Key functions of the toy should include clear instructions, simple and intuitive interaction, feedback that helps students understand outcomes, and an engaging system that supports classroom time constraints. Success will be measured by whether the game is accessible and enjoyable for students, demonstrates meaningful STEM learning outcomes aligned with classroom expectations, and creates an experience that encourages participation, collaboration, and persistence rather than confusion or disengagement.',
            ],
          },
          {
            title: 'What it is',
            body: [
              'Led CAD modeling for a 5-person team, designing a laser-cut plywood enclosure and four game boards, and producing assembly and exploded-view documentation the team built from.',
              'Integrated a Raspberry Pi Zero 2 WH, servo dispenser, 16×2 LCD, and WS2812B LED strip behind a custom Kivy GUI, bench-testing each subsystem before deployment with 5th graders.',
            ],
          },
          {
            title: 'Game flow',
            body: [
              'The game runs from power-on to the final scores. Players choose single-player or multiplayer mode, select a chapter, and answer questions in turn. Each correct answer earns a point and triggers the dispenser to release a block.',
            ],
            layout: 'whole',
            photos: [
              { slug: 'cadodile-flowchart', width: 842, height: 1600,
                alt: 'Flow chart of the game. Start, load the UI and hardware, show the home screen. The player chooses single player, multiplayer (choose a player count) or settings, which returns home. Then chapter selection, generate questions and reset scores, display a question. A correct answer gives one point plus hardware and shows "correct"; a wrong one gives zero points and shows the correct answer. Advance to the next player; if there are more questions, loop back, otherwise show the end screen and final scores, then stop.',
                caption: 'Flow chart of the game logic.' },
            ],
          },
          {
            // From what she said in chat 2026-10-10, written up semi-formally at her request.
            title: 'Redesigning the dispenser',
            body: [
              'The original design relied on a scissor lift to move the game pieces, but our 3D printers could not achieve the fine precision its parts required. I therefore designed a replacement mechanism. After researching methods for moving an object from one point to another, I settled on a water wheel. The wheel has three wings, the configuration that fits the Lego-style game pieces.',
            ],
            photos: [
              { slug: 'cadodile-scissor-lift', width: 1600, height: 1025,
                alt: 'CAD model of the first dispenser box, front and angled views, with a scissor lift mechanism tilted inside it in light blue',
                caption: 'The initial design, built around a scissor lift too fine to 3D print.' },
              { slug: 'cadodile-cardboard', width: 1028, height: 1600,
                alt: 'A cardboard mock-up of the dispenser with handwritten tape labels: a funnel for the pieces at the top, a ramp in the middle and a collecting box at the bottom',
                caption: 'Cardboard mock-up showing the funnel, ramp, and collection box.' },
              { slug: 'cadodile-wheel-cad', width: 1600, height: 1165,
                alt: 'A water wheel modelled in Fusion 360: a central hollow shaft with three flat wings',
                caption: 'The three-wing water wheel, modelled in Fusion 360.' },
              { slug: 'cadodile-wheel-print', width: 1200, height: 1600,
                alt: 'A 3D-printed teal water wheel held in a hand over a cutting mat',
                caption: 'The 3D-printed water wheel.' },
              { slug: 'cadodile-drawing', width: 1600, height: 1033,
                alt: 'The Dispenser Box Assembly drawing: the screen, the water wheel mounted on a Tower Pro MG90S micro servo, the Raspberry Pi Zero and a buzzer, and an exploded view of the plywood enclosure',
                caption: 'Dispenser assembly drawing, with the water wheel mounted on the servo.' },
            ],
          },
          {
            // Told in chat 2026-10-10.
            title: 'My contributions',
            body: [
              'I led the laser cutting and 3D printing, designed the water wheel mechanism, and produced the Lego-style blocks and the game boards. The whole team contributed to assembly.',
            ],
            photos: [
              { slug: 'cadodile-old-gameboard', width: 1600, height: 1435,
                alt: 'An early sloped plywood game board holding orange and purple printed blocks',
                caption: 'An early game board prototype.' },
              { slug: 'cadodile-board-cut', width: 1600, height: 1415,
                alt: 'A freshly laser-cut plywood game board with a recessed square tray',
                caption: 'A laser-cut game board before painting.' },
              { slug: 'cadodile-board-blocks', width: 1200, height: 1600,
                alt: 'A purple painted game board filled with printed blocks in orange, lime, lilac, pink and white, the painted CADodiles lid behind it',
                caption: 'A finished game board filled with printed blocks.' },
              { slug: 'cadodile-assembling', width: 1200, height: 1600,
                alt: 'Two team members assembling the laser-cut plywood enclosure at a makerspace bench, with a mallet and loose parts on the table',
                caption: 'Team assembly of the enclosure.' },
            ],
          },
          {
            title: 'What was hard',
            body: [
              'Designing a system that balanced curriculum alignment, classroom usability, and reliable mechanical operation was the primary challenge. The original dispenser cut did not account for HDMI cable clearance below the LCD, requiring iteration of the enclosure dimensions. The 180° servo constraint was discovered late in the process, forcing a back-and-forth dispensing motion rather than continuous rotation. Internal ramp guides had to be added to direct game pieces toward the exit chute and prevent jamming. Coordinating laser cutting, SolidWorks revisions, electronics assembly, and painting in parallel — without team members interfering with one another — was an additional logistical challenge.',
            ],
          },
          {
            title: 'How it turned out',
            body: [
              'The prototype was successfully demonstrated at the Milestone 6 showcase and met all core functional requirements. The Kivy application launched correctly, multiplayer gameplay was executed across six 5th-grade student groups, and the servo dispensing mechanism operated consistently without jamming. Setup time from power-on to gameplay was approximately 2–3 minutes. Students demonstrated increased engagement, collaboration, and persistence, frequently using strategies like mental math, scratch paper, and peer discussion. Total prototype cost was approximately $86.57, well within the low-cost classroom constraint. The system supported diverse learning styles and was rated safe for supervised classroom use.',
            ],
            videos: [
              { src: 'assets/videos/cadodile-demo.mp4', poster: 'assets/videos/cadodile-demo-poster.webp',
                width: 960, height: 540,
                label: 'The CADodile demo: the painted dispenser, lid and game boards being shown and played',
                caption: 'Milestone 6 demonstration.' },
            ],
          },
          {
            // The team's user-testing notes, from the design notebook PDF. Sub-bullets
            // are folded into their parent line; the wording is otherwise theirs.
            title: 'User testing feedback',
            body: [
              'We tested the final prototype with 5th-grade students and their teachers at the Northeastern Oakland Makerspace, evaluating its engagement, usability, and learning effectiveness.',
            ],
            photos: [
              { slug: 'cadodile-testing', width: 1200, height: 1600,
                alt: 'Students gathered around a table with the blue CADodile dispenser and four colour-coded game boards, one reading from a sheet of paper',
                caption: 'User testing with students.' },
              { slug: 'cadodile-playing', width: 1200, height: 1600,
                alt: 'Students at a table answering on lined paper beside the dispenser and two game boards',
                caption: 'Students working through answers on paper.' },
              { slug: 'cadodile-student-board', width: 834, height: 1600,
                alt: 'A student holding up a red game board filled with printed blocks',
                caption: 'A student with a completed game board.' },
            ],
            lists: [
              { label: 'Engagement', bullets: [
                'Most students were immediately interested when introduced to the game',
                'High excitement when blocks were dispensed (physical reward system worked well)',
                'Students stayed engaged longer when playing in groups',
                'Some students lost focus during longer question cycles',
              ] },
              { label: 'Ease of use', bullets: [
                'Students quickly understood the basic objective of the game',
                'Minimal instruction was needed to start playing',
                'Some confusion occurred when navigating the UI and answering questions, and in understanding when it was their turn',
              ] },
              { label: 'The hardware', bullets: [
                'The block dispenser was a major highlight',
                'Students enjoyed watching the mechanism move and physically collecting blocks',
                'Occasional hesitation when blocks did not dispense immediately',
                'Some students tried to manually interact with the mechanism',
              ] },
              { label: 'Playing together', bullets: [
                'Students naturally formed teams and collaborated',
                'Encouraged discussion when answering questions',
                'Competitive elements increased engagement',
                'Some dominant players took over decision-making',
              ] },
              { label: 'Learning', bullets: [
                'Students were able to answer questions with peer discussion',
                'The game encouraged thinking rather than guessing',
                'Some questions were too easy for certain students and too difficult for others',
              ] },
              { label: 'What we would change', bullets: [
                'Add a clear turn indicator system (LED or screen prompt)',
                'Improve response feedback timing (faster reward delivery)',
                'Adjust question difficulty levels (tiered system)',
                'Add rules or mechanics to ensure equal participation',
                'Reinforce “do not touch the mechanism” through design or enclosure',
              ] },
            ],
          },
        ],
        photos: [
          { slug: 'cadodile-painted', width: 1200, height: 1600,
            alt: 'The finished CADodile dispenser, a tall plywood cabinet painted sky blue with pixel clouds, question blocks and a green ground strip, with a screen window and a dispenser opening',
            caption: 'The finished, hand-painted dispenser.' },
          { slug: 'cadodile-painted-side', width: 1200, height: 1600,
            alt: 'The painted dispenser from the other side, showing the screen and the dispenser opening at the bottom',
            caption: 'Side view showing the screen and the dispenser opening.' },
          { slug: 'cadodile-painted-back', width: 1200, height: 1600,
            alt: 'The back of the painted dispenser: pixel clouds, question blocks and brick ledges over a green ground strip',
            caption: 'The back panel, painted in a video-game style.' },
          { slug: 'cadodile-lid', width: 1200, height: 1600,
            alt: 'The sliding lid, painted blue with a cartoon crocodile on a gear and the word CADodiles',
            caption: 'The sliding lid, featuring the CADodiles mascot.' },
          { slug: 'cadodile-painted-inside', width: 1200, height: 1600,
            alt: 'The dispenser opened from the back, painted black inside, with the ramp, the electronics and the cabling visible',
            caption: 'Interior view of the ramp, electronics, and wiring.' },
          { slug: 'cadodile-unpainted', width: 1200, height: 1600,
            alt: 'The unpainted plywood dispenser on a workbench, the screen fitted and printed blocks sitting in the opening at the bottom',
            caption: 'The unpainted enclosure with the screen installed.' },
          { slug: 'cadodile-inside', width: 1200, height: 1600,
            alt: 'The unpainted dispenser with one side off, showing the taped-in screen, the Pi and the ramp, and printed blocks at the bottom',
            caption: 'Mid-build, with one side panel removed.' },
          { slug: 'cadodile-dispenser', width: 1124, height: 1600,
            alt: 'The finished CADodile dispenser: a tall blue and green hand-painted plywood cabinet with a screen window, labelled sliding lid, LCD and dispenser chute',
            caption: 'The finished dispenser, painted by hand. Labels mark the sliding lid, the LCD and the chute.' },
          { slug: 'cadodile-boards', width: 1600, height: 1198,
            alt: 'Two of the colour-coded game boards, one blue and one purple, sitting on a workbench',
            caption: 'Two of the four colour-coded boards.' },
          { slug: 'cadodile-circuit', width: 1600, height: 968,
            alt: 'A wiring diagram of the Raspberry Pi Zero 2 W with a servo, an LED strip and a buzzer, each connection labelled with its GPIO pin',
            caption: 'The wiring, drawn out: servo, LED strip and buzzer off a Pi Zero 2 W.' },
        ],
      },
      {
        slug: 'flywheel-shooter',
        title: 'Tennis Ball Flywheel Shooter',
        subtitle: 'Motorised launcher, speed and angle adjustable',
        year: 'Feb. 2026 – Present',
        client: 'Self-directed project',
        tools: 'Onshape · Fusion 360 · CNC router · 3D printing · Raspberry Pi 5 · ESP32 · Python',
        summary: 'A flywheel launcher for tennis practice. Still being built.',
        sections: [
          {
            title: 'What it is',
            body: [
              'A flywheel-based tennis ball launcher designed to shoot tennis balls at adjustable speeds and angles. This project explores the mechanics of flywheel propulsion systems and applies engineering principles to create a functional, portable sports training tool.',
              'Design and build a motorized flywheel test rig in Onshape and Fusion 360, iterating flywheel geometry and housing tolerances across CNC-routed and 3D-printed revisions.',
              'Measure fit on each revision and adjust the CAD before re-manufacturing, working toward repeatable launches without a sponsor or assigned mentor.',
              'Program a Raspberry Pi 5 and ESP32 in Python to command motor speed, sequence firing, and pass commands wirelessly between boards for remote operation.',
            ],
          },
          {
            title: 'What is hard',
            body: [
              'Key challenges include achieving consistent ball velocity, designing a reliable feeding mechanism, and ensuring the flywheel assembly is balanced to minimize vibration and maximize energy transfer to the ball.',
            ],
          },
          {
            title: 'Where it is now',
            body: [
              'Work in progress — this project is currently under development. Updates will be shared as the build progresses.',
            ],
          },
        ],
        photos: [],
      },
      {
        // Asked for 2026-10-10: "I created a chair, milled it out, and assembled it".
        // The year is from the photos' dates (March 2026).
        slug: 'cnc-chair',
        title: 'CNC Chair',
        subtitle: 'Designed, milled and assembled',
        year: '2026',
        tools: 'Fusion 360 · Techno CNC router · plywood',
        summary: 'A plywood chair, designed in Fusion 360 and cut on a CNC router.',
        cover: 'cnc-chair-side',
        sections: [
          {
            title: 'What it is',
            body: [
              'I designed a plywood chair in Fusion 360, nested all of its parts on a single sheet, and milled them on a Techno CNC router. I then assembled the chair, which is held together by slotted joints.',
            ],
          },
        ],
        photos: [
          { slug: 'cnc-chair-side', width: 1200, height: 1600,
            alt: 'A plywood chair with a tall slender back and a square seat, standing on a concrete makerspace floor beside a stool',
            caption: 'The finished chair.' },
          { slug: 'cnc-chair-toolpath', width: 1600, height: 1198,
            alt: 'Fusion 360 CAM setup for Jing Chair v4.1: every chair part nested on one rectangular sheet, with a 2D contour toolpath for a Techno CNC HD2 router',
            caption: 'CAM setup in Fusion 360, with every part nested on one sheet for the CNC router.' },
          { slug: 'cnc-chair-front', width: 1200, height: 1600,
            alt: 'The plywood chair from the front, showing the slotted joints where the seat, legs and stretchers lock together',
            caption: 'Slotted joints lock the seat, legs, and stretchers together.' },
        ],
      },
      {
        slug: 'peachy-sweets',
        title: 'Peachy Sweets Bakery',
        subtitle: 'This site',
        year: '2026',
        client: 'Personal project',
        tools: 'HTML · CSS · JavaScript · no framework',
        summary: 'The site you are reading, built as a small browser game.',
        // Screenshots of the live site itself, taken 2026-10-06 at sunset.
        cover: 'peachy-sweets-exterior',
        sections: [
          {
            title: 'What it is',
            body: [
              'Built this site as a small browser game: a walkable exterior, a time-of-day system tied to four Los Angeles landmarks, and an interior hub. No framework and no build step.',
              'Rendered with DOM elements and CSS transforms rather than canvas, so links, focus order and screen readers keep working.',
            ],
          },
        ],
        photos: [
          { slug: 'peachy-sweets-exterior', width: 1600, height: 900,
            alt: 'The bakery website at sunset: a white bakery with a pink awning and a Peachy Sweets Bakery sign, Jingwen and her cat Junnie outside, and the Laguna Beach coast behind',
            caption: 'Outside the bakery, at sunset.' },
          { slug: 'peachy-sweets-interior', width: 1600, height: 900,
            alt: 'Inside the bakery website: five cafe tables, each with a dessert and a label (Experience, Projects, Photography, About me, Arts), and a Resume card on the counter',
            caption: 'Inside, where each table opens a section.' },
        ],
        links: [
          { label: 'Source on GitHub', href: 'https://github.com/allyjing/allyjing.github.io' },
        ],
      },
    ],
  },

  /* The gallery, in SETS rather than one flat grid.
   *
   * Two photographs per row and a description above each set — asked for directly:
   * a six-up grid of thumbnails made every picture tiny and left her own writing
   * about them sitting unused on the old site.
   *
   * The set titles, the two paragraphs under "Early Morning Sunrise", and the three
   * technical notes are HER words, verbatim. The per-photo captions are descriptive
   * lines written for this site — the lightbox needs one per photograph and she has
   * not written any.
   *
   * ⚠️ The lightbox arrows walk EVERY photograph in the panel, flattened across
   * sets in reading order, not just the set that was clicked. Two separate sets of
   * arrows would be a worse thing to explain than one continuous set. */
  photography: {
    title: 'Photography',
    kind: 'gallery',
    intro: 'My interest in photography began with the desire to preserve moments that often slip by unnoticed. In a fast-paced world, photography helps me slow down and capture the details, emotions, and environments that shape meaningful experiences. Photography became my way of slowing time down.',
    sets: [
      {
        title: 'Early Morning Sunrise',
        body: [
          'These photographs were taken during the golden hour just before and during sunrise, capturing the serene beauty of the early morning landscape. The warm, amber light casts long shadows across rolling hills, revealing the natural contours of the terrain while bathing everything in a soft, ethereal glow.',
          'The sunrise over the clouds captures a rare and breathtaking moment — standing above the fog line, watching the sun break through the horizon as a sea of clouds stretches endlessly below. The contrast between the deep silhouettes of the treeline and the radiant warmth of the sky creates a powerful sense of scale and stillness.',
        ],
        notes: {
          title: 'Technical Details',
          bullets: [
            'Shot on Fujifilm XS-20 with natural lighting',
            'Golden hour timing to capture warm, directional light',
            'Minimal post-processing to preserve authentic color and atmosphere',
          ],
        },
        photos: [
          { slug: 'sunrise-over-the-clouds', width: 1066, height: 1600,
            alt: 'The sun breaking the horizon above a flat sea of cloud, with a dark treeline in silhouette below',
            caption: 'The sun breaking through, above the fog line.' },
          { slug: 'red-sky-cloud-sea', width: 1600, height: 1200,
            alt: 'A band of red and orange cloud over a valley filled level with fog, dark hills on both sides',
            caption: 'A few minutes earlier — the fog sitting level in the valley.' },
          { slug: 'above-the-fog-line', width: 1600, height: 1200,
            alt: 'Pine trees on a ridge above a bank of cloud rolling in, pale early light',
            caption: 'Cloud coming over the ridge.' },
          { slug: 'golden-hour-ridge', width: 1066, height: 1600,
            alt: 'A grass hillside in low golden light, one lone tree on the crest, long shadows across the slope',
            caption: 'Long shadows across the hills, and one tree on the crest.' },
        ],
      },
      {
        /* No description: she has not written about these two, and inventing a
         * paragraph in her voice to fill the space would be worse than the gap. */
        title: 'The Coast',
        body: [],
        photos: [
          { slug: 'rocks-and-surf', width: 1600, height: 1600,
            alt: 'Surf breaking over a low rock shelf on a sand beach, pale sky meeting the sea at the horizon',
            caption: 'Surf over the rock shelf, almost no colour left in the sky.' },
          { slug: 'sandstone-bluffs', width: 1200, height: 1600,
            alt: 'Eroded sandstone bluffs above a rocky Southern California shoreline under a bright blue sky with white cloud',
            caption: 'Sandstone bluffs on the Southern California coast.' },
        ],
      },
    ],
    outro: 'Each image holds a sense of presence — a reminder of the headspace, energy, and quiet meaning that existed in that instant. A landscape washed in light, or an ordinary moment made extraordinary: photography lets me relive the world as I experienced it.',
  },

  /* The ABOUT ME panel (renamed from "Life" on 2026-10-05, asked for directly). Its
   * id stays `life` so the table, sprites, routes and checks did not all have to
   * move; only the words a visitor reads changed. Four tabs, also asked for: About
   * me, Hobbies, Locations, Absolutely adore.
   *
   * It is a JOURNAL with tabs down the side — asked for directly, in place of a
   * single long menu where everything stacked below everything else.
   *
   * ⚠️ NO SCHOOL. Makers Club, Science Club for Girls, the CADodile team and the
   * Red Vest job were all in here and have been taken out: "i should not be seeing
   * academic school clubs on there". They are not lost — every one of them already
   * appears in its proper place:
   *
   *   Makers Club, Science Club for Girls -> Experience, "Clubs and volunteering"
   *   Student Helper (Red Vest)           -> Experience, "Work"
   *   CADodile                            -> Projects
   *
   * Before adding anything here, ask whether it belongs to her coursework, her
   * clubs or her jobs. If it does, it goes in Experience or Projects, not here.
   *
   * Her friends are an ENTRY in Absolutely adore, with her own photographs —
   * asked for directly on 2026-10-05. The captions and alt text describe what is
   * in each picture and name nobody, because nobody in them has been named to us.
   *
   * ⚠️ Still a DRAFT, and still sourced rather than invented: her resume, her own
   * photographs, and the artwork in this repo. No made-up favourites, no guessed
   * hobbies. The tennis ball launcher is a school project and deliberately does NOT
   * appear as "she plays tennis".
   *
   * `slug` is the third URL segment — #/interior/life/hobbies — so a tab is
   * shareable and Back steps between tabs. Same mechanism the Projects showcase
   * uses. An unrecognised slug falls back to the first tab. */
  life: {
    title: 'About me',
    kind: 'journal',
    /* No panel `intro` here: her line sits UNDER HER NAME as `tagline` instead,
     * asked for directly ("it looks a bit off up at the top"). */
    portrait: {
      slug: 'jingwen-portrait',
      width: 480,
      height: 480,
      alt: 'Jingwen Huang, smiling, in front of a wall of ferns',
      name: 'Jingwen Huang',
      pronouns: '(she/her)',
      // "Bites", not "Bits" — a pun on the treats listed just below it. Her words.
      tagline: 'Bites and pieces that make life whole',
      /* Her favourites, in her words with spelling fixed. LOVER and ANYTHING are
       * capitalised on purpose — that is her emphasis, keep it. */
      favorites: {
        lead: 'As you can see from the theme, I am a LOVER of cafes and bakeries. Here are some of my favorites:',
        lists: [
          { label: 'Pastries', items: 'Macarons, buttered croissants, and pistachio soufflés' },
          { label: 'Drinks', items: 'Strawberry matcha lattes and peach oolong ANYTHING' },
        ],
      },
    },
    tabs: [
      {
        slug: 'about-me',
        label: 'About me',
        entries: [
          {
            title: 'Hi, I’m Jingwen',
            when: 'Los Angeles and Boston',
            body: [
              // Her words, 2026-10-05, with grammar and spelling fixed.
              'I’m a mechanical engineering student at Northeastern University. I previously studied architectural design at Citrus College during high school. I have an interest in manufacturing, thermodynamics, and materials. After graduation, I plan to pursue my master’s in mechanical engineering with a concentration in materials.',
              'This is my first website. I hope you find something sweet in this bakery as you learn more about me. ♡',
            ],
          },
          {
            title: 'This bakery',
            when: 'built from scratch',
            body: [
              'I built this bakery without a framework on purpose, because I wanted to understand what was actually happening rather than let a library do it for me.',
              // Asked for 2026-10-13.
              'This website is still a work in progress, and more is coming soon!',
            ],
          },
        ],
      },
      {
        slug: 'hobbies',
        label: 'Hobbies',
        entries: [
          {
            title: 'Photography',
            when: 'Fujifilm X-S20',
            body: [
              'I mostly shoot landscapes, and mostly early in the morning. The photos I keep almost always meant standing somewhere cold before the sun came up.',
              'I shoot fairly flat and barely edit afterward. The point is to bring back the color that was actually there, not a better one.',
            ],
          },
          {
            /* Her words, 2026-11-03: "im a dedicated minesweeper player since middle
             * school", with her rank and best time from a screenshot she supplied
             * (rank 108 297 of 5 777 570, 4.825 s, NF = no flags, set 28 Oct 2026).
             * Top 1.9% is 108297 / 5777570 = 1.874%, rounded; recompute if the rank changes.
             * The last line, pointing at Feed Junnie!, was written for this site. */
            title: 'Minesweeper',
            when: 'since middle school',
            body: [
              'I’m a dedicated Minesweeper player, and have been since middle school.',
              'My rank: 108,297 out of 5,777,570 players (top 1.9%), with a best time of 4.825 seconds, no flags.',
              'Feed Junnie! by the fountain outside is my own version, with fish for mines. Try to beat me.',
            ],
          },
          {
            title: 'Painting',
            when: 'see the Arts table',
            body: [
              'My most recent painting is of the Marin Headlands. Before that, I turned my cat into a famous portrait on a ceiling tile for my teacher’s classroom. Both are at the Arts table.',
            ],
          },
        ],
      },
      {
        slug: 'locations',
        label: 'Locations',
        entries: [
          {
            title: 'Los Angeles',
            when: 'home',
            body: [
              'All four views through the bakery window are from home: the Hollywood Sign in the morning, Santa Monica at noon, Laguna Beach at sunset, and Griffith Observatory after dark.',
              'Laguna Beach is actually in Orange County, which is why its label shows the coordinates and leaves the rest to you.',
            ],
          },
          {
            title: 'Boston',
            when: 'school',
            body: [
              'Where I study at Northeastern, about three thousand miles from home.',
            ],
          },
          {
            title: 'Oakland',
            when: '2025–2026',
            body: [
              'I spent a year on Northeastern’s Oakland campus, a few hours’ drive from home instead of a cross-country flight.',
            ],
          },
        ],
      },
      {
        slug: 'absolutely-adore',
        label: 'Absolutely adore',
        entries: [
          {
            title: 'Junnie',
            when: 'my orange tabby',
            body: [
              'He appears twice in this bakery: outside by the fountain, and curled up inside the shop. Outside, he\u2019s usually watching the fish. He has never caught one.',
              'He\u2019s also the cat who walked in while I was brainstorming my teacher\u2019s ceiling tile, which is how he became the Cat with the Pearl Earring.',
            ],
            photos: [
              { slug: 'junnie-portrait', width: 1062, height: 1600,
                alt: 'Junnie, an orange tabby with a tag on his collar, sitting upright and looking straight at the camera',
                caption: 'Junnie, sitting for his portrait.' },
              { slug: 'junnie-polaroid', width: 1600, height: 1600,
                alt: 'An instant photo of Junnie stretched out on his back on a wooden floor',
                caption: 'Belly up, on instant film.' },
            ],
          },
          {
            title: 'My friends',
            when: 'from sunrises to graduation',
            body: [
              'Some of my favorite people, and some of my favorite days with them.',
            ],
            photos: [
              { slug: 'friends-sunrise', width: 1600, height: 1066,
                alt: 'A sunrise selfie of four friends on a hillside, with a sea of clouds behind them',
                caption: 'Sunrise, above the clouds.' },
              { slug: 'friends-class-of-2025', width: 1600, height: 1200,
                alt: 'Three friends standing at night in front of a lit-up Class of 2025 graduation sign shaped like mouse ears',
                caption: 'Class of 2025.' },
              { slug: 'friends-on-the-field', width: 1600, height: 1200,
                alt: 'A camera screen showing a group of friends sitting together on a sports field at dusk',
                caption: 'On the field, through the camera\u2019s screen.' },
            ],
          },
        ],
      },
    ],
  },

  /* The architectural drawing set was taken out on 2026-10-06, asked for directly.
   *
   * The artwork here is HER OWN, photographed by her, supplied 2026-10-05: the
   * Girl with a Pearl Earring ceiling tile (Junnie as Vermeer's painting) and the Marin
   * Headlands painting. The ceiling tile story is her
   * words with only the spelling fixed. The per-photo captions and alt text were
   * written for this site.
   *
   * ⚠️ None of the old site's Arts images are carried over. They were stock and
   * AI-generated placeholders (a head made of stones, a hand drawing over a render,
   * two "paintings" that are neither hers nor paintings). Only add artwork she
   * supplies herself. */
  arts: {
    title: 'Arts',
    kind: 'entries',
    intro: 'Drawing, modelling, and design work that is not an engineering deliverable.',
    entries: [
      {
        heading: 'Cat with the Pearl Earring',
        meta: 'Painted ceiling tile, after Johannes Vermeer · 2025',
        body: [
          'My teacher has a colorful ceiling, but not all of the tiles are filled. So I told him my concerns, and he allowed me to design something for that tile. I took the tile home and started brainstorming when my cat came in. So I turned my cat into Johannes Vermeer\u2019s Girl with a Pearl Earring. My teacher now has the Cat with the Pearl Earring on his ceiling to remind him of his lovely 2025 class.',
        ],
        photos: [
          { slug: 'catlisa-at-home', width: 1200, height: 1600,
            alt: 'A tall painted ceiling tile leaning against a wall at home: a cream-coloured cat painted as Vermeer\u2019s Girl with a Pearl Earring, in a blue and gold head wrap with a pearl earring, on a speckled black background, with an orange tabby cat walking past on the floor beside it',
            caption: 'Finished at home, with the model walking past.' },
          { slug: 'catlisa-on-the-ceiling', width: 1200, height: 1600,
            alt: 'The Cat with the Pearl Earring tile installed in a classroom ceiling, among plain white tiles and other painted ones',
            caption: 'In place on the classroom ceiling.' },
          { slug: 'catlisa-with-my-teacher', width: 900, height: 1600,
            alt: 'Jingwen and her teacher standing outside a classroom, holding the Cat with the Pearl Earring tile between them and smiling',
            caption: 'Handing it over to my teacher.' },
        ],
      },
      {
        heading: 'Marin Headlands',
        meta: 'Painting on canvas · in progress',
        body: [
          'My most recent project: the coast at the Marin Headlands, near San Francisco, painted from the reference photograph beside it.',
        ],
        photos: [
          { slug: 'marin-headlands-painting', width: 1200, height: 1600,
            alt: 'A painting on canvas of a blue bay with white surf, brown headlands and cliffs beyond it, and a dark green slope in the foreground',
            caption: 'The painting so far.' },
          { slug: 'marin-headlands-photo', width: 1200, height: 1600,
            alt: 'A photograph of the Marin Headlands coast: surf rolling into a cove below green coastal scrub, with headlands under a pale blue sky',
            caption: 'The reference photograph.' },
        ],
      },
    ],
  },
};

/* The panel's own chrome. Copy, so it lives here and not in panel.js (R31). */
export const panelChrome = {
  close: 'Close',
  closeAria: 'Close this panel',
};

/* The showcase's chrome: the labels around a project, not the project's own words. */
export const showcaseChrome = {
  openAria: (title) => `Read about ${title}`,
  back: '\u2190  All projects',
  year: 'Year',
  client: 'For',
  tools: 'Made with',
  photos: 'Photos',
  noPhotos: 'No photos yet',
};

/* The lightbox's own chrome. Copy, so it lives here and not in lightbox.js (R31).
 *
 * `count` is a template rather than a built string because the numbers are only known
 * at runtime; engine/lightbox.js substitutes them. Keeping the word "of" here means a
 * translation would not have to be made in the engine. */
export const galleryChrome = {
  close: 'Close',
  closeAria: 'Close this photograph',
  prev: '←',
  prevAria: 'Previous photograph',
  next: '→',
  nextAria: 'Next photograph',
  count: (index, total) => `${index} of ${total}`,
  openAria: (caption) => `Open larger: ${caption}`,
  hint: 'Select a photograph to see it larger.',
};

/* --- Feed Junnie! ------------------------------------------------------------
 *
 * The minesweeper by the fountain. Fish are the mines. Written for this site, not
 * Jingwen's own words — change any of it freely.
 *
 * This panel opens OUTDOORS (#/exterior/feed-junnie), which is why it is kept apart
 * from `panels` above: those five are the tables in the room, and several browser
 * checks walk that list expecting exactly five. The leaderboard is a tab INSIDE it,
 * not a panel of its own. */
export const gamePanels = {
  'feed-junnie': { title: 'Feed Junnie!', kind: 'game' },

  /* The welcome card — asked for directly, 2026-11-03: "a game like pop up that gives
   * a introduction", with straight-away links to the resume, LinkedIn and projects,
   * how to move the character, and a closing line about exploring the cafe. Written
   * for this site, not her words — change any of it freely.
   *
   * It opens by itself only when a visitor arrives at the BARE address
   * (allyjing.github.io with no #...); see main.js. #/exterior/welcome opens it on
   * purpose. It lives in gamePanels because it is an outdoor panel, like the game. */
  welcome: {
    title: 'Welcome to Peachy Sweets Bakery!',
    kind: 'welcome',
    greeting: 'Hi, I’m Jingwen, a mechanical engineering student at Northeastern University. This little bakery is my portfolio.',
    quick: {
      label: 'In a hurry? Skip straight to',
      links: [
        { label: 'Resume', href: 'resume.html' },
        { label: 'LinkedIn', href: contact.linkedin, external: true,
          ariaLabel: 'LinkedIn, opens in a new tab' },
        { label: 'Projects', href: '#/interior/projects' },
      ],
    },
    howTo: {
      label: 'How to play',
      steps: [
        { keys: 'Click or tap', text: 'anywhere on the ground and I’ll walk there.' },
        { keys: 'Arrow keys or WASD', text: 'walk me around with the keyboard.' },
        { keys: 'The door', text: 'walk up to it, or press “Please enter”, to step inside.' },
        { keys: 'The clock', text: 'top left, changes the time of day and the view.' },
      ],
    },
    explore: 'Want to explore the café a bit? There’s more inside: every table opens a part of me, including About me, my interests, photography, art and experience. And Junnie is by the fountain, waiting for you to feed him in a round of minesweeper.',
    start: 'Start exploring',
  },
};

export const gameCopy = {
  fish: '\u{1F41F}',          // 🐟 a fish, the "mine"
  flag: '\u{1F43E}',          // 🐾 a paw print, Junnie's mark for "a fish is here"

  levels: {
    easy: { label: 'Easy', detail: '9 \u00d7 9, 10 fish' },
    intermediate: { label: 'Intermediate', detail: '16 \u00d7 16, 40 fish' },
    expert: { label: 'Expert', detail: '30 \u00d7 16, 99 fish' },
  },

  howTo: {
    title: 'How to play',
    lead: 'Junnie is hungry, and the fountain is full of hidden fish. Uncover every tile that does NOT hide a fish, as fast as you can.',
    rules: [
      'Click a tile to uncover it. A number tells you how many fish are touching that tile, diagonals included.',
      'Right-click a tile, or press and hold it on a phone, to put a paw on it. A paw marks a tile you think hides a fish.',
      'Click a number whose fish are all pawed to uncover the tiles around it at once.',
      'Your first click is always safe. The timer starts on your first click.',
      'Uncover a fish and the round is over.',
    ],
    keys: 'Keyboard: arrow keys move, Enter or Space uncovers, F places a paw.',
    start: 'Got it, let\u2019s play',
    dismissHint: 'Click anywhere outside this card to continue.',
  },

  pick: {
    title: 'Pick a level',
    help: 'How to play',
  },

  bar: {
    fishLeft: 'Fish left',
    time: 'Time',
    newGame: 'New game',
    changeLevel: 'Change level',
    modeDig: 'Mode: Uncover',
    modeFlag: 'Mode: Paw',
    modeAria: 'Switch between uncovering tiles and placing paws',
  },

  boardAria: (label) => `Feed Junnie! board, ${label}`,
  cellAria: {
    hidden: (r, c) => `Row ${r}, column ${c}, covered`,
    flagged: (r, c) => `Row ${r}, column ${c}, paw`,
    empty: (r, c) => `Row ${r}, column ${c}, clear`,
    number: (r, c, n) => `Row ${r}, column ${c}, ${n} ${n === 1 ? 'fish' : 'fish'} nearby`,
    fish: (r, c) => `Row ${r}, column ${c}, fish`,
  },

  won: {
    title: 'Junnie is fed!',
    time: (t) => `You cleared the board in ${t} seconds.`,
    nameLabel: 'Your name for the leaderboard',
    nameHint: 'Up to 16 letters, numbers or spaces. A nickname or game handle is great. Leave it blank to stay anonymous.',
    save: 'Save my time',
    skip: 'Skip',
    saving: 'Saving\u2026',
    seeBoard: 'See the leaderboard',
    notConnected: 'The leaderboard isn\u2019t connected yet, so this time can\u2019t be saved.',
  },
  nameErrors: {
    tooLong: 'That name is too long. Please keep it to 16 characters.',
    characters: 'Please use only letters, numbers, spaces, and _ . -',
    inappropriate: 'Please pick a different name. This leaderboard is public and has to stay friendly.',
    rejected: 'That name or time couldn\u2019t be saved. Please try a different name.',
    network: 'Couldn\u2019t reach the leaderboard. Check your connection and try again.',
  },
  anonymous: 'Anonymous',

  lost: {
    title: 'Splash! A fish got away.',
    body: 'Junnie is still hungry. Want to try again?',
  },

  /* The little celebration after a win, once the name is saved or skipped: Junnie
   * plays with and eats the fish. Asked for directly. */
  feast: {
    title: 'Nom nom nom!',
    body: 'Junnie is eating every fish you found. Thank you for feeding him!',
    nom: 'nom!',
    skip: 'Skip',
  },

  /* The top 10 shown under the board while a level is being played. */
  below: {
    title: (level) => `${level} top 10`,
  },

  after: {
    title: (level) => `${level} leaderboard`,
    again: 'Play again',
    changeLevel: 'Change level',
  },

  /* The two dividers on the side of the game window. */
  tabs: {
    label: 'Feed Junnie!',
    game: 'Game',
    leaderboard: 'Leaderboard',
  },

  board: {
    rank: 'Rank',
    name: 'Name',
    secondsLabel: 'seconds',
    rankNumber: (n) => `${n}.`,
    loading: 'Loading\u2026',
    empty: 'No times yet. Be the first!',
    error: 'Couldn\u2019t load the leaderboard.',
    notConnected: 'The leaderboard isn\u2019t connected yet.',
  },
};
