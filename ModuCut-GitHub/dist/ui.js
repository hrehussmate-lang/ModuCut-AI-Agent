const el=id=>document.getElementById(id),num=id=>Number(el(id).value)
const sample=[[210,310],[205,155],[390,340],[320,220],[110,156],[310,310]].map(([w,h],i)=>({w,h,id:'A0'+(i+1),ok:true,material:el('mat').options[+(i===5)].value}))
let db=JSON.parse(localStorage.getItem('moducut1')||'null')||structuredClone(sample),link
function update(msg=''){
 localStorage.setItem('moducut1',JSON.stringify(db))
 el('total').textContent='Inventory · '+db.filter(s=>s.ok).length+' available'
 el('stock').innerHTML=db.map((s,i)=>'<label><input type=checkbox data-i="'+i+'" '+(s.ok?'checked':'')+'> '+s.id+' · '+s.w+' × '+s.h+' · '+s.material.split(' ')[0]+'</label>').join('')
 const out=el('result')
 if(!el('job').checkValidity()){out.textContent='Complete the request using valid whole numbers.';return}
 const w=num('w'),h=num('h'),q=num('q'),g=num('g'),mat=el('mat').value
 const p=plan(db,w,h,q,g,el('rot').checked,el('goal').selectedIndex,mat)
 let rows=['sheet,material,sheet_width_mm,sheet_height_mm,x_mm,y_mm,width_mm,height_mm,gap_mm']
 const maps=p.items.map(s=>{
 let r=''
 for(let i=0;i<s.count;i++){
 let x=i%s.cols*(s.a+g),y=Math.floor(i/s.cols)*(s.b+g)
 rows.push([s.id,mat,s.w,s.h,x,y,s.a,s.b,g].join(','))
 r+='<rect x="'+x+'" y="'+y+'" width="'+s.a+'" height="'+s.b+'" fill="#216955" stroke="#f4ffe4" stroke-width="1"/><text x="'+(x+s.a/2)+'" y="'+(y+s.b/2)+'" fill="white" text-anchor="middle" dominant-baseline="central" font-size="'+Math.min(s.a,s.b)*.19+'">'+(i+1)+'</text>'
 }
 return '<figure><b>'+s.id+' &nbsp; / &nbsp; '+s.w+' × '+s.h+'</b><svg class=map viewBox="0 0 '+s.w+' '+s.h+'"><rect width="100%" height="100%" fill="#ecc989"/>'+r+'</svg><small>'+s.count+' panels · '+s.a+' × '+s.b+' mm</small><button data-miss="'+s.id+'">Missing? Replan</button></figure>'
 }).join('')
 if(link)URL.revokeObjectURL(link)
 link=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}))
 out.innerHTML='<h2>'+(p.n===q?'Cut plan ready':'Short by '+(q-p.n)+' panels')+'</h2><div class=stats><span><b>'+p.n+' / '+q+'</b>Panels</span><span><b>'+p.items.length+'</b>Sheets</span><span><b>'+(p.area?(100*p.n*w*h/p.area).toFixed(1)+'%':'—')+'</b>Area used</span></div><div id=trace><b>'+msg+' Agent activity</b>'+db.filter(s=>s.ok&&s.material===mat).length+' compatible sheets → '+p.checked+' search steps → '+(p.items.map(s=>s.id).join(' + ')||'no fit')+'<br>'+el('goal').value+' · '+g+' mm gap · '+mat+'</div><div class=sheets>'+maps+'</div>'+(p.n<q?'<p id=note>Add stock under Inventory or change the request. Partial plans cannot be checked out.</p>':'<footer><button id=take>Check out sheets</button><a download="ModuCut.csv" href="'+link+'">Export CSV ↓</a><button onclick="print()">Print plan</button></footer>')
 if(el('take'))el('take').onclick=()=>{db.forEach(s=>{if(p.items.some(t=>t.id===s.id))s.ok=false});update('Checked out '+p.items.map(t=>t.id).join(', ')+'. Next request:')}
}
el('result').onclick=e=>{let id=e.target.dataset.miss;if(id){db.find(s=>s.id===id).ok=false;update(id+' unavailable. Replanned.')}}
el('stock').onchange=e=>{db[e.target.dataset.i].ok=e.target.checked;update()}
el('job').oninput=()=>{el('result').textContent='Request changed. Run the agent to calculate a new plan.'}
el('job').onsubmit=e=>{e.preventDefault();update()}
el('add').onsubmit=e=>{e.preventDefault();db.push({id:'B'+db.length,w:num('x'),h:num('y'),material:el('mat').value,ok:true});e.target.reset();update('Stock added.')}
el('reset').onclick=()=>{if(confirm('Replace local inventory with sample sheets?')){db=structuredClone(sampleCopy);el('job').reset();update()}}
const sampleCopy=structuredClone(sample)
update()
