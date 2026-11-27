const assert=require('node:assert/strict');
const test=require('node:test');
const M=require('../src/renderer.js');
for(const ratio of M.ratios)for(const layout of ['single','row','stagger','fan'])for(const aspects of [[.5],[.46,.5,.7],[1.8,.45,1.2,.6,2.1,.4]]){
 test(`${ratio.id} ${layout} fits ${aspects.length} mixed screenshots`,()=>{
  const o={...M.defaults,ratio:ratio.id,layout,gap:200,bezel:40,padding:30};
  const result=M.layout(aspects,o),b=M.bounds(result.items,result.frame),pad=Math.min(result.W,result.H)*.3;
  assert.ok(b.x>=pad-.001&&b.y>=pad-.001);
  assert.ok(b.x+b.w<=result.W-pad+.001&&b.y+b.h<=result.H-pad+.001);
  assert.equal(result.items.length,layout==='single'?1:aspects.length);
  result.items.forEach(p=>assert.ok(Math.abs(p.w/p.h-aspects[p.index])<1e-9));
 });
}
test('transparent crop contains every rotated frame',()=>{
 const o={...M.defaults,trim:true,layout:'fan',bezel:40};
 const r=M.layout([.4,1.8,.5],o),b=M.bounds(r.items,r.frame);
 assert.ok(r.view.x<=b.x&&r.view.y<=b.y);
 assert.ok(r.view.x+r.view.w>=b.x+b.w&&r.view.y+r.view.h>=b.y+b.h);
 assert.ok(r.view.w<r.W||r.view.h<r.H);
});
test('empty selection preserves canvas size',()=>{const r=M.layout([],{...M.defaults,trim:true});assert.equal(r.view.w,1920);assert.equal(r.view.h,1080);assert.deepEqual(r.items,[]);});
