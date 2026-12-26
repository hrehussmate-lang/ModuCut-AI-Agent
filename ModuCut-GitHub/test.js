const assert=require('node:assert/strict'),plan=require('./dist/agent')
const stock=[[210,310],[205,155],[390,340],[320,220],[110,156]].map(([w,h],id)=>({w,h,id,ok:true,material:'ply'}))
const run=(q=6,fast=false,rot=true,g=3,s=stock)=>plan(s,100,150,q,g,rot,fast,'ply')
assert.equal(run().area,96875)
assert.equal(run(6,true).items.length,1)
stock[0].ok=false
assert.deepEqual(run().items.map(s=>s.id),[1,3])
assert.equal(run(99).n,13)
const one=[{w:150,h:100,ok:true,material:'ply'}]
assert.equal(run(1,false,false,3,one).n,0)
assert.equal(run(1,false,true,3,one).n,1)
assert.equal(run(1,false,true,3,[]).n,0)
assert.equal(run(1,false,true,3,[{...one[0],material:'other'}]).n,0)
for(let i=1;i<=100;i++){
 const p=run(i)
 assert.equal(new Set(p.items.map(s=>s.id)).size,p.items.length)
 for(const s of p.items){
 assert.ok(Math.ceil(s.count/s.cols)*(s.b+3)-3<=s.h)
 assert.ok(s.cols*(s.a+3)-3<=s.w)
 }
}
console.log('All tests passed')
