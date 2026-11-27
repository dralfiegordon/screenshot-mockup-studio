'use strict';
/* Pure layout maths plus a Canvas 2D renderer. No network or dependencies. */
const Mockup = (() => {
  const ratios = [
    {id:'16:9',w:1920,h:1080},{id:'1:1',w:1440,h:1440},
    {id:'4:5',w:1280,h:1600},{id:'9:16',w:1080,h:1920},{id:'3:2',w:1800,h:1200}
  ];
  const backgrounds = [
    {id:'linen',name:'Linen',colors:['#e6ddcd','#f4f1e8','#c9c7ae']},
    {id:'dusk',name:'Dusk',colors:['#252e3a','#54667b','#8a7595']},
    {id:'terracotta',name:'Terracotta',colors:['#783f32','#c7835e','#efcbb0']},
    {id:'forest',name:'Forest',colors:['#112e2a','#365c4b','#9aaa78']},
    {id:'graphite',name:'Graphite',colors:['#171b20','#3c4248','#5d6265']},
    {id:'lavender',name:'Lavender',colors:['#d3cde2','#efebf4','#b6abc7']},
    {id:'transparent',name:'Transparent',colors:[]},
    {id:'custom',name:'Your colours',colors:[]}
  ];
  const defaults = {ratio:'16:9',layout:'fan',background:'linen',color1:'#d8e7d4',color2:'#24534a',padding:12,gap:48,radius:42,shadow:50,bezel:12,frame:true,island:false,trim:false,glow:0,glowColor:'#eabf8d',glowX:42,glowY:28,glowSize:70};
  function roundRect(ctx,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
  function bounds(items,frame){
    if(!items.length)return {x:0,y:0,w:1,h:1};
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for(const p of items){const a=p.angle*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));const w=(p.w+2*frame)*c+(p.h+2*frame)*s,h=(p.h+2*frame)*c+(p.w+2*frame)*s;left=Math.min(left,p.cx-w/2);right=Math.max(right,p.cx+w/2);top=Math.min(top,p.cy-h/2);bottom=Math.max(bottom,p.cy+h/2);}
    return {x:left,y:top,w:right-left,h:bottom-top};
  }
  function layout(aspects,o){
    const size=ratios.find(r=>r.id===o.ratio)||ratios[0],W=size.w,H=size.h;
    const aa=(o.layout==='single'?aspects.slice(0,1):aspects).map(a=>Number.isFinite(a)&&a>0?a:.5);
    if(!aa.length)return {items:[],frame:0,W,H,view:{x:0,y:0,w:W,h:H}};
    const baseH=800,frame=o.frame?o.bezel:0,gap=o.gap;
    let cursor=0;const mid=(aa.length-1)/2;
    const items=aa.map((a,i)=>{const w=a*baseH;let cx;
      if(o.layout==='fan'){cx=i*(baseH*.31+gap*.3);}else{cx=cursor+w/2;cursor+=w+2*frame+gap;}
      return {index:i,cx,cy:o.layout==='stagger'?(i%2===0?-48:48):o.layout==='fan'?Math.abs(i-mid)*25:0,w,h:baseH,angle:o.layout==='fan'?(i-mid)*7:0};
    });
    const b=bounds(items,frame),pad=Math.min(W,H)*o.padding/100;
    const fit=Math.min((W-2*pad)/b.w,(H-2*pad)/b.h);
    for(const p of items){p.cx=W/2+(p.cx-b.x-b.w/2)*fit;p.cy=H/2+(p.cy-b.y-b.h/2)*fit;p.w*=fit;p.h*=fit;}
    const actualFrame=frame*fit,box=bounds(items,actualFrame);
    // Include a tiny transparent margin so antialiasing isn't shaved off at the edges.
    const view=o.trim?{x:Math.floor(box.x)-2,y:Math.floor(box.y)-2,w:Math.ceil(box.x+box.w)-Math.floor(box.x)+4,h:Math.ceil(box.y+box.h)-Math.floor(box.y)+4}:{x:0,y:0,w:W,h:H};
    return {items,frame:actualFrame,W,H,view};
  }
  function background(ctx,o,W,H){
    if(o.background==='transparent'||o.trim)return;
    const p=backgrounds.find(x=>x.id===o.background)||backgrounds[0];
    const colors=o.background==='custom'?[o.color1,o.color2,o.color1]:p.colors;
    const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(W*.8,H*.15,0,W*.8,H*.15,Math.max(W,H)*.85);glow.addColorStop(0,colors[2]);glow.addColorStop(1,'transparent');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  }
  function device(ctx,img,p,o,frame){
    const w=p.w+frame*2,h=p.h+frame*2,r=Math.min(w,h)*.25*o.radius/100;
    ctx.save();ctx.translate(p.cx,p.cy);ctx.rotate(p.angle*Math.PI/180);
    if(!o.trim&&o.shadow){ctx.save();ctx.shadowColor=`rgba(0,0,0,${o.shadow/180})`;ctx.shadowBlur=p.h*.07*o.shadow/100;ctx.shadowOffsetY=p.h*.03*o.shadow/100;ctx.fillStyle='#151917';roundRect(ctx,-w/2,-h/2,w,h,r);ctx.fill();ctx.restore();}
    if(frame){const g=ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'#68706d');g.addColorStop(.35,'#151a19');g.addColorStop(1,'#323937');ctx.fillStyle=g;roundRect(ctx,-w/2,-h/2,w,h,r);ctx.fill();}
    ctx.save();roundRect(ctx,-p.w/2,-p.h/2,p.w,p.h,Math.max(0,r-frame));ctx.clip();ctx.drawImage(img,-p.w/2,-p.h/2,p.w,p.h);
    if(o.glow){const g=ctx.createRadialGradient((o.glowX/100-.5)*p.w,(o.glowY/100-.5)*p.h,0,(o.glowX/100-.5)*p.w,(o.glowY/100-.5)*p.h,Math.max(1,o.glowSize/100*p.w));g.addColorStop(0,o.glowColor);g.addColorStop(1,'transparent');ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=o.glow/100*.8;ctx.fillStyle=g;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();}
    if(o.island){const iw=p.w*.29,ih=iw*.25;ctx.fillStyle='#111513';roundRect(ctx,-iw/2,-p.h/2+ih*.5,iw,ih,ih/2);ctx.fill();}
    ctx.restore();if(frame){ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=Math.max(1,frame*.12);roundRect(ctx,-w/2,-h/2,w,h,r);ctx.stroke();}ctx.restore();
  }
  function render(canvas,images,o,multiplier=1){
    const model=layout(images.map(i=>(i.naturalWidth||i.width)/(i.naturalHeight||i.height)),o);
    canvas.width=Math.max(1,Math.round(model.view.w*multiplier));canvas.height=Math.max(1,Math.round(model.view.h*multiplier));
    const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas rendering is unavailable in this browser.');
    ctx.scale(multiplier,multiplier);ctx.translate(-model.view.x,-model.view.y);background(ctx,o,model.W,model.H);
    model.items.forEach(p=>device(ctx,images[p.index],p,o,model.frame));return {width:canvas.width,height:canvas.height};
  }
  return {ratios,backgrounds,defaults,roundRect,bounds,layout,render};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Mockup;
