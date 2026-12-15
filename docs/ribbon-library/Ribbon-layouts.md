# Ribbon layouts for WordCraft

Design exploration · 15 December 2026 · upstream main d18d9a376b

Open [the gallery](index.html) in a browser. Star two layouts and select Compare. Change either selector to try another pair. Design notes offers a machine-readable outline of each prototype. Run the optional offline builder described in CONTRIBUTING.md to generate all outlines locally. These files describe the prototypes and must not be passed to the engine as preferences.

## What to try first

Start with Everyday and Classic. Try adding a table and a comment, then find the word Pacific and make it bold. Switch to Workflow and Editorial to outline a report and check its word count. Finally try Focus on a narrow screen and see how quickly you can find Columns. Use Reset sample between trials.

| Layout | What to look for | Actions one click away out of eight |
| --- | --- | --- |
| Everyday | Formatting, inserts and comments together. Can you find Paste in Edit? | 5 |
| Workflow | Plan, Draft, Refine, Format and Publish. Can you predict which stage has Find? | 3 |
| Classic | The Standard tab organizes two rows of icons by purpose. Can you recognize Footnote without a label? | 7 |
| Focus | A sparse Write tab keeps full-size buttons. Do you miss the other tools? | 3 |
| Editorial | Feedback, search, markup, outline and counts together. Does this work during revisions? | 3 |
| WordCraft | A condensed control based on current grouping. How much does familiarity help? | 3 |

Each action starts from a fresh layout. Tasks are Bold, Bullets, Table, Footnote, Comment, Word count, Columns and Find. The count includes tab, menu and command clicks before any dialog. It excludes Quick Access, command search and the shared Comments button. It excludes typing, scrolling, search time, keyboard shortcuts and text selection. This is an unweighted design exercise. Real usage frequency is unknown. Alternate the order of trials and record missed clicks, confidence and time to locate the tool. Review narrow screens separately. The gallery stores stars locally and does not collect measurements.

## Visual reference

