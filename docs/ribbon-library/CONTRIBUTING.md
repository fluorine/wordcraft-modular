# Contribute a ribbon idea

Start with a task, such as taking notes while reading a source. Describe the intended user, the first tab, the commands that belong together and what becomes harder to reach. Include a short test someone else can repeat. You can send the idea as text without writing any code.

Open **Contribute** in the gallery for an editable prompt you can copy or download. Its source is in [contribute.js](contribute.js). For a code contribution, work from `codex/ribbon-library-proposal` on a separate branch and target the proposal branch in your fork. Keep native application changes separate.

## Add a working layout

1. In [layouts.js](layouts.js), add an entry to the `layouts` array before the closing bracket. Keep existing IDs unchanged. Use a new lowercase `kind`, a short name, two contrasting colors and the existing helpers. The first tab becomes the start tab unless you supply `start`. File is inserted automatically.
2. In [analysis.js](analysis.js), add a matching key in `decisions`. Explain the intended user and the cost of your choices. The gallery, comparison view and implementation page all read this data.
3. Use current tool keys from `labels`. The group format is `Group name:tool tool / tool tool`. A slash separates rows. A plus prefix makes a large button and a tilde shows an inline label. For example, `Sources:+note +link` puts Footnote and Link together. Keep all eight comparison tasks reachable. Do not put user input, secrets or external assets in the layout definitions.
4. A new layout gets a generic thumbnail. An optional original drawing belongs in `art()` in [studio.js](studio.js). Use existing WordCraft artwork and record any new asset provenance in the repository attribution file.

### Example entry in layouts.js

```js
{
  name: 'Research', kind: 'research', color: '#36638d', tint: '#e3effa',
  summary: 'Keep sources close to the draft.',
  trade: 'Page settings take an extra tab change.',
  build: 'Combine existing note, link and navigation commands.',
  tabs: {
    Sources: ['Navigate:+outline +find', 'Cite:+note +link', 'Discuss:+comment +stats'],
    Draft: [typography, paragraph, styles],
    Insert: add, Layout: page, Review: proof, View: reading
  }
},
```

### Matching entry in analysis.js

```js
research: {
  why: 'Research writers often move between a source and a paragraph.',
  reason: 'Footnotes and links stay together. Detailed page settings move to Layout.',
  tryIt: 'Find Pacific, insert a footnote and add a comment.',
  scope: 'A custom Sources tab',
  reuse: 'Reuse the existing outline, find, footnote, link and comment commands.',
  change: 'Save Sources as the start tab and use the native link dialog.',
  test: 'Verify keyboard access and return to the draft after inserting a footnote.'
},
```

## Check your work

From this directory run `node check.cjs`. It checks scripts, unique layout IDs and names, rationale fields, control labels, icons and task reachability. It prints click counts for Bold, Bullets, Table, Footnote, Comment, Word count, Columns and Find, in that order.

Open index.html. Try your proposal against WordCraft at desktop and phone widths, with Light and Dark selected. Check keyboard focus, horizontal scrolling, the implementation view and Design notes. Star the new layout, reload and confirm the star stays with the correct proposal. Test one real edit and download its outline. Explain the tradeoffs and include the checks you ran.

To create a standalone file and JSON outlines without installing dependencies, run `node check.cjs --export ../../dist/ribbon-library`. Open the generated Ribbon-Library-Proposal.html. Keep generated files out of the source branch.
