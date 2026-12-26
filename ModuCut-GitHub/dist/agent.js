// A state is the number of panels covered. Keep the cheapest path to each state.
function plan(stock,w,h,q,g,rotate,fast,material){
 let states=new Map([[0,{area:0,items:[]}]]),checked=0
 const cost=p=>fast?[p.items.length,p.area]:[p.area,p.items.length]
 function better(a,b){
  if(!b)return true
  const [x,y]=cost(a),[u,v]=cost(b)
  return x<u||x===u&&y<v
 }
 for(const s of stock.filter(s=>s.ok&&s.material===material)){
  const next=new Map(states)
  for(const [a,b] of rotate?[[w,h],[h,w]]:[[w,h]]){
   const cols=Math.floor((s.w+g)/(a+g)),cap=cols*Math.floor((s.h+g)/(b+g))
   for(const [n,p] of states){
    checked++
    if(!cap||n===q)continue
    const count=Math.min(cap,q-n),candidate={area:p.area+s.w*s.h,items:[...p.items,{...s,a,b,cols,count}]}
    if(better(candidate,next.get(n+count)))next.set(n+count,candidate)
   }
  }
  states=next
 }
 const n=Math.max(...states.keys())
 return {...states.get(n),n,checked}
}
if(typeof module!=='undefined')module.exports=plan