The [web entry point](https://github.com/storytold/wordcraft/blob/d18d9a376b/apps/wordcraft-web/src/main.rs) and desktop share WordApp. The gallery follows RIBBON_LOOK in crates/ui-egui/src/ribbon.rs with 36 px large icons, 17 px small icons and 24 px rows. The source reference for the light chrome is docs/images/hero.png. WordCraft artwork is credited in [Icon credits](Icon-credits.md). All six concepts share File, Quick Access, tab styling and a full-height group band. This is a browser approximation. Narrow windows scroll horizontally instead of using native overflow popovers.

## Existing implementation

- [RibbonLayout](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/engine/src/ribbon.rs) models ordered tabs with visibility, custom groups and ordered command IDs, plus optional Quick Access commands. File stays first. Built-in and contextual names are reserved. Normalization restores missing built-in tabs, so a preset must explicitly hide unwanted ones.
- [Customize Ribbon](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/ui-egui/src/dialogs/dialogs_ribbon.rs) supports reordering, hiding, adding and resetting. Built-in groups stay fixed and custom groups follow them. [Preferences](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/ui-egui/src/prefs.rs) hold a single layout per user.
- [tools.customizeRibbon](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/engine/src/cmd/tools/actions.rs) accepts a complete layout, normalizes it and filters unknown commands. It replaces the current layout, including Quick Access. A caller must preserve the previous state. Calling it without parameters requests the dialog.
- [Ribbon rendering](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/ui-egui/src/ribbon.rs) selects tab-specific Rust functions. [Custom groups](https://github.com/storytold/wordcraft/blob/d18d9a376b/crates/ui-egui/src/ribbon/common.rs) render command buttons with automatic arrangement. The gallery's exact positions, font pickers and style previews cannot all be encoded in that model.

## Proposed feature sequence

Use **Ribbon layouts** for the picker and **presets** for the built-in choices. A theme can change colors independently.

1. **Prove switching with Editorial.** Add a Review desk custom tab to a copy of the active layout. Keep the native tabs and Quick Access toolbar. Test registered actions individually, especially those that require a dialog or parameters. Keep the preset reversible. Run a second experiment with Workflow's stage tabs.
2. **Offer a safe picker.** In Customize Ribbon, show Current, Default and built-in previews. Preview on a temporary copy. Cancel discards it. Apply saves the previous named layout first, preserves Quick Access by default and exposes Restore previous. Save edits to presets as personal copies. Keep layouts in user preferences, out of documents and document undo.
3. **Separate the controls from the arrangement.** Extract reusable native font, style, paragraph and insert controls. Let Everyday place them on a single tab. Reuse enabled states, command IDs, shortcuts and overflow behavior. Keep Standard and Write as normal tabs in the first release. Test different densities only after validating the command groupings.
4. **Defer sharing.** Version any future exchange format. Bound inputs, validate IDs and report missing tools before applying. Accept data only. Never execute a command while loading a layout. Keep a recoverable fallback and reserve File, contextual tools and access to customization.
5. **Verify before shipping.** Cover older preferences, duplicate names, unknown commands, restore, restart, per-window state, no open document, RTL, high contrast, keyboard focus and keytips, contextual selections, narrow displays, 200% scaling and WASM. Test command and UI paths and compare headless screenshots with accessibility trees.

No native app code or user settings were changed. Browser interactions approximate a subset of the editor. Comments and sample edits are temporary. The picture tool inserts the original coastal artwork and the sample clipboard is local to the page.


## Engineering assessment

The five alternatives contain 448 placements in the gallery inventory. Of those, 426 have an associated command ID. Counting each distinct label once gives 57 of 61 with an ID, across 56 unique IDs. Font and Font size both point at the font dialog in the prototype inventory. The native fields need separate format.font and format.size bindings. This is command coverage only. It cannot predict engineering time or exact UI fidelity.

The four unmatched labels are Page color (use design.pageColor with the native color picker), Quote (para.style with the Quote style when available), Save text (choose the native save or export workflow according to intent) and Reset sample (gallery only). The WordCraft reference is excluded. The baseline remains the native implementation.

### Proposed design

- Keep one live session layout. Treat the current saved preference as the user's starting layout. Introduce a stable layout ID and a small versioned library of user copies. Store built-in definitions in Rust. Save per-layout tabs and start tab separately from the shared Quick Access toolbar. Preserve the distinction between default Quick Access and a deliberately empty toolbar.
- Represent a preset as ordered tab definitions with stable IDs, localizable labels and a preferred starting tab. A tab can reuse a complete native tab, reference existing native groups in a new order, or contain custom groups. A custom group can contain simple commands, reviewed parameterized actions or named native controls. Give controls a placement identity separate from the command ID so the same action can appear twice. Keep widget construction in ui-egui. Leave legacy command lists valid.
- Resolve selection context after the preset. Keep File first and preserve the native Outlining insertion and selection-dependent tabs. On a switch, use the preferred tab, then a visible Home, then the first visible non-File tab. Keep the existing startup behavior for old preferences. Avoid exposing arbitrary script or file parameters in layout data.
- A saved preset should not overwrite an edited built-in definition. Clone on first customization and keep the last working state for rollback. Validate and resolve the candidate before replacing the active layout. Reject duplicate identities and invalid start tabs. Report unavailable commands, put limits on library size and avoid silently combining two presets. Existing preference merge rules key tabs by name, so scope merges by layout ID and change the active ID atomically.
- Derive keytips from the resolved layout, preserve current default badges, and invalidate cached control lists on layout changes even if the tab name stays the same. Include group labels and presentation choices in chrome invalidation. Keep catalog locations as canonical defaults. Use resolved locations for hints that direct someone to a visible command.
- Extend the engine command surface for listing, inspecting, selecting, copying and restoring presets. Reuse tools.customizeRibbon for ordinary edits. The headless engine can resolve IDs and order without drawing widgets. A graphical preview belongs to ui-egui. The UI should preview against a temporary layout without issuing live preference edits or document commands.

### First acceptance test

Start with a hidden tab, a custom group and a reordered Quick Access toolbar. Preview Editorial and cancel. Nothing changes. Apply it, close and reopen the app, and confirm Review desk is selected, Quick Access is intact and the document remains unmodified. Open a table, exercise contextual commands, then restore My layout. The original tab order, group contents, keyboard shortcuts and toolbar must survive. Repeat with two windows, including one with an older settings snapshot.

### Code to review

- crates/engine/src/ribbon.rs — model, bounds, normalization, tab naming and command filtering
- crates/engine/src/cmd/tools/actions.rs — full layout replacement and individual customization requests
- crates/ui-egui/src/ribbon.rs and ribbon/common.rs — tab dispatch, generated groups and automatic button arrangement
- crates/ui-egui/src/ribbon/home.rs and ribbon/insert.rs — selection-aware controls and parameter collection
- crates/ui-egui/src/app/prefs.rs and prefs.rs — startup, preference handoff and merge rules
- crates/ui-egui/src/keytips.rs and chrome.rs — tab badges, control lists, cache keys and invalidation
- apps/wordcraft-web/src/main.rs and prefs.rs — shared UI and web settings
