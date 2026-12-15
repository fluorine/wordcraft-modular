// This prompt is also available in the single-file offline edition.
const contributionPrompt = `Add one original layout to the WordCraft Ribbon Library Proposal in docs/ribbon-library/.

My idea
Name and intended user —
Repeated task or problem —
First tab and groups in order —
Commands that should take one click —
What moves off the first tab and why —

Read CONTRIBUTING.md and the existing proposals. If a field is blank, make a reasonable assumption and document it. Use a unique stable kind and add the layout to layouts.js and matching rationale to analysis.js. Keep the native WordCraft ribbon dimensions, File first, contextual behavior, existing artwork and the shared sample document. Reuse working controls. Identify any missing native interaction accurately. Never invent a command ID or copy another product’s assets.

Explain the tradeoff and give a task someone can actually try. Describe what WordCraft can reuse, what needs to change and how to verify it. Preserve existing proposals and favorites. Run node check.cjs from the proposal directory. Test gallery, comparison, downloads, keyboard navigation, narrow screens and both themes. Summarize the files changed and compare task paths against WordCraft. Keep work local and confined to the proposal. Do not publish, push or change the Rust application.`;

document.getElementById('contribute').onclick = () => {
  show('Contribute a layout', `
    <p>Start with a task you repeat. Describe the commands you reach for together and which ones can move to a second tab.</p>
    <h3>Example idea · Research</h3>
    <p>A student alternates between source material and a draft. Put Outline, Footnote, Link and Comment on a Sources tab. Move page settings to Layout. Test whether a citation and a note can be added without leaving Sources.</p>
    <h3>Two ways to contribute</h3>
    <p>Fill in the prompt and share it with the proposal maintainer, or use it with a coding assistant on a local checkout. For a code contribution, see <code>docs/ribbon-library/CONTRIBUTING.md</code> on the proposal branch.</p>
    <label for="promptText"><strong>Layout proposal prompt</strong></label>
    <textarea id="promptText" rows="8" spellcheck="false"></textarea>
    <div role="status" id="copyStatus"></div>
    <div class="actions"><button id="downloadPrompt">Download prompt</button><button id="copyPrompt" class="primary">Copy prompt</button></div>`);
  const input = document.getElementById('promptText');
  input.value = contributionPrompt;
  input.blur();
  modal.querySelector('[data-close]').focus();
  modal.scrollTop = 0;
  document.getElementById('downloadPrompt').onclick = () =>
    download(input.value,'ribbon-layout-proposal.txt');
  document.getElementById('copyPrompt').onclick = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(input.value);
      copied = true;
    } catch {
      input.focus();
      input.select();
      try { copied = document.execCommand('copy'); } catch {}
    }
    document.getElementById('copyStatus').textContent = copied
      ? 'Prompt copied.' : 'Press Ctrl+C or Command+C to copy the selected text.';
  };
};
