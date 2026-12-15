const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const edit=$('#edit'),modal=$('#modal'),paper=$('#paper');
const sample='<div class="hero"><small>Field notes &nbsp; / &nbsp; Vol. 04</small><h1>The Quiet Coast</h1></div><article><h2>Where the road meets the sea</h2><p>At the last bend in the road, the trees open up and the Pacific comes into view. From here, a narrow path follows the headland all the way to the lighthouse.</p><p>We walked it just after dawn. The tide was low enough to expose a second coastline, a miniature world of pools and channels cut into the dark rock.</p><h2>A morning on the trail</h2><p>Bring a notebook and a warm layer. The best place to stop is the wooden bench above the cove, where the wind drops and you can hear the water running back through the stones.</p></article>';
let current=0,pair=[0,1],compare=false,stars=[],tabs=[],expanded=false,selection=null,zoom=100,clip='',timer,notes=[],foot=0;
try {
 const saved = JSON.parse(localStorage.getItem('wcStars')||'[]');
 const legacy = ['every','flow','classic','minimal','editor','base'];
 stars = [...new Set(saved.map(id=>layouts.findIndex(l=>l.kind===(Number.isInteger(id)?legacy[id]:id))).filter(i=>i>=0))];
} catch {}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
function toast(msg){
 $('#feedback').textContent=msg;
 const box=$('#toast');box.textContent=msg;box.hidden=false;clearTimeout(timer);timer=setTimeout(()=>box.hidden=true,2400);
}
function art(index){
 const i=['every','flow','classic','minimal','editor','base'].indexOf(layouts[index].kind);
 let content='';
 const rect=(x,y,w,h,fill='currentColor',alpha=1,r=2)=>content+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" opacity="'+alpha+'"/>';
 const dots=(x,y,n,size=7,step=11,op=1)=>{for(let j=0;j<n;j++)rect(x+step*j,y,size,size,'currentColor',j%3===2?op*.5:op,1.5)};
 const lines=(x,y,n,w=19)=>{for(let j=0;j<n;j++)rect(x+j*(w+5),y,w,3,'currentColor',j?.36:1)};
 const div=x=>rect(x,34,1,24,'currentColor',.23);
 const card=(y,h)=>rect(9,y,162,h,'white',1,6);
 if(i===3){
  card(24,33);rect(17,34,32,13,'currentColor',.14);rect(21,39,17,3);dots(57,36,3,9,13);dots(104,36,2,9,13,.6);rect(135,34,27,13);
 }else if(i===2){
  card(10,60);lines(18,18,7,15);rect(10,26,160,1,'currentColor',.14);dots(18,32,4);dots(68,32,4,7,11,.6);dots(119,32,4);rect(10,45,160,1,'currentColor',.14);rect(18,51,39,11,'currentColor',.22);rect(61,51,20,11,'currentColor',.19);dots(90,53,3);dots(131,53,3,7,11,.65)
 }else if(i===1){
  for(let j=0;j<4;j++){rect(9+j*41,10,38,14,j?'white':'currentColor',1,5);rect(16+j*41,16,23,3,j?'currentColor':'white',j?.6:1)}
  for(let j=0;j<3;j++){rect(9+j*55,28,51,40,'white',1,5);rect(16+j*55,36,14,21,'currentColor',.9-j*.18);rect(35+j*55,37,16,4);rect(35+j*55,45,18,3,'currentColor',.45);rect(35+j*55,52,13,3,'currentColor',.45)}
 }else{
  card(10,60);lines(18,18,i===5?7:5,i===5?15:20);rect(10,27,160,1,'currentColor',.15);rect(18,26,18,2);
  if(i===0){
   rect(17,35,36,9,'currentColor',.27);rect(57,35,15,9,'currentColor',.18);dots(18,50,5);div(80);dots(88,36,3,8,12);dots(88,50,3,8,12,.62);div(127);rect(134,35,12,23);rect(150,35,12,23,'currentColor',.48)
  }else if(i===4){
   content+='<path fill="currentColor" d="M19 34h28v18H31l-8 6v-6h-4z"/>';rect(24,40,17,2,'white');rect(24,45,10,2,'white');div(54);dots(62,35,2,10,16);dots(62,50,2,10,16,.5);div(95);for(let j=0;j<3;j++){rect(103,35+j*9,6,5);rect(114,35+j*9,45-j*7,4,'currentColor',.4)}
  }else{
   for(let j=0;j<4;j++){let x=17+j*38;rect(x,36,13,18,'currentColor',.78);dots(x+17,36,2,6,8,.6);dots(x+17,48,2,6,8,.4);rect(x+5,60,19,2,'currentColor',.35);if(j<3)div(x+34)}
  }
 }
 return '<svg viewBox="0 0 180 80" aria-hidden="true">'+content+'</svg>'
}
function star(i){
 return '<button class="star" data-star="'+i+'" aria-label="Favorite '+layouts[i].name+'" aria-pressed="'+stars.includes(i)+'" title="Favorite '+layouts[i].name+'">'+icon('star',19)+'</button>'
}
function paintCards(){
 for(const id of ['gallery','compare','implement']){
  $('#'+id).setAttribute('aria-pressed',id===(implementing?'implement':compare?'compare':'gallery'))
 }
 $('#cards').style.display=compare?'none':'';
 $('#cards').innerHTML=compare?'':layouts.map((l,i)=>'<div class="card '+(current===i?'active':'')+'" style="--ink:'+l.color+';--tint:'+l.tint+'"><button class="pick" data-pick="'+i+'" aria-pressed="'+(current===i)+'" title="'+l.summary+'"><span class="art">'+art(i)+'</span><span class="name">'+l.name+(current===i?'<span class="tick">'+'<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="white"><path d="M3 10L8 15L17 5"/></svg>'+'</span>':'')+'</span></button>'+star(i)+'</div>').join('');
}
function select(key,items,selected){
 return '<select aria-label="'+labels[key]+'" class="'+key+'" data-select="'+key+'">'+items.map(v=>'<option '+(v===selected?'selected':'')+'>'+v+'</option>').join('')+'</select>'
}
function tool(t){
 const k=t.replace(/^[~+]/,''),big=t.startsWith('+'),cap=t.startsWith('~'),swatch=['normal','heading','sub'].includes(k);
 if(k==='font')return select(k,['Georgia','Arial','Verdana','Courier New','Times New Roman']);
 if(k==='size')return select(k,[10,12,14,16,18,24,30,36,48],14);
 if(k==='style')return select(k,['Normal','Heading 1','Heading 2','Quote']);
 const text=labels[k],off=['dictate','editor'].includes(k);
 if(off)return '<button disabled class="tool big" title="'+text+' is outside the browser demo">'+icon(k,36)+text+'</button>';
 return '<button title="'+text+'" aria-label="'+text+'" data-action="'+k+'" class="tool '+(big?'big ':'')+(swatch?'swatch '+k:'')+'">'+(swatch?'<b>AaBbCcDd</b>':icon(k,big?36:17))+(swatch||cap||big?text:'')+(k==='more'?icon('down',15):'')+'</button>'
}
const row=s=>s.split(' ').map(t=>t==='|'?'<i></i>':tool(t)).join('');
function ribbon(i,slot){
 const l=layouts[i],active=tabs[slot]??l.start;
 const names=l.kind==='base'?['File','Home','Insert','Draw','Design','Layout','References','Mailings','Review','View','Help']:Object.keys(l.tabs);
 const tabsRow='<div class="tabs">'+names.map(name=>!l.tabs[name]?'<button disabled data-tab="'+name+'" title="Outside the browser demo">'+name+'</button>':'<button data-tab="'+name+'" class="'+(name===active?'current':'')+'" aria-pressed="'+(name===active)+'">'+name+'</button>').join('')+'<div class="spacer"></div>'+tool('~comments')+tool(collapsed?'reveal':'collapse')+'</div>';
 const head=compare?'<div class="panehead"><select aria-label="Layout '+(slot+1)+'" data-slot="'+slot+'">'+layouts.map((v,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+v.name+'</option>').join('')+'</select><p>'+decisions[l.kind].why+'</p>'+star(i)+'</div>':'';
 const bar='<div class="bar">'+grouped(l.tabs[active]).map(g=>{
  const stack=g.name==='Clipboard';
  let rows=stack?'<div class="clipboard">'+tool('+paste')+'<div>'+g.tools.slice(1).map(k=>tool('~'+k)).join('')+'</div></div>':g.row.split(' / ').map(r=>'<div class="row">'+row(r)+'</div>').join('');
  if(g.name==='Styles'){
   const extra=(key,name)=>'<button class="tool swatch extra wc-'+key+'" data-action="'+key+'" aria-label="'+name+'"><b>AaBbCcDd</b>'+name+'</button>';
   rows=rows.replace(tool('normal'),tool('normal')+extra('compact','No Spacing')).replace(tool('heading'),tool('heading')+extra('title','Title')).replace(tool('sub'),tool('sub')+extra('subtitle','Subtitle'))
  }
  const launcher=['Clipboard','Font','Paragraph','Styles'].includes(g.name)?'<button class="launcher" data-launch="'+g.name+'" aria-label="'+g.name+' options" title="'+g.name+' options"><svg width="11" height="11" viewBox="0 0 12 12" stroke="currentColor" fill="none"><path d="M1 3V11H9M4 2L11 9M7 9H11V5"/></svg></button>':'';
  return '<div class="group" role="group" aria-label="'+g.name+'"><div class="rows">'+rows+'</div><span>'+g.name+'</span>'+launcher+'</div>'
 }).join('')+'</div>';
 return '<div class="wc" style="--tint:'+l.tint+'" data-pane="'+slot+'">'+head+tabsRow+(collapsed?'':bar)+'</div>'
}
let collapsed=false,implementing=false;
function paint(){
 $('#quick').innerHTML=tool('save')+tool('undo')+tool('redo')+tool('ruler')+'<strong>The Quiet Coast — Sample</strong><button data-action="search">'+icon('search',17)+'<span>Search commands</span></button>';
 $('#ruler').innerHTML='<div>'+Array.from({length:7},(_,i)=>'<span>'+(i||'')+'</span>').join('')+'</div>';
 paintCards();
 for(const id of ['info','workspace','paths'])$('#'+id).hidden=implementing;
 $('#implementation').hidden=!implementing;
 $('#implementation').innerHTML=implementing?implementationPage():'';
 $('.intro p').textContent=implementing?'Explore the native controls, changes and checks for '+(compare?'both layouts.':'each layout.'):'Try different layouts on the same editable document. Star your favorites to compare them.';
 if(implementing)return;
 $('#info').innerHTML=icon('info',17)+'<span>'+(compare?'Both ribbons edit the same page. Compare click counts below.':'<b>Why '+layouts[current].name+'?</b> '+decisions[layouts[current].kind].why)+'</span><div class="spacer"></div><button id="notes" aria-haspopup="dialog" data-reason>'+icon('book',17)+'Design notes</button><button data-action="reset" title="Reset sample" aria-label="Reset sample">'+icon('reset',17)+'<span class="optional">Reset sample</span></button>'+tool(expanded?'shrink':'expand');
 $('#ribbons').innerHTML=(compare?pair:[current]).map(ribbon).join('');
 $('#paths').innerHTML=compare?paths():'';
 update();
}
function paths(){
 const list=pair.map(i=>layouts[i]);
 return '<h2>Clicks from the starting view</h2><p>Counts include opening a tab or menu and pressing the command. They exclude typing, scrolling, dialog steps, command search and the shared top bar.</p><table><thead><tr><th>Task</th>'+list.map(l=>'<th>'+l.name+'</th>').join('')+'</tr></thead><tbody>'+['bold','bullet','table','note','comment','stats','columns','find'].map(k=>'<tr><th>'+labels[k]+'</th>'+list.map(l=>{const r=route(l,k);return '<td><b>'+r.length+'</b>'+r.map(n=>n===k?labels[k]:n==='Toolbar'?'Toolbar · '+labels[k]:n).join(' › ')+'</td>'}).join('')+'</tr>').join('')+'</tbody></table>'
}
function switchMode(value){
 implementing=false;
 if(value===compare){paint();return}
 if(value&&!compare)pair=stars.length>=2?stars.slice(0,2):[current,stars.find(i=>i!==current)??(current===0?layouts.findIndex(l=>l.kind==="base"):0)];
 if(!value&&compare)current=pair[0];
 compare=value;tabs=[];paint();
}
function toggle(i){
 stars=stars.includes(i)?stars.filter(x=>x!==i):[...stars,i];
 try{localStorage.setItem('wcStars',JSON.stringify(stars.map(i=>layouts[i].kind)))}catch{toast('Favorites available for this visit only')}
 paintCards();
 $$('[data-star]').forEach(b=>b.setAttribute('aria-pressed',stars.includes(+b.dataset.star)));
}
function show(title,html,buttons=''){
 modal.innerHTML='<div class="line"><h2 id="title">'+title+'</h2><div class="spacer"></div><button aria-label="Close" data-close>'+icon('close',21)+'</button></div>'+html+(buttons?'<div class="actions">'+buttons+'</div>':'');
 if(!modal.open)modal.showModal();
 modal.querySelector('input,textarea')?.focus()
}
function button(label,cb,primary=false){
 const b=document.createElement('button');b.textContent=label;b.className=primary?'primary':'choice';b.onclick=cb;modal.append(b)
}
function download(data,name){
 const url=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
$('#gallery').onclick=()=>switchMode(false);
$('#compare').onclick=()=>switchMode(true);
$('#implement').onclick=()=>{implementing=true;paint()};
function remember(){
 const sel=getSelection();
 if(sel.rangeCount&&edit.contains(sel.getRangeAt(0).commonAncestorContainer))selection=sel.getRangeAt(0).cloneRange();
}
function place(range){
 edit.focus({preventScroll:true});const s=getSelection();s.removeAllRanges();s.addRange(range);remember()
}
function restore(){
 if(!selection||!edit.contains(selection.commonAncestorContainer)){
  selection=document.createRange();selection.selectNodeContents(edit.querySelector('p')||edit);selection.collapse(true)
 }
 place(selection);
}
function cmd(key,value){
 restore();
 const ok=document.execCommand(key,false,value);
 remember();update();
 return ok
}
function update(){
 const text=edit.innerText.trim();
 $('#words').textContent=(text?text.split(/\s+/).length:0)+' words';
 $('#zoom').textContent=zoom+'%';paper.style.zoom=zoom/100;document.getElementById("ruler").style.zoom=zoom/100;
 const blockType=document.queryCommandValue('formatBlock')||'p';document.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-pressed',formats[b.dataset.action]===blockType));for(const k of ['bold','italic','underline','strike','left','center','right','justify','bullet','numbers']){
  const state=(!selection&&k==='left')||document.queryCommandState(commands[k]);
  $$('[data-action="'+k+'"]').forEach(b=>b.setAttribute('aria-pressed',state))
 }
}
function reset(){
 edit.innerHTML=sample;edit.classList.remove('marks');edit.removeAttribute('dir');brush=null;edit.removeAttribute('style');paper.removeAttribute('style');
 selection=null;zoom=100;notes=[];foot=0;clip='';$('#feedback').textContent='';update()
}
function ask(title,fields,submit,cb){
 show(title,'<form>'+fields.map(([name,value])=>'<label>'+name+'<input maxlength="300" '+(value===undefined?'required':'')+'></label>').join('')+'<p role="alert"></p><div class="actions"><button class="primary">'+submit+'</button></div></form>');
 const form=modal.querySelector('form');
 form.onsubmit=e=>{
  e.preventDefault();const values=Array.from(form.querySelectorAll('input'),x=>x.value.trim());
  modal.close();
  const msg=cb(...values);
  if(msg){form.querySelector('[role=alert]').textContent=msg;modal.showModal();form.querySelector('input').focus();return}
  restore();update()
 }
}
function options(title,list,cb){
 show(title,'');list.forEach(v=>button(v,()=>{modal.close();cb(v)}))
}
function locate(term){
 const walker=document.createTreeWalker(edit,NodeFilter.SHOW_TEXT);
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  const pos=n.data.toLowerCase().indexOf(term.toLowerCase());
  if(pos<0)continue;
  const r=document.createRange();r.setStart(n,pos);r.setEnd(n,Math.min(pos+term.length,n.length));place(r);n.parentElement.scrollIntoView({block:'nearest'});return true
 }
 return false
}
function comments(){
 show('Comments',notes.length?'<p>Choose a comment to resolve it.</p>':'<p>No open comments in this sample.</p>');
 notes.forEach((n,i)=>button((n.quote?'“'+n.quote+'” · ':'')+n.text+' · Resolve',()=>{notes.splice(i,1);comments()}));
 button('New comment',()=>{modal.close();action('comment')},true)
}
const commands={undo:'undo',redo:'redo',bold:'bold',italic:'italic',underline:'underline',strike:'strikeThrough',clear:'removeFormat',left:'justifyLeft',right:'justifyRight',center:'justifyCenter',justify:'justifyFull',bullet:'insertUnorderedList',numbers:'insertOrderedList',indent:'indent',rule:'insertHorizontalRule'};
const formats={normal:'p',heading:'h2',sub:'h3',quote:'blockquote'};
function action(k,slot=0){
 if(k==='reset'){reset();toast('Sample restored');return}
 if(['expand','shrink','focus'].includes(k)){expanded=!expanded;document.body.classList.toggle('full',expanded);paint();return}
 if(k==='plus'||k==='minus'){zoom=Math.min(160,Math.max(60,zoom+(k==='plus'?10:-10)));update();return}
 if(nativeAction(k))return
 if(k in commands){if(!cmd(commands[k])&&['undo','redo'].includes(k))toast('No more edits to '+k);return}
 if(k in formats){cmd('formatBlock',formats[k]);const el=block();if(el!==edit){el.style.margin='';el.style.fontSize='';el.style.color=''}return}
 if(k==='font'){cmd('fontName',eventValue);return}
 if(k==='size'){
  cmd('fontSize','7');
  edit.querySelectorAll('font[size="7"]').forEach(el=>{el.removeAttribute('size');el.style.fontSize=eventValue+'pt'});return
 }
 if(k==='highlight'){cmd('hiliteColor','#ffe982');return}
 if(k==='color'){options('Text color',['Ocean blue','Pine green','Berry','Black'],v=>cmd('foreColor',({'Ocean blue':'#2655cc','Pine green':'#12634d',Berry:'#af1949',Black:'#111111'})[v]));return}
 if(k==='spacing'){options('Line spacing',['1','1.25','1.5','2'],v=>{restore();const n=selection.startContainer;const el=(n.nodeType===1?n:n.parentElement).closest('p,h1,h2,h3,li,blockquote');(el||edit).style.lineHeight=v});return}
 if(k==='columns'){options('Body columns',['One','Two','Three'],v=>(edit.querySelector('article')||edit).style.columnCount=1+['One','Two','Three'].indexOf(v));return}
 if(k==='width'){options('Page margins',['Narrow','Regular','Wide'],v=>{const n={Narrow:4,Regular:8,Wide:14}[v];edit.style.setProperty('--inset',n+'%');edit.style.setProperty('--fraction',n/100)});return}
 if(k==='theme'){options('Page color',['Follow theme','White','Linen','Mist'],v=>paper.style.background={['Follow theme']:'',White:'white',Linen:'#fff9eb',Mist:'#f2f8ff'}[v]);return}
 if(k==='table'){options('Insert table',['2 × 2','3 × 3','4 × 4'],v=>{let n=Number(v[0]);cmd('insertHTML','<table>'+('<tr>'+'<td>&nbsp;</td>'.repeat(n)+'</tr>').repeat(n)+'</table><p><br></p>')});return}
 if(k==='image'){cmd('insertHTML','<img src="coast.svg" alt="Lighthouse on a rocky coastline">');return}
 if(k==='link'){ask('Insert link',[['Web address']],'Apply',url=>{if(!/^https?:\/\/[^\s]+$/i.test(url))return 'Enter a full web address starting with https://';restore();if(selection.collapsed){cmd('insertText',url);locate(url)}cmd('createLink',url)});return}
 if(k==='copy'||k==='cut'){restore();if(selection.collapsed)return toast('Select text on the page first');clip=selection.toString();if(k==='cut')cmd('delete');toast('Copied to the sample clipboard');return}
 if(k==='paste'){if(clip)cmd('insertText',clip);else ask('Sample clipboard',[['Text to paste']],'Paste',s=>{clip=s;cmd('insertText',s)});return}
 if(k==='comment'){const quote=selection?.toString().slice(0,80);ask('New comment',[['Comment']],'Add comment',text=>{notes.push({text,quote});toast('Comment added · '+notes.length+' open')});return}
 if(k==='comments'||k==='check'){comments();return}
 if(k==='note'){ask('Footnote',[['Note text']],'Insert',text=>{cmd('insertHTML','<sup>['+(++foot)+']</sup>');const p=document.createElement('p');p.textContent='['+foot+'] '+text;edit.append(p)});return}
 if(k==='find'||k==='replace'){ask(labels[k],k==='find'?[['Find text']]:[['Find text'],['Replace with',''] ],k==='find'?'Find first':'Replace first',(term,replacement)=>{if(!term||!locate(term))return 'No matching text found.';if(k==='replace')cmd('insertText',replacement)});return}
 if(k==='stats'){show('Word count','<p>'+$('#words').textContent+' · '+edit.innerText.length+' characters · '+edit.querySelectorAll('p').length+' paragraphs</p>');return}
 if(k==='outline'){
  const heads=$$('#edit h1,#edit h2,#edit h3');
  show('Outline',heads.length?'':'<p>Add a heading to see it here.</p>');
  heads.forEach(h=>button(h.innerText,()=>{modal.close();const r=document.createRange();r.selectNodeContents(h);place(r);h.scrollIntoView({block:'center'})}));return
 }
 if(k==='save'){download(edit.innerText,'coast.txt');return}
 if(k==='print'){window.print();return}
}
let eventValue=14;
document.addEventListener('selectionchange',()=>{if(edit.contains(getSelection()?.anchorNode)){remember();update()}});
edit.addEventListener('input',update);
edit.addEventListener('paste',e=>{e.preventDefault();remember();cmd('insertText',e.clipboardData.getData('text/plain'))});
edit.addEventListener('drop',e=>e.preventDefault());
document.addEventListener('mousedown',e=>{if(e.target.closest('button[data-action]'))e.preventDefault()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset,slot=Number(b.closest('[data-pane]')?.dataset.pane||0);
 if('reason' in d){showNotes();return}
 if('close' in d){modal.close();return}
 if('star' in d){toggle(+d.star);if(!compare)$('#cards [data-star="'+d.star+'"]')?.focus({preventScroll:true});return}
 if('pick' in d){current=+d.pick;tabs=[];paint();$('[data-pick="'+current+'"]').focus({preventScroll:true});return}
 if(d.tab){
  tabs[slot]=d.tab;collapsed=false;
  paint();const tab=$('[data-pane="'+slot+'"] [data-tab="'+d.tab+'"]');tab.focus({preventScroll:true});tab.scrollIntoView({block:'nearest',inline:'nearest'});return
 }
 if(d.launch){const l=layouts[compare?pair[slot]:current];const group=grouped(l.tabs[tabs[slot]??l.start]).find(g=>g.name===d.launch);picker(group.name,group.tools);return}
 if(d.action)action(d.action,slot)
});
document.addEventListener('change',e=>{
 const d=e.target.dataset;
 if('slot' in d){
  const n=+d.slot,i=+e.target.value;
  if(pair[1-n]===i){pair.reverse();tabs.reverse()}else{pair[n]=i;tabs[n]=undefined}
  paint();$('[data-slot="'+n+'"]').focus({preventScroll:true});return
 }
 if(d.select){eventValue=e.target.value;action(d.select==='style'?['normal','heading','sub','quote'][e.target.selectedIndex]:d.select)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&expanded)action('shrink')});
