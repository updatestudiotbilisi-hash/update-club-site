const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
const nodes=[document.querySelector('.brand')]
while(walker.nextNode())if(walker.currentNode.data.trim())nodes.push(walker.currentNode)
const original=nodes.map(t=>t.data)
const languages=document.createElement('aside')
document.querySelector('nav').append(languages)
let n=0,x,lang,L,data
const card=document.querySelector('article')
for(const [id,label] of Object.entries({ru:'RU',en:'EN',ka:'KA'})){
 const b=document.createElement('button')
 b.textContent=label;b.lang=id;b.title={ru:'Русский',ka:'ქართული',en:'English'}[id]
 b.onclick=()=>translate(id);languages.append(b)
}
function translate(id){
 lang=document.documentElement.lang=id
 try{localStorage.setItem('language',id)}catch{}
 for(const b of languages.children)b.setAttribute('aria-pressed',b.lang===id)
 L=labels[id].split('|')
 const texts=id==='ru'?original.slice(0,37):words[id].split('|')
 texts.forEach((t,i)=>{if(i>0)nodes[i].data=t})
 nodes[41].data=L[0];copy.textContent=L[1];nodes[43].data=L[2]
 document.title=L[12]
 document.querySelectorAll('.controls button,.close,textarea').forEach((el,i)=>el.setAttribute('aria-label',L[i+5]))
 list.setAttribute('aria-label',texts[9])
 document.querySelector('.tree img').alt=L[9]
 data=id==='ru'?letters:(id==='en'?en:ka).split('\n').map(r=>r.split('|'))
 list.replaceChildren()
 data.forEach(([name],i)=>list.add(new Option((i+1)+'. '+name,i)))
 show(n)
}
function show(i){
 n=(i+30)%30
 list.selectedIndex=n
 number.textContent='✦   '+L[10]+' '+(n+1)+' '+L[11]+' 30   ✦'
 person.textContent=data[n][0]
 const a=data[n][1]
 age.textContent=a&&Number(a)?a+(lang==='ka'?' წლის':' years old'):a
 wish.textContent=data[n][2].replaceAll('<br>','\n')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)card.animate([{opacity:.35,transform:'perspective(900px) rotateY(-12deg) translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
}
list.onchange=()=>show(list.selectedIndex)
otari.onclick=()=>show(5)
card.ontouchstart=e=>x=e.touches[0].clientX
card.ontouchend=e=>{let delta=x-e.changedTouches[0].clientX;if(Math.abs(delta)>65)show(n+Math.sign(delta))}
function links(){
 const t=encodeURIComponent(msg.value)
 tg.href='https://t.me/share/url?url='+encodeURIComponent(location.origin+location.pathname+'#letters')+'&text='+t
 wa.href='https://wa.me/?text='+t
 copy.textContent=L[1]
}
function respond(pool){
 const who='№ '+(n+1)+' ('+person.textContent+')'
 msg.value=pool?{ru:'Здравствуйте, команда UPDATE! Хочу принять участие в рождественском сборе для «Катарсиса». Подскажите, как это сделать?',en:'Hello, UPDATE team! How can I contribute to the Christmas collection for Catharsis?',ka:'გამარჯობა, UPDATE-ის გუნდო! როგორ შემიძლია „კათარზისისთვის“ საშობაო თანხის შეგროვებაში მონაწილეობა?'}[lang]:{ru:'Здравствуйте, команда UPDATE! Хочу исполнить желание из письма '+who+' в акции «Тайный Санта» для «Катарсиса». Оно ещё свободно? Как передать подарок?',en:'Hello, UPDATE team! I’d love to be Secret Santa for Catharsis letter '+who+'. Is this wish still available? How can I deliver the gift?',ka:'გამარჯობა, UPDATE-ის გუნდო! მსურს „კათარზისის“ საიდუმლო სანტას აქციაში მონაწილეობა. წერილი '+who+' ჯერ კიდევ თავისუფალია? როგორ გადმოგცეთ საჩუქარი?'}[lang]
 links();modal.showModal()
}
msg.oninput=links
copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);copy.textContent=L[3]}catch{msg.select();copy.textContent=L[4]}}
let initial='ru'
try{initial=localStorage.getItem('language')||initial}catch{}
translate(['ru','ka','en'].includes(initial)?initial:'ru')
const sky=document.createElement('div')
sky.className='snow';document.querySelector('header').append(sky)
for(let i=0;i<55;i++){
 const dot=document.createElement('span')
 dot.style.cssText='left:'+Math.random()*100+'%;animation-duration:'+(8+Math.random()*14)+'s;animation-delay:-'+Math.random()*24+'s;width:'+(2+Math.random()*4)+'px'
 sky.append(dot)
}
const fir=document.querySelector('.tree img'),frame=document.createElement('figure')
fir.before(frame);frame.append(fir)
for(const side of ['left','right']){
 const strand=document.createElement('div')
 strand.className='strand '+side
 strand.setAttribute('aria-hidden','true')
 document.body.append(strand)
 const colors=['#ffb326','#f24339','#41beba','#ffbb39','#e23e34','#78ae54']
 function sizeStrand(){
  const count=Math.ceil(document.body.offsetHeight/460)
  while(strand.childElementCount>count)strand.lastElementChild.remove()
  while(strand.childElementCount<count){
   const part=document.createElement('div')
   part.innerHTML='<svg viewBox="0 0 64 460" preserveAspectRatio="none"><path d="M32 0 Q66 115 32 230 T32 460" /></svg>'
   for(let i=0;i<10;i++){
    const lamp=document.createElement('b')
    const t=(i%5+.5)/5
    lamp.style.cssText='top:'+(i*10+5)+'%;left:'+(50+(i<5?1:-1)*106.25*t*(1-t))+'%;color:'+colors[(i+strand.childElementCount*10)%6]+';--delay:-'+(Math.random()*4)+'s;--tilt:'+(i%2?32:-32)+'deg'
    part.append(lamp)
   }
   strand.append(part)
  }
 }
 new ResizeObserver(sizeStrand).observe(document.body)
 sizeStrand()
}
