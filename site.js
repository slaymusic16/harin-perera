const $=s=>document.querySelector(s), motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
for(let i=0;i<11;i++){
 const t=.06+i*.084, x=16*(1-t)**2-280*t*(1-t)-148*t*t,y=157*(1-t)**2+280*t*(1-t)-9*t*t
 for(const a of [-31,28]){
 const leaf=document.createElementNS('http://www.w3.org/2000/svg','path')
 leaf.setAttribute('d','M0 0Q-19 -10 -32 0Q-15 9 0 0')
 leaf.setAttribute('transform','translate('+x+' '+y+') rotate('+(8+t*80+a)+') scale('+(.68+.35*Math.sin(t*3))+')')
 leaf.setAttribute('fill','url(#gold)')
 $('#branch').append(leaf)
 }
}
const viewer=$('dialog'), photo=$('dialog img')
function route(){
 const page=['#gallery','#about'].includes(location.hash)?location.hash:'#home'
 if(viewer.open)viewer.close()
 $('#inside').hidden=page==='#home'
 document.querySelectorAll('main').forEach(el=>el.hidden=el!==$(page))
 document.querySelectorAll('nav a').forEach(a=>a.hash===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(page==='#about'&&!$('iframe').src)$('iframe').src=$('iframe').dataset.url
 window.scrollTo(0,0)
}
window.onhashchange=route
route()
const titles=['Night shift','On the throne','Off duty','The white suit','A day by the sea','Official portrait','The clan','Streets of the kingdom','The pink jacket','Beach selfie','A royal laugh','On the shore','The skyline','Server room','Album cover','In uniform','At Rockstar Games','The council']
const order=[1,8,0,6,10,3,13,2,17,4,9,11,12,14,15,7,16,5]
let current,start
function show(i,direction=0){
 current=(i+order.length)%order.length
 const id=order[current]
 photo.src='photos/'+id+'.webp'
 photo.alt=titles[id]
 $('output').textContent=(current+1)+' / '+order.length
 if(!viewer.open)viewer.showModal()
 if(motion())photo.animate([{transform:'translateX('+direction*80+'px) scale(.96)',opacity:.5},{transform:'none',opacity:1}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'})
}
order.forEach((id,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img loading="lazy" src="photos/'+id+'.webp" alt="'+titles[id]+'">'
 b.onclick=()=>show(i)
 $('#grid').append(b)
})
$('.close').onclick=()=>viewer.close()
$('.next').onclick=()=>show(current+1,1)
$('.prev').onclick=()=>show(current-1,-1)
viewer.onkeydown=e=>{
 if(e.key==='ArrowRight')$('.next').click()
 if(e.key==='ArrowLeft')$('.prev').click()
}
viewer.onpointerdown=e=>{
 if(e.target.closest('button')||!e.isPrimary){start=null;return}
 start=e
 viewer.setPointerCapture(e.pointerId)
}
viewer.onpointermove=e=>{
 if(!start||!motion())return
 photo.style.transform='translate('+(e.clientX-start.clientX)*.85+'px,'+(e.clientY-start.clientY)*.6+'px)'
}
viewer.onpointerup=e=>{
 if(!start)return
 const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY
 start=null
 const before=photo.style.transform
 photo.style.transform=''
 if(Math.abs(dy)>Math.abs(dx)&&dy>70)viewer.close()
 else if(Math.abs(dx)>45)show(current-Math.sign(dx),-Math.sign(dx))
 else if(before&&motion())photo.animate([{transform:before},{transform:'none'}],{duration:220})
}
viewer.onpointercancel=viewer.onclose=()=>{start=null;photo.style.transform=''}