function picker(title,tools){
 const all=Array.from(new Set(tools)).filter(k=>!['editor','dictate','reset','search'].includes(k));
 show(title,'<input aria-label="Filter commands" placeholder="Filter commands"><div id="matches"></div>');
 const filter=modal.querySelector('input');
 const render=()=>{
  const matches=$('#matches');matches.replaceChildren();
  all.filter(k=>labels[k].toLowerCase().includes(filter.value.toLowerCase())).forEach(k=>{
   const b=document.createElement('button');b.className='choice';b.textContent=labels[k];
   b.onclick=()=>{
    modal.close();
    if(['font','size','style'].includes(k)){
     const selectBox=document.querySelector('select.'+k);
     if(selectBox)selectBox.focus();
     return
    }
    action(k)
   };matches.append(b)
  });
  if(!matches.children.length)matches.textContent='No matching commands.'
 };
 filter.oninput=render;render()
}
function block(){
 restore();
 const node=selection.startContainer;
 const el=(node.nodeType===1?node:node.parentElement).closest('p,h1,h2,h3,li,blockquote,td');
 return el&&edit.contains(el)?el:edit
}
let brush=null;
function nativeAction(k){
 if(k==='collapse'||k==='reveal'){collapsed=!collapsed;paint();return true}
 if(k==='ruler'){$('#ruler').hidden=!$('#ruler').hidden;return true}
 if(k==='search'){
  const all=(compare?pair:[current]).flatMap(i=>Object.values(layouts[i].tabs).flatMap(t=>grouped(t).flatMap(g=>g.tools)));
  picker('Search commands',all.filter(n=>!['font','size','style'].includes(n)));return true
 }
 if(['title','subtitle','compact'].includes(k)){
  cmd('formatBlock','p');const el=block();
  if(el!==edit){
   el.style.fontSize=k==='title'?'2rem':k==='subtitle'?'1.25rem':'';
   el.style.color=k==='subtitle'?'var(--subtitle,#555)':'';
   el.style.margin=k==='compact'?'0':'';
  }
  return true
 }
 if(k==='select'){const r=document.createRange();r.selectNodeContents(edit);place(r);return true}
 if(k==='marks'){edit.classList.toggle('marks');return true}
 if(k==='format'){
  restore();
  if(!brush){
   brush=['bold','italic','underline','strikeThrough'].map(key=>[key,document.queryCommandState(key)]);
   toast('Select new text and press Format again to apply emphasis.')
  }else{
   for(const [key,state] of brush)if(document.queryCommandState(key)!==state)cmd(key);
   brush=null;toast('Emphasis applied')
  }
  return true
 }
 if(k==='case'){
  restore();const text=selection.toString();
  if(!text)toast('Select text first');
  else options('Change case',['UPPERCASE','lowercase','Title Case'],v=>cmd('insertText',v==='UPPERCASE'?text.toUpperCase():v==='lowercase'?text.toLowerCase():text.toLowerCase().replace(/\b\w/g,x=>x.toUpperCase())));
  return true
 }
 if(k==='grow'||k==='smaller'){
  restore();const node=selection.startContainer;
  eventValue=Math.max(6,Math.min(72,Math.round(parseFloat(getComputedStyle(node.nodeType===1?node:node.parentElement).fontSize)*.75)+(k==='grow'?2:-2)));
  action('size');return true
 }
 if(['subscript','superscript','outdent'].includes(k)){cmd(k);return true}
 if(k==='multilevel'){cmd('insertOrderedList');cmd('indent');return true}
 if(k==='sort'){
  const list=block().closest('ul,ol');
  if(!list||!edit.contains(list))toast('Place the cursor in a list to sort it.');
  else Array.from(list.children).sort((a,b)=>a.innerText.localeCompare(b.innerText)).forEach(n=>list.append(n));
  return true
 }
 if(k==='textLtr'||k==='textRtl'){block().dir=k==='textLtr'?'ltr':'rtl';return true}
 if(k==='shading'){const b=block();b.style.backgroundColor=b.style.backgroundColor?'':'var(--shading,#e1edff)';return true}
 if(k==='borders'){const b=block();b.style.borderBottom=b.style.borderBottom?'':'1px solid #52617a';return true}
 return false
}

reset();paint();
