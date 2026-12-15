// Design decisions are keyed by stable gallery IDs, independent of tab labels.
const decisions={
 every:{
  why:'For short reports, writing, adding a table and asking for feedback often happen in the same paragraph. Home keeps all three in reach.',
  reason:'Font, Paragraph and Styles keep their familiar order. Moving Clipboard to Edit makes space for Table, Picture, Link, Comment and Find. That choice favors people who paste using the keyboard.',
  tryIt:'Add a table and comment without leaving Home. Now paste using only the mouse. Is the trip to Edit worth it?',
  reuse:'Keep the native Font, Paragraph and Styles groups. Use the existing Insert table grid, picture chooser, link dialog, Find and New Comment actions.',
  change:'Home always draws its built-in groups first. Extract those groups into reusable functions and let a preset choose their order. Assemble the smaller Insert and Review groups from existing controls.',
  test:'Check that Table opens the size grid, the style gallery follows the selection and the last group remains reachable in a narrow window.',
  scope:'Recompose built-in groups'
 },
 flow:{
  why:'For a long report, the next task is often easier to name than the tab that contains it. Each stage puts the tools for that decision together.',
  reason:'Plan pairs headings with research notes. Draft brings styles and inserts together. Refine groups feedback with revisions. Format and Publish separate page decisions from final checks. Repeating Outline and Word count avoids a return to an earlier stage.',
  tryIt:'Outline a section, insert a footnote and switch to Draft. Where would you look for Replace before sending a proof?',
  reuse:'Create Plan, Draft, Refine, Format and Publish as ordered tabs. Existing custom groups already allow the same command in different groups. Every stage can share the same document and undo history.',
  change:'Start on Plan. Give the stages stable IDs and translated labels, and generate keyboard badges for them. Use the native Styles gallery in Draft and page setup controls in Format. Keep File and selection-specific tabs available.',
  test:'Open a picture while drafting, then return to Draft. Confirm that changing stage never changes the document or restricts what the writer can do.',
  scope:'Custom tabs with native groups'
 },
 classic:{
  why:'For people who rely on spatial memory, keeping common actions in fixed positions makes it easier to alternate between typing, inserting and reviewing.',
  reason:'The Standard tab borrows the two-row organization of an OpenOffice-style toolbar. Document pairs file actions with clipboard commands. Formatting and Paragraph keep related controls aligned. Objects and Tools put inserts and review within reach. The cost is learning small icons.',
  tryIt:'Insert a footnote, check the word count and find Pacific. Repeat without tooltips. How many icons did you recognize?',
  reuse:'Use one custom Standard tab, existing icons, command enablement and the native font, size and style controls. Keep Quick Access independent even where actions repeat.',
  change:'Custom groups choose their own button arrangement. Introduce a compact two-row group with explicit placement for pickers and small buttons. Collapse whole groups when space runs out. A separate menu bar is unnecessary for this version.',
  test:'Verify both rows at high display scaling and in right-to-left mode. Every icon needs a tooltip, an accessible name and a keyboard path when the group collapses.',
  scope:'Add a compact group layout'
 },
 minimal:{
  why:'For a first draft, fewer visible choices can help a writer stay with the sentence. Write keeps emphasis, lists, links and comments handy.',
  reason:'A style picker replaces the full gallery. Detailed typography moves to Text and page setup moves to Page. The ribbon retains its normal height so the command positions stay familiar when changing tabs.',
  tryIt:'Draft three bullets, add a link and leave a comment. Then change the font. Did the smaller tool set help or slow you down?',
  reuse:'Create a Write tab with Text, Lists and Notes groups. Reuse the existing list, link and comment commands. Keep Insert, Review and View available.',
  change:'Make Write the start tab, bind a compact style picker to the current paragraph, and expose toggled states for emphasis and lists. Keep this preset separate from the existing full-screen Focus command.',
  test:'Change paragraph styles with only the keyboard, switch to Text and back, and confirm that the picker and emphasis buttons reflect the selection.',
  scope:'Add a reusable style picker'
 },
 editor:{
  why:'For an editor working through a manuscript, finding a passage, marking it and discussing a change form one repeated task.',
  reason:'Review desk starts with the comment thread, then gives equal space to markup, search and manuscript checks. The author’s detailed text controls remain on Text. Sources groups footnotes, links and quotations.',
  tryIt:'Find Pacific, highlight it and leave a comment. Check the word count, then resolve the comment. Count the tab changes.',
  reuse:'Start with a Review desk custom tab. New Comment, Comments, Resolve, Find, Replace, Outline and Word Count already have commands. Existing code determines when Resolve is available.',
  change:'For a first trial, add the custom tab alongside the default ones. For the exact design, support mixed large and small buttons, the native highlight color menu and a Quote action bound to para.style with the Quote style.',
  test:'Verify that resolving a comment requires a valid thread. Check a protected document and a document without a Quote style, and keep disabled actions understandable.',
  scope:'Best first preset to trial'
 },
 base:{
  why:'A familiar reference lets you judge whether a different arrangement saves enough effort to justify relearning where commands live.',
  reason:'Home groups routine text editing. Insert, Layout, References and Review separate more specialized work. The gallery samples these groups so you can compare the same tasks against each proposal.',
  tryIt:'Add a table, return to Home and leave a comment. Compare with Everyday. Which locations could you predict before looking?',
  reuse:'Keep the current tab renderers, native menus, context-sensitive tabs and Quick Access toolbar. The native app already implements the complete reference.',
  change:'Register the existing default as a built-in choice. Preserve personal customizations separately before switching back to the default. Keep the current Home behavior unless another preset supplies a start tab.',
  test:'Switch away and back after customizing a group. Confirm that restoring the personal layout returns its tab order, hidden tabs and commands. Check that Quick Access stays unchanged.',
  scope:'Keep the current renderer'
 }
};
function selectedLayouts(){return (compare?pair:[current]).map(i=>layouts[i])}
function designDetail(l){
 const d=decisions[l.kind];
 return '<section class="reason" style="--ink:'+l.color+'"><h3>Why '+l.name+'?</h3><p>'+d.why+'</p><p>'+d.reason+'</p><p class="trial"><strong>Try it</strong> '+d.tryIt+'</p></section>'
}
function implementationDetail(l){
 const d=decisions[l.kind];
 return '<section class="reason" style="--ink:'+l.color+'"><h3>'+l.name+'</h3><strong>'+d.scope+'</strong><dl><dt>Reuse</dt><dd>'+d.reuse+'</dd><dt>Change</dt><dd>'+d.change+'</dd><dt>Verify</dt><dd>'+d.test+'</dd></dl></section>'
}
function architecture(){
 const alternatives=layouts.filter(l=>l.kind!=='base');
 const controls=new Set(alternatives.flatMap(l=>Object.values(l.tabs).flatMap(tab=>grouped(tab).flatMap(g=>g.tools))));
 const mapped=[...controls].filter(k=>ids[k]).length;
 return '<section class="shared"><h3>Shared work for the layout picker</h3><p>Across the '+alternatives.length+' proposals, '+mapped+' of '+controls.size+' distinct control labels already reference a command in the gallery inventory. A command reference tells us what to run. It does not specify how to draw the control or collect its arguments.</p>'+
 '<details open><summary>Keep the existing customization system</summary><p><code>RibbonLayout</code> already holds tab visibility, order, custom groups, command IDs and Quick Access. The existing <code>tools.customizeRibbon</code> command can replace the layout. A missing built-in tab is automatically restored, so presets must explicitly hide tabs they omit.</p></details>'+
 '<details><summary>Save and switch safely</summary><p>Add a named preset library and active layout ID to preferences. Save the current layout as My layout on first use. Preview a temporary copy, apply in one step and offer Restore previous. Keep Quick Access and keyboard shortcuts independent. Store each layout by stable ID so two windows cannot merge tabs from different presets.</p></details>'+
 '<details><summary>Reuse native controls</summary><p>Extract the groups now drawn inside individual tabs. Let a layout reference a whole group, a native picker or a command button. A plain <code>insert.table</code> call defaults to a 2 × 2 table. The existing grid lets the writer choose dimensions before running the same command.</p></details>'+
 '<details><summary>Keep navigation and automation working</summary><p>Use one resolved tab list for drawing, startup, fallback and Alt keytips. Preserve File and contextual tabs. Invalidate the ribbon and keyboard caches when a layout changes. Expose list, inspect, apply and restore through the engine so CLI and MCP can use them too.</p></details>'+
 '<details><summary>Roll out in stages</summary><p>Start with Review desk and reversible switching. Extract native groups for Everyday and Workflow, then add the compact controls for Focus and Classic. Verify upgrades, keyboard access, high contrast, narrow displays and right-to-left layouts on desktop and WASM.</p></details>'+
 '<p class="reference">Based on WordCraft main · d18d9a376b. This local demo leaves WordCraft preferences untouched.</p></section>'
}

function showNotes(){
 const list=selectedLayouts();
 show('Design notes · '+list.map(l=>l.name).join(' & '),
  '<div class="explanations '+(compare?'pair':'')+'">'+list.map(designDetail).join('')+'</div>'+
  '<p class="reference">These are design hypotheses. The demo samples WordCraft commands and excludes grayed controls. The downloadable outlines are for discussion and cannot be imported into WordCraft.</p>');
 modal.scrollTop=0;
 list.forEach(l=>button('Download '+l.name+' outline',()=>download(JSON.stringify(draft(l),null,2),l.kind+'-layout.json')))
}
function implementationPage(){
 const selectors=compare?'<div class="selection">'+pair.map((id,n)=>
  '<label>Layout '+(n+1)+' <select data-slot="'+n+'">'+layouts.map((l,i)=>
   '<option value="'+i+'" '+(id===i?'selected':'')+'>'+l.name+'</option>').join('')+'</select></label>'
 ).join('')+'</div>':'';
 return selectors+'<div class="explanations '+(compare?'pair':'')+'">'+selectedLayouts().map(implementationDetail).join('')+'</div>'+architecture()
}
