---
title: Logbook 🪵
permalink: /projects/logbook/
tagline: "A calm daily planner where every day you write grows a pixel garden."
colour: "#E8711A"
cover: "logbook.png"
role: "Solo: design and build"
stack: "React, TypeScript, Firebase, Vite, BlockNote, Figma, Procreate"
when: "Feb – Oct 2026"
problem: "Task apps all look the same, and my own pixel-art task tracker was charming but I'd stopped opening it."
process: "Built v1 on intuition in pixel art, then rebuilt it as a daily planner: five rounds of clickable prototypes, a written plan, then one feature at a time."
outcome: "Logbook: Today, Journal, Trees and Habits, with pixel art drawn in code, live at myorangetree.web.app."
---

Logbook is a calm daily planner: a place to write, a short list for today, the habits you're keeping and the bigger things you're growing. Every day you write grows a plant in a little pixel garden. It began as a pixel-art task tracker called Orange Tree, and this is the story of refactoring one into the other.

Live at [myorangetree.web.app](https://myorangetree.web.app).

<div class="reel" aria-label="A walkthrough of Logbook">
  <div class="reel-bar"><i></i><i></i><i></i></div>
  <div class="reel-view">
    <figure><img src="/assets/img/projects/logbook/app/today.png" alt="Today: the garden strip, the habit flower, a note and today's list"><figcaption>Today, with this month's garden</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/flower.png" alt="The habit popover open under the flower"><figcaption>Tick a habit, open a petal</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/journal.png" alt="Journal: timestamped entries for October"><figcaption>The journal</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/entry.png" alt="A journal entry open in the editor"><figcaption>One entry, autosaved</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/trees.png" alt="Trees: one card per project, each with its growth sprite"><figcaption>A tree for every project</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/tree.png" alt="A tree with its milestone timeline"><figcaption>Milestones along a timeline</figcaption></figure>
    <figure><img src="/assets/img/projects/logbook/app/habits.png" alt="Habits with their schedules"><figcaption>Habits on real schedules</figcaption></figure>
  </div>
</div>
<p class="image-caption">A quick loop through the app, filled with demo data.</p>

## The Why
Most productivity apps look generic and largely the same. I wanted my own app, one I could use right away and actually enjoy opening.

Around then I watched a talk by Jenny Wen, Anthropic's Design Lead, about [not trusting the process](https://www.youtube.com/watch?v=4u94juYwLLM). The textbook path (research, interviews, endless whiteboarding, then the perfect app) is often just an idealised blueprint. So I set out to build on drive, intuition and fun instead, and see where that led.

## Version 1: Orange Tree
The spark was simple: **what if Jira were a bit more fun?** I love orange trees, how bright round fruit lights up green foliage and flowers turn into oranges. That life cycle became the metaphor: flowers for tasks not started, green oranges for tasks in progress, ripe oranges for tasks done.

I sketched rough wireframes on paper, messy but enough to get moving. Then I set up Firebase for data and went straight into React, CSS and Vite.

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/wireframeSketch.jpg" alt="Quick sketch on paper: a lo-fi wireframe" class="project-image">
  <p><em>Fig 1: Quick sketch on paper of a super lo-fi wireframe</em></p>
</div>

I wanted it playful and colourful but also rustic and cozy, so I chose pixel art. I designed backgrounds, trees and UI components in Figma.

<div class="image-gallery">
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/bg_draft_pixelated.png" alt="Creating pixel art in Figma" class="project-image project-image--tile">
    <p><em>Fig 2: Creating pixel art in Figma</em></p>
  </div>
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/bg_draft.png" alt="Background draft" class="project-image project-image--tile">
    <p><em>Fig 3: Background draft</em></p>
  </div>
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/draft_compelte.png" alt="Draft of component placement in the background" class="project-image project-image--tile">
    <p><em>Fig 4: Draft of component placements in the background</em></p>
  </div>
</div>

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/component_draft.png" alt="UI components on Figma" class="project-image">
  <p><em>Fig 5: UI components on Figma</em></p>
</div>

When pixel art in Figma got tedious, I moved to Procreate with a custom pixel brush built from a YouTube tutorial, and redrew skies and backgrounds. I also standardised a colour palette and type.

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/skies_bgtask.png" alt="Pixel art redesigns on Procreate" class="project-image">
  <p><em>Fig 6: Pixel art redesigns on Procreate</em></p>
</div>

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/colors_v2.png" alt="v1 colour palette and typography" class="project-image">
  <p><em>Fig 7: v1 palette and typography</em></p>
</div>

<div class="image-gallery">
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/main_page.png" alt="v1 main page" class="project-image project-image--tile">
    <p><em>Fig 8: v1 main page</em></p>
  </div>
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/project_page.png" alt="v1 project workspace" class="project-image project-image--tile">
    <p><em>Fig 9: v1 project workspace</em></p>
  </div>
  <div class="image-item image-item--auto">
    <img src="/assets/img/projects/logbook/task_page.png" alt="v1 task detail page" class="project-image project-image--tile">
    <p><em>Fig 10: v1 task detail</em></p>
  </div>
</div>

## What Wasn't Working
Coming back with fresh eyes, the charm was there but the tool wasn't. Intuition got me started; it didn't tell me when to stop adding.

* **It tracked the wrong thing.** Projects and tasks are only part of a day. What I actually wanted each morning was somewhere to write, a short list for today and a few habits to keep.
* **Hand-drawn assets didn't scale.** Every tree, sky and state was a pixel-art file to draw and maintain, so the visuals and the product moved at different speeds.
* **Too much on screen.** Placeholder pages (Profile, Settings, People, Collaborators), duration estimates, a 5-level urgency scale and a multi-step create wizard added load without adding use.
* **Metaphor in the wrong places.** Buttons spoke in garden terms, so you had to decode the UI before using it.
* **The code was one tangle.** All state, data and Firebase calls lived in one component, which made each change risky.

So I kept the pixel art and the idea of things growing, and refactored the rest into a planner for the day.

## Prototyping: Five Rounds
This time I wrote a phased build plan first and treated it as the source of truth. Before building anything real, I made clickable HTML prototypes, each one quick to throw away.

<ol class="phases">
  <li><b>Three directions</b><span>A calm notebook, a floating pixel island, and a journal-first garden.</span></li>
  <li><b>The garden header</b><span>A plant for each day you write, and a flower for today's habits.</span></li>
  <li><b>One Today page</b><span>Writing, today's list, brain dump and ideas on one screen.</span></li>
  <li><b>Cleaner</b><span>One font, one radius, one card padding, no shadows.</span></li>
  <li><b>Palette</b><span>Cool greys and white keycaps, inspired by a NuPhy keyboard.</span></li>
</ol>

**Round 1** tried three very different directions with the same content, so I was comparing design, not data. *Orchard Notebook* was a quiet Notion-like notebook. *Island Home* made a live pixel island the home screen, with a tree per group of pages. *Day One Pixel* was journal-first, opening on a month-long garden where every day you wrote grew a plant.

<div class="image-gallery">
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/prototypes/a-orchard-notebook-today-desktop.png" alt="Prototype A, Orchard Notebook: a calm notebook home page">
    <p><em>A: Orchard Notebook</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/prototypes/b-island-home-today-desktop.png" alt="Prototype B, Island Home: a floating pixel island with a tree per page group">
    <p><em>B: Island Home</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/prototypes/c-day-one-pixel-today-desktop.png" alt="Prototype C, Day One Pixel: a month garden above today's prompt">
    <p><em>C: Day One Pixel</em></p>
  </div>
</div>

The island was the most charming and the hardest to ship: it needed a full set of pixel art before it looked finished, and an animated canvas costs battery on a phone. So I took **C's structure with A's calm**, and kept the garden because it ties the metaphor to something real: your writing streak.

**Rounds 2 to 5** narrowed that down. The garden strip became the page header, with today's habit flower standing at its end. Then everything got quieter: one typeface, one corner radius, small muted labels instead of pixel-font capitals, and a thin ground line instead of a brown soil bar. The app got its name and its mark here: **Logbook**, with a little pixel log.

<div class="image-row">
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/prototypes/e-garden-header-today-desktop.png" alt="Round 2: the garden strip as the page header, warm cream palette">
    <p><em>Round 2: the garden becomes the header</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/prototypes/f2-logbook-clean-today-desktop.png" alt="Round 4: the same Today page, restyled with one font and flat cards">
    <p><em>Round 4: one font, flat cards, quieter labels</em></p>
  </div>
</div>

**Palette.** The last round swapped the warm cream for the cool greys of a white NuPhy keyboard: aluminium for the page, white keycaps for cards, graphite text, and one warm orange accent. The pixel art keeps the colour (red petals, yellow centres, mint and teal leaves), so the UI stays calm and the garden is what stands out.

| Token | Hex | Role |
|---|---|---|
| bg | `#EEEFF1` | Page and sidebar |
| surface | `#FCFCFD` | Cards |
| text | `#1D1F23` | Text (16.1:1 on cards) |
| text-muted | `#5F646C` | Secondary text (5.8:1 on cards) |
| accent | `#E8711A` | Checked boxes, today marker, focus ring |
| accent-strong | `#A9530F` | Buttons (white text on it, 5.3:1) |

Every contrast ratio is computed, not eyeballed. The bright orange is only used for shapes; anything with text on it uses the darker `accent-strong`.

**Type.** Atkinson Hyperlegible for everything, a typeface designed for legibility, on a 5-step scale.

**Pixel art, drawn in code.** v1 taught me that hand-drawn assets don't scale. In Logbook every sprite (plants, the habit flower, the log, the nav icons) is a small character grid in code, drawn as SVG squares and coloured by the design tokens. A new plant stage is a few lines of text, not a new file to draw.

## The App Today
Four pages, one idea: things grow when you show up.

### Today
<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/app/today-full.png" alt="Today: garden, habit flower, a note, today's list, brain dump and ideas" class="project-image">
  <p><em>Fig 11: Today, from the garden down to ideas</em></p>
</div>

The **garden** runs along the top: one plot per day this month. A day you wrote grows a plant, and the plant grows with your streak (seed, shoot, bloom, then a full tree after five days in a row). At its end stands **today's flower**, with a petal for each habit due today. Tap it to tick habits off, and each one opens a petal, so the flower blooms through the day. You can also add one-offs ("Called Mum") that count for today only.

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/app/flower.png" alt="The habit popover open under today's flower" class="project-image">
  <p><em>Fig 12: Today's habits, under the flower</em></p>
</div>

Below it, **What's on your mind?** is a blank space you type straight into, and it saves after a short pause. **Today** holds reminders and to-dos in one list with one field: "9am Gym" becomes a reminder, anything else a to-do, and unfinished to-dos carry over to the next day. A **brain dump** shows one stray thought at a time, and **Ideas** sit as tiny sprites that grow from seed to bloom.

### Journal
<div class="image-row">
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/journal.png" alt="The journal list grouped by month">
    <p><em>Fig 13: Entries by month</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/entry.png" alt="A journal entry open in the rich text editor">
    <p><em>Fig 14: One entry</em></p>
  </div>
</div>

Timestamped entries in books: the main Journal, plus any others you make, like "Random notes". Entries are rich text (BlockNote) and autosave. A new entry only exists once you type the first letter, so there are no empty drafts lying around. Writing in the main Journal also counts as a written day in the garden.

### Trees
<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/app/trees.png" alt="Trees: one card per project with its sprite, tags and next milestone" class="project-image">
  <p><em>Fig 15: A tree for each project</em></p>
</div>

This is where Orange Tree lives on. Each project or idea is a tree with a readme, coloured tags and milestones. It grows with them: a seed until the first milestone is done, a shoot, a bloom from halfway, and a full tree when everything is done. Each card shows what's next.

<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/app/tree.png" alt="A tree with its timeline, readme and milestones" class="project-image">
  <p><em>Fig 16: A tree's timeline, readme and milestones</em></p>
</div>

Dated milestones sit along a timeline from start to target, with a marker for today; labels stack into rows so they never overlap. Done milestones tuck away behind "Show 3 done".

### Habits
<div class="project-hero-image">
  <img src="/assets/img/projects/logbook/app/habits.png" alt="Habits with daily, weekday and weekly schedules" class="project-image">
  <p><em>Fig 17: Habits on real schedules</em></p>
</div>

Not every habit is daily. A habit can be due on set days (weekdays), or a count per week ("3 of Mon–Fri"), even in two parts ("2 of Mon–Fri and 1 of Sat, Sun"). Today only shows what is actually due; once a weekly count is met, the habit moves to "Optional today". Changing a schedule never rewrites past days.

<div class="image-gallery image-gallery--grid">
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/m-today.png" alt="Today on a phone">
    <p><em>Fig 18: Today on mobile</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/m-journal.png" alt="The journal on a phone">
    <p><em>Fig 19: Journal</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/m-tree.png" alt="A tree on a phone, its timeline as a vertical list">
    <p><em>Fig 20: The timeline turns vertical</em></p>
  </div>
  <div class="image-item image-item--framed">
    <img src="/assets/img/projects/logbook/app/m-habits.png" alt="Habits on a phone">
    <p><em>Fig 21: Habits</em></p>
  </div>
</div>

On a phone the sidebar becomes bottom tabs, cards stack in reading order, and nothing scrolls sideways.

## Under the Hood
I refactored the old app in place rather than starting over. The old tree app kept running on its own page while Logbook grew beside it, one phase at a time: tooling and tests first, then the design system and app shell, then sign-in and data, then each feature.

* **One store interface.** Pages never touch Firebase. Every read and write goes through one interface with two implementations: Firestore for the real app, and an in-memory store for tests. Both must pass the same behaviour tests.
* **Tokens as the single source.** Colours, spacing, radii and type live in one `tokens.json`. A test fails if the generated CSS is out of date, and another fails on any hard-coded hex colour outside the token files.
* **Secure by default.** Each person's data sits under their own account, and the Firestore security rules check the shape and size of every write. The rules have their own tests in the emulator.
* **Offline first.** Firestore's local cache means it works offline and across tabs; the UI updates straight away and only speaks up if a save fails.
* **Accessibility as part of done.** 4.5:1 text contrast, visible focus, 44px tap targets and reduced-motion support.

Lint, formatting, type checks, unit tests, the build and the rules tests all run in CI on every pull request.

**Stack:** React 19, TypeScript, Vite, React Router, CSS Modules, BlockNote, Firebase (Auth, Firestore, Hosting), Vitest.

## Reflections
Not trusting the process got the project started; it was the right call for v1. But the second time, a little process (one written plan, five rounds of throwaway prototypes, a locked set of tokens) is what made it feel finished. Intuition chose the metaphor; constraints made it usable.

* **Build for what you actually open.** The task tracker looked good, but a planner for the day is what I use.
* **Prototype the hard choices cheaply.** The island was lovely, and a static HTML page was enough to see it would cost too much to ship.
* **Let the metaphor decorate, not label.** Plain buttons and labels; the garden lives in the sprites.
* **Generate, don't hand-draw, what grows.** Pixel art as code scales to every plant, petal and tree.

If you have any thoughts or feedback you'd like to share, I'm more than happy to hear them!

---

### References:
[Don't Trust the Process - Jenny Wen, Anthropic Design Lead](https://www.youtube.com/watch?v=4u94juYwLLM)

---

<a href="/" class="back-link">← Back to Home</a>
