'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let options={...Mockup.defaults},screens=[],isExample=true,busy=false,statusTimer=null,renderFrame=null;
function message(text){clearTimeout(statusTimer);$('#status').textContent=text;statusTimer=setTimeout(()=>{$('#status').textContent='';},8000);}
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function setBusy(value){busy=value;$$('[data-upload],#load-examples,#examples-empty,#clear,#export,#export-main').forEach(b=>b.disabled=value);$('#files').disabled=value;}
function update(){
  const model=Mockup.layout(screens.map(s=>(s.img.naturalWidth||s.img.width)/(s.img.naturalHeight||s.img.height)),options);
  // Preview pixels are capped; exports always render at the chosen full resolution.
  Mockup.render($('#preview'),screens.map(s=>s.img),options,Math.min(1,1100/model.view.w,750/model.view.h));
  const w=Math.round(model.view.w),h=Math.round(model.view.h),scale=Number($('#scale').value);
  $('#dimensions').textContent=`${w} × ${h} px base${options.trim?' · cropped':''}`;$('#export-size').textContent=`${Math.round(model.view.w*scale)} × ${Math.round(model.view.h*scale)} pixels`;
  $('#empty').hidden=screens.length>0;$('#export').disabled=busy||!screens.length;$('#export-main').disabled=busy||!screens.length;
  $('#preview-label').textContent=!screens.length?'Add your first screenshot':isExample?'Original fictional examples':`${options.layout==='single'?1:screens.length} screen${options.layout==='single'||screens.length===1?'':'s'} in composition`;
  $('#preview').setAttribute('aria-label',`${options.layout} mockup preview with ${options.layout==='single'?Math.min(1,screens.length):screens.length} screens; ${w} by ${h} base pixels`);
}
function schedule(){cancelAnimationFrame(renderFrame);renderFrame=requestAnimationFrame(update);}
function sync(){
  for(const [key,value] of Object.entries(options)){const el=$('#'+key);if(!el)continue;if(el.type==='checkbox')el.checked=value;else el.value=String(value);}
  $$('output[data-for]').forEach(e=>e.value=options[e.dataset.for]);
  $$('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layout===options.layout)));
  $$('[data-background]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.background===options.background)));
  $('#background-name').textContent=Mockup.backgrounds.find(b=>b.id===options.background).name;
  $('#custom-colors').hidden=options.background!=='custom';$('#bezel').disabled=!options.frame;$('#shadow').disabled=options.trim;
  $('#trim-note').textContent=options.trim?'Transparent crop is on. Background and shadow are omitted; export dimensions follow the screens.':'Crop removes the background, outer padding and shadow from the export.';
  $('#screen-hint').textContent=options.layout==='single'?'Single uses the first screen. Move another screen left to feature it.':'Arrange screens left to right using the arrow buttons.';schedule();
}
function release(list){list.forEach(s=>{if(s.url.startsWith('blob:'))URL.revokeObjectURL(s.url);});}
function tray(){
  $('#screen-count').textContent=`${screens.length} / 6`;$('#screens').replaceChildren();
  screens.forEach((s,i)=>{const card=make('div','screen'),img=make('img');img.src=s.url;img.alt=s.name;const name=make('p','',s.name);name.title=s.name;const actions=make('div','screen-actions');
    [['←','Move '+s.name+' left',-1],['→','Move '+s.name+' right',1],['×','Remove '+s.name,0]].forEach(([text,label,delta])=>{const b=make('button','',text);b.setAttribute('aria-label',label);b.disabled=busy||(delta===-1&&i===0)||(delta===1&&i===screens.length-1);b.addEventListener('click',()=>{if(busy)return;if(delta){[screens[i],screens[i+delta]]=[screens[i+delta],screens[i]];}else{release([screens[i]]);screens.splice(i,1);}tray();update();});actions.append(b);});card.append(img,name,actions);$('#screens').append(card);
  });
}
function exampleScreen(index){
  const c=document.createElement('canvas');c.width=540;c.height=1080;const x=c.getContext('2d');
  const fill=(color,a,b,w,h,r=0)=>{x.fillStyle=color;Mockup.roundRect(x,a,b,w,h,r);x.fill();};
  const text=(value,a,b,size,color='#263c34',weight='400')=>{x.fillStyle=color;x.font=`${weight} ${size}px Arial`;x.fillText(value,a,b);};
  fill('#f3f4ec',0,0,540,1080);text('9:41',34,39,16,'#56645b');text('•••',455,39,18);text('fieldnotes',34,105,32,'#263c34','600');text('A FICTIONAL WORKSPACE',34,151,11,'#6c786e');
  const titles=['A little room','Ideas taking','Ready for a'];const second=['for your ideas.','shape.','fresh look.'];text(titles[index],34,222,44,'#263c34','600');text(second[index],34,275,44,'#263c34','600');
  const palettes=[['#d5dfc0','#758958','#b1c497'],['#e9c4a6','#bc7251','#f3ddbf'],['#d8cfe7','#85749c','#b5a3ca']];const p=palettes[index];fill(p[0],34,316,472,280,18);x.save();x.beginPath();x.rect(34,316,472,280);x.clip();x.fillStyle=p[1];x.beginPath();x.arc(200,510,150,0,Math.PI*2);x.fill();x.translate(360,410);x.rotate(.4);fill(p[2],-105,-105,210,210,15);x.restore();
  fill('#fff',34,624,472,177,18);text(['Your next direction','A work in progress','Make it together'][index],58,665,23,'#263c34','600');text('Studio collection / 03',58,704,15,'#748074');fill('#e4ead7',58,731,126,34,17);text(['COLLECTED','IN PROGRESS','FOR REVIEW'][index],71,753,10,'#516943','600');
  ['Choose a direction','Give it some context','Share a first look'].forEach((t,i)=>{fill('#e0e6d4',35,836+i*56,24,24,12);text(i<index+1?'✓':'○',40,854+i*56,16);text(t,74,855+i*56,18,'#526454');});
  fill('#263c34',34,1020,472,38,19);text('Fictional example · replace with your product',78,1045,14,'#f3f4ec');
  return {img:c,url:c.toDataURL('image/png'),name:['01-ideas.png','02-project.png','03-review.png'][index]};
}
function examples(){if(busy)return;release(screens);screens=[0,1,2].map(exampleScreen);isExample=true;tray();sync();}
async function addFiles(files){
  if(busy)return;const list=Array.from(files);if(!list.length)return;
  setBusy(true);tray();let loaded=[],errors=[];const room=6-(isExample?0:screens.length);
  for(const f of list){
    if(loaded.length>=room){errors.push('Six-screen limit reached.');break;}
    if(!['image/png','image/jpeg','image/webp'].includes(f.type)){errors.push(`${f.name}: use PNG, JPEG or WebP.`);continue;}
    if(f.size>15*1024*1024){errors.push(`${f.name}: larger than 15 MB.`);continue;}
    const url=URL.createObjectURL(f);
    try{const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('Could not read this image.'));i.src=url;});if(img.naturalWidth*img.naturalHeight>24000000)throw new Error('Exceeds 24 megapixels.');loaded.push({img,url,name:f.name});}
    catch(e){URL.revokeObjectURL(url);errors.push(`${f.name}: ${e.message}`);}
  }
  if(loaded.length){if(isExample){release(screens);screens=[];}screens.push(...loaded);isExample=false;}
  setBusy(false);tray();sync();$('#files').value='';message([loaded.length?`${loaded.length} screen${loaded.length===1?'':'s'} added locally.`:'No screens added.',...errors.slice(0,3)].join(' '));
}
async function exportPNG(){
  if(busy||!screens.length)return;setBusy(true);tray();const scale=Number($('#scale').value),exportOptions={...options};message('Preparing your PNG…');
  try{const canvas=document.createElement('canvas');const size=Mockup.render(canvas,screens.map(s=>s.img),exportOptions,scale);const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('The browser could not create the image. Try a smaller export.')),'image/png'));const url=URL.createObjectURL(blob),a=make('a');a.href=url;a.download=`mockup-${exportOptions.trim?'cutout':exportOptions.ratio.replace(':','x')}-${scale}x.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);message(`PNG prepared: ${size.width} × ${size.height} pixels. Check your browser downloads.`);canvas.width=1;canvas.height=1;}
  catch(e){message('Export failed. '+e.message);}finally{setBusy(false);tray();update();}
}
Mockup.ratios.forEach(r=>{const e=make('option','',`${r.id} · ${r.w} × ${r.h}`);e.value=r.id;$('#ratio').append(e);});
['single','row','stagger','fan'].forEach(id=>{const b=make('button','',id[0].toUpperCase()+id.slice(1));b.dataset.layout=id;b.addEventListener('click',()=>{options.layout=id;sync();});$('#layouts').append(b);});
Mockup.backgrounds.forEach(p=>{const b=make('button');b.dataset.background=p.id;b.setAttribute('aria-label',p.name);b.title=p.name;if(p.id==='transparent')b.className='checker';else b.style.background=p.id==='custom'?'conic-gradient(#c48968,#7b987a,#a89ac0,#c48968)':`linear-gradient(135deg,${p.colors[0]},${p.colors[2]})`;b.addEventListener('click',()=>{options.background=p.id;sync();});$('#backgrounds').append(b);});
for(const key of Object.keys(options)){const el=$('#'+key);if(!el)continue;el.addEventListener('input',()=>{options[key]=el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value;sync();});}
$('#scale').addEventListener('change',update);$('#reset').addEventListener('click',()=>{options={...Mockup.defaults};$('#scale').value='2';sync();message('Settings reset. Your screens are kept.');});
$$('[data-upload]').forEach(b=>b.addEventListener('click',()=>$('#files').click()));$('#files').addEventListener('change',e=>addFiles(e.target.files));
$('#clear').addEventListener('click',()=>{if(busy)return;release(screens);screens=[];isExample=false;tray();update();message('Screens cleared from this session.');});
$('#load-examples').addEventListener('click',examples);$('#examples-empty').addEventListener('click',examples);$('#export').addEventListener('click',exportPNG);$('#export-main').addEventListener('click',exportPNG);
const drop=$('#drop-zone');drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('dragging');});drop.addEventListener('dragleave',e=>{if(!drop.contains(e.relatedTarget))drop.classList.remove('dragging');});drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('dragging');addFiles(e.dataTransfer.files);});
function guide(){if(!$('#guide').open)$('#guide').showModal();}$('#guide-open').addEventListener('click',guide);$('#welcome-guide').addEventListener('click',guide);$('#guide-close').addEventListener('click',()=>$('#guide').close());$('#guide-examples').addEventListener('click',()=>{$('#guide').close();examples();});$('#guide-upload').addEventListener('click',()=>{$('#guide').close();$('#files').click();});
window.addEventListener('beforeunload',()=>release(screens));examples();
