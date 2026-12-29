const $=s=>document.querySelector(s)
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',e.target.getAttribute('aria-expanded')!=='true')
$('nav').onclick=()=>$('#menu').setAttribute('aria-expanded','false')
const items=[
['spring','Introduction to Java Spring Framework 101','Simplilearn SkillUp · July 2026',1],
['training','Full Stack Development & Data Engineering','Hysteresis · 2026',2],
['java','Java Foundations','Oracle',3,2,0],
['beginners','Java Programming for Beginners','Simplilearn SkillUp · July 2026',1],
['ai','AI in Action Job Simulation','Forage · June 2026',4],
['python','Python Full Course • Beginner to Advanced','GeeksforGeeks · 6 weeks',1,540/378,412],
['slashmark','Artificial Intelligence Internship','Slash Mark IT Solutions · July 2025',2,540/384,409],
['codealpha','Machine Learning Internship','CodeAlpha · August 2025',2,540/380,410],
['fullstack','Full Stack Development Training','MITS & Hysteresis · 95% assessment score',1,540/737,232]]
let visible,index
function frame([id,title,issuer,type,r=1.414,y=0]){
return '<div class="frame" style="--ratio:'+r+';--width:'+149*r+'px;--offset:'+(-y/12)+'%;--max:'+(y?540:id==='java'?552:1300)+'px"><img alt="'+title+' credential" src="'+id+(r===1.414?'.jpg':'.webp')+'"></div>'
}
function filter(n){
visible=items.filter(i=>!n||i[3]===n)
$('.filters').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
$('#gallery').replaceChildren()
visible.forEach((it,i)=>{
let b=document.createElement('button')
b.className='cert'
b.innerHTML='<div class="thumb">'+frame(it)+'</div><small>'+it[2]+'</small><strong>'+it[1]+'</strong><span>View '+(it[3]===3?'badge':'certificate')+'</span>'
b.onclick=()=>{show(i);$('dialog').showModal()}
$('#gallery').append(b)
})
}
;['All (9)','Courses & training','Internships','Badges','Job simulations'].forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>filter(i);$('.filters').append(b)})
filter(0)
function show(n){
index=(n+visible.length)%visible.length
let it=visible[index]
$('#title').textContent=it[1]
$('#preview').innerHTML=frame(it)
$('#pdf').hidden=!!it[4]
$('#pdf').href=''+it[0]+'.pdf'
$('#prev').hidden=$('#next').hidden=visible.length===1
}
$('#close').onclick=()=>$('dialog').close()
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
$('dialog').onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
