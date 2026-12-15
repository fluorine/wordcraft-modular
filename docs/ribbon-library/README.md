# Ribbon Library Proposal

Compare six ways to organize WordCraft's ribbon on a shared editable document. This branch contains a static design experiment. It leaves the native app and user settings unchanged.

## Open the gallery

If you have this branch checked out, open **docs/ribbon-library/index.html** in a browser. Keep the files in this folder together. No server, Rust build, package installation or sign-in is required.

For a small checkout of just the proposal, run these commands from a new working directory.

```sh
git clone --depth 1 --filter=blob:none --sparse --single-branch --branch codex/ribbon-library-proposal https://github.com/fluorine/wordcraft-modular.git
cd wordcraft-modular
git sparse-checkout set docs/ribbon-library
```

GitHub displays the source. To preview over loopback instead of opening the HTML file, run `python -m http.server 8838 --bind 127.0.0.1 --directory docs/ribbon-library` from the checkout root, then visit [the local preview](http://127.0.0.1:8838/).

## Try a comparison

1. In **Gallery**, star Everyday and WordCraft. Open **Compare**. Change either selector to try another pair.
2. Find the word Pacific, highlight it, then switch ribbons and add a comment. **Design notes** beside the editor explains what each arrangement optimizes and what it costs. Scroll below the page for click counts.
3. Open **How to implement** to see what the selected designs can reuse, what needs changing and what to test. Switch back to keep editing.
4. Choose **System**, **Light** or **Dark**. The appearance and stars stay in the browser when storage is available. Document edits and comments disappear on reload.

This is a browser prototype. Some buttons approximate native commands or are disabled. Layout outlines describe the proposals and cannot be imported into WordCraft.

[Contribute a layout](CONTRIBUTING.md) · [Implementation analysis](Ribbon-layouts.md) · [WordCraft icon credits](Icon-credits.md)
