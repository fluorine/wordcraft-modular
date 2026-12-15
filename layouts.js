const labels={
 grow:'Increase font size',smaller:'Decrease font size',case:'Change case',superscript:'Superscript',subscript:'Subscript',format:'Format',select:'Select',outdent:'Decrease indent',textLtr:'Left to right',textRtl:'Right to left',marks:'Formatting marks',shading:'Shading',borders:'Borders',sort:'Sort',multilevel:'Multilevel list',dictate:'Dictate',editor:'Editor',collapse:'Collapse ribbon',reveal:'Show ribbon',ruler:'Ruler',search:'Search commands',
 undo:'Undo',redo:'Redo',paste:'Paste',cut:'Cut',copy:'Copy',clear:'Clear formatting',font:'Font',size:'Font size',
 bold:'Bold',italic:'Italic',underline:'Underline',strike:'Strikethrough',highlight:'Highlight',color:'Text color',
 left:'Align left',right:'Align right',center:'Center',justify:'Justify',bullet:'Bullets',numbers:'Numbering',indent:'Indent',spacing:'Line spacing',
 normal:'Normal',heading:'Heading 1',sub:'Heading 2',quote:'Quote',style:'Style',
 table:'Table',image:'Picture',link:'Link',comment:'Comment',find:'Find',replace:'Replace',rule:'Divider',
 columns:'Columns',width:'Margins',note:'Footnote',save:'Save text',print:'Print',stats:'Word count',outline:'Outline',
 comments:'Comments',focus:'Focus',theme:'Page color',more:'More tools',check:'Resolve',reset:'Reset sample',expand:'Expand preview',shrink:'Exit preview'
};
const ids={
 grow:'format.growFont',smaller:'format.shrinkFont',case:'format.changeCase',superscript:'format.superscript',subscript:'format.subscript',format:'edit.formatPainter',outdent:'para.outdent',textLtr:'para.ltr',textRtl:'para.rtl',marks:'view.marks',shading:'para.shading',borders:'para.borders',sort:'para.sort',multilevel:'para.multilevel',ruler:'view.ruler',
 undo:'edit.undo',redo:'edit.redo',paste:'edit.paste',cut:'edit.cut',copy:'edit.copy',clear:'format.clear',
 font:'format.fontDialog',size:'format.fontDialog',bold:'format.bold',italic:'format.italic',underline:'format.underline',
 strike:'format.strikethrough',highlight:'format.highlight',color:'format.color',left:'para.alignLeft',center:'para.alignCenter',
 right:'para.alignRight',justify:'para.justify',bullet:'para.bullets',numbers:'para.numbering',indent:'para.indent',spacing:'para.lineSpacing',
 normal:'para.normal',heading:'para.heading1',sub:'para.heading2',style:'styles.pane',table:'insert.table',image:'insert.picture',link:'insert.link',
 comment:'review.newComment',find:'edit.find',replace:'edit.findReplace',rule:'insert.horizontalLine',columns:'layout.columns',
 width:'layout.margins',note:'references.footnote',print:'file.print',stats:'review.wordCount',outline:'view.outline',comments:'review.comments',
 focus:'view.focus',check:'review.resolveComment'
};
// Each tab has ordered groups. Slash starts another row. + is a large button, ~ shows its caption inline.
const typography='Font:font size grow smaller case clear / bold italic underline strike subscript superscript highlight color';
const paragraph='Paragraph:bullet numbers multilevel outdent indent sort marks / left center right justify textLtr textRtl spacing shading borders';
const styles='Styles:normal heading sub';
const insert='Insert:+table +image +link';
const review='Review:+comment +find';
const add=['Objects:+table +image','Connections:+link +note','Details:+rule +comment'];
const page=['Page setup:+width +columns +theme','Paragraph:'+paragraph.split(':')[1],'Structure:+heading +sub +rule'];
const proof=['Feedback:+comment +comments +check','Revision:+find +replace +stats','Markup:+highlight +strike +clear'];
const reading=['Navigate:+outline +find +ruler','Read:+focus +theme','Document:+stats +print'];
const clipboardGroup='Clipboard:+paste ~cut ~copy ~format';
const file=['Document:+save +print +reset'];
const layouts=[
 {name:'Everyday',color:'#315fea',tint:'#e7eeff',kind:'every',
 summary:'Keep formatting, inserts and comments together for everyday writing.',
 trade:'One tab handles a short document. Clipboard tools move to Edit, and the wide Home row needs room.',
 build:'A custom tab can collect the commands today. Inline pickers and style previews need reusable controls.',
 tabs:{Home:[typography,paragraph,styles,insert,review],Edit:[clipboardGroup,'History:+undo +redo','Search:+find +replace','Clean up:+clear'],Insert:add,Layout:page,Review:proof,View:reading,File:file}},
 {name:'Workflow',color:'#7848cf',tint:'#f0e9ff',kind:'flow',
 summary:'Move from planning to publishing with one set of tools for each stage.',
 trade:'The next step is easy to find. A command can belong to several stages, so some tools repeat.',
 build:'Custom tabs and groups can approximate these stages now. The stages use standard tabs. The style gallery still needs a reusable native group.',
 tabs:{Plan:['Structure:+outline +heading +sub','Capture:+bullet +numbers +note','Research:+link +comment'],Draft:[styles,typography,'Add:+table +image +link','Check:+stats'],Refine:[...proof,'Structure:+outline'],Format:[typography,paragraph,...page.slice(0,1)],Publish:['Inspect:+comments +stats +focus','Page:+width +columns','Output:+save +print']}},
 {name:'Classic',color:'#087e73',tint:'#dbf5ee',kind:'classic',
 summary:'An OpenOffice-inspired pair of toolbars becomes a single Standard tab in the WordCraft ribbon.',
 trade:'Common actions share a dense two-row band. Small buttons require familiarity with the icons.',
 build:'Custom groups can hold these commands. Matching two precise rows and inline fields requires new group controls.',
 tabs:{Standard:['Document:save print undo redo / cut copy paste format','Formatting:style font size / bold italic underline strike color highlight clear grow smaller','Paragraph:left center right justify / bullet numbers indent spacing','Objects:table image / link note','Tools:find replace / comment stats'],Edit:[clipboardGroup,'Search:+find +replace'],View:reading,Insert:add,Format:[typography,paragraph,styles,page[0]],Tools:proof}},
 {name:'Focus',color:'#b76a0c',tint:'#fff1d9',kind:'minimal',
 summary:'Write with a small set of tools on one tab. Switch tabs for detailed formatting and review.',
 trade:'The Write tab removes visual clutter. Infrequent actions take an extra step.',
 build:'Custom command groups can approximate Write. The inline style picker needs a reusable native control.',
 tabs:{Write:['Text:style / bold italic underline','Lists:+bullet +numbers','Notes:+link +comment'],Text:[typography,paragraph,styles],Insert:add,Page:page,Review:proof,View:reading,File:file}},
 {name:'Editorial',color:'#c43c72',tint:'#ffe7f1',kind:'editor',
 summary:'Lead with comments, revisions and word count when reviewing a draft.',
 trade:'Feedback is one click away. Basic formatting is on a separate tab, which costs time while drafting.',
 build:'An editing tab is a good first native preset. Its command groups fit the current model. Live counts would need a new control.',
 tabs:{'Review desk':['Discuss:+comment +comments +check','Mark up:~highlight ~strike / ~clear','Search:+find +replace','Manuscript:+outline +stats'],Text:[typography,paragraph,styles],Sources:['Cite:+note +link +quote','Illustrate:+table +image','Separate:+rule'],Proof:reading,Page:page,File:file}},
 {name:'WordCraft',color:'#586783',tint:'#e8edf4',kind:'base',
 summary:'A condensed reference for the current WordCraft ribbon, with familiar groups and tabs.',
 trade:'A predictable place for each command. Common tasks often cross tabs, and groups compete for space.',
 build:'This reference samples the current organization. The native app has more controls, contextual tabs and overflow behavior.',
 tabs:{File:file,Home:[clipboardGroup,typography,paragraph,styles,'Editing:~find / ~replace / ~select','Voice:+dictate','Editor:+editor'],Insert:add,Design:['Appearance:+theme +rule',styles],Layout:page,References:['Sources:+note +link','Navigation:+outline'],Review:proof,View:reading},start:'Home'}
];
for(const l of layouts){
  l.start=l.start||Object.keys(l.tabs)[0];
  l.tabs={File:file,...l.tabs}
}
function tokens(row){return row.split(/\s+/).filter(x=>x&&!['/','|'].includes(x)).map(x=>x.replace(/^[+~]/,''))}
function grouped(data){return data.map(s=>{const [name,row]=s.split(':');return {name,row,tools:tokens(row)}})}
function route(l,id){
 if(l.fixed?.some(row=>tokens(row).includes(id)))return ['Toolbar'];
 const home=l.start||Object.keys(l.tabs)[0];
 for(const name of new Set([home,...Object.keys(l.tabs)])){
  const g=grouped(l.tabs[name]).find(x=>x.tools.includes(id));
  if(!g)continue;
   return name!==home?[name,id]:[id];
 }
 return [];
}
function draft(l){
 return {concept:l.name,reference:'WordCraft d18d9a376b',description:l.summary,rationale:decisions[l.kind].why,tradeoff:l.trade,implementation:decisions[l.kind],
  usage:'Design inventory only. No import or preference changes. IDs identify related WordCraft commands. Some actions need parameters or a dialog.',
  toolbars:l.fixed?.map(tokens),tabs:Object.entries(l.tabs).map(([name,groups])=>({name,groups:grouped(groups).map(g=>({name:g.name,commands:g.tools.map(k=>({label:labels[k],id:ids[k]||null}))}))}))};
}
