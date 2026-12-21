const head=document.querySelector('header'),mail=document.querySelector('.mail'),motion=document.querySelector('#motion'),sky=document.querySelector('canvas'),ctx=sky.getContext('2d')
let current=0, dark=[0,1,2,5,7,8,9,10,11], particles=[];let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const gate=document.querySelector('#invite'),site=document.querySelector('#site'),opener=document.querySelector('#open'),paper=document.querySelector('#paper'),read=document.querySelector('#read')
const translations={"Место встречи": "Venue", "Программа": "Schedule", "Мастер-классы": "Workshops", "Вечер": "Evening", "Перед поездкой ↘": "Before you go ↘", "16 января 2027　 ✦　 Kiketi Farm": "16 January 2027　 ✦　 Kiketi Farm", "О месте встречи　↓": "Discover the venue　↓", "Вам письмо!": "You’ve got mail!", "Приглашаем вас на": "You’re invited to", "Читать дальше　→": "Read more　→", "16 января 2027 · Kiketi Farm": "16 January 2027 · Kiketi Farm", "Открыть приглашение": "Open invitation", "Суббота, 16 января": "Saturday, 16 January", "Давайте начнём Новый год с тёплой встречи": "Let’s start the New Year together", "на Kiketi Farm!": "at Kiketi Farm!", "Приглашаем вас провести вместе зимний день среди природы, уютных пространств и праздничных огней. Нас ждут вкусная еда, творческие мастер-классы, прогулки, горячие напитки у костра и вечер, наполненный музыкой, танцами и хорошей компанией.": "Join us for a winter day in the countryside. We’ll share a meal, try our hand at a craft and take a walk under the festive lights. Warm up by the fire with a hot drink, then spend the evening with music, dancing and good company.", "Kiketi Farm — загородное пространство в Кикети, примерно в 25 км от Тбилиси. Здесь можно отдохнуть от городской суеты, полюбоваться зимними пейзажами, прогуляться по территории и познакомиться с животными фермы.  От офиса ехать около часа.": "Kiketi Farm is about 25 km from Tbilisi, an hour’s drive from the office. Take a break from the city, explore the grounds, enjoy the winter scenery and meet the farm animals.", "Посмотреть программу　↓": "View the schedule　↓", "Программа дня": "Schedule", "Сбор в офисе Gurtam.": "Meet at the Gurtam office.", "Выезд организованным трансфером.": "The shuttle leaves the office.", "Прибытие на Kiketi Farm, знакомство с площадкой и обед в доме у озера.": "Arrive at Kiketi Farm, explore the grounds and have lunch at the Lake House.", "Творческие мастер-классы.": "Creative workshops.", "Свободное время для прогулок, общения, фотографий и переодевания.": "Free time to walk, chat, take photos or change for the evening.", "Переход в теплицу, Glitter Bar, горячий бар, отдых у огня, лёгкие закуски и первая часть вечерней программы.": "Head to the Greenhouse for the Glitter Bar, hot drinks, fireside seating, light snacks and the start of the evening programme.", "Праздничный ужин.": "Festive dinner.", "После ужина": "After dinner", "Развлекательная программа с ведущим, DJ-сет и дискотека.": "Entertainment with our host, followed by a DJ set and dancing.", "22:00 и 00:00": "22:00 and 00:00", "Два обратных трансфера в Тбилиси.": "Two return shuttles to Tbilisi.", "Первую часть дня проведём в уютном загородном доме с видом на озеро. Здесь нас ждут сытный обед, приятная музыка, знакомство с площадкой и время, чтобы спокойно пообщаться и настроиться на праздник.": "Our day begins in a cosy country house overlooking the lake. Enjoy a hearty lunch and music as we settle in, catch up and get to know the farm.", "После обеда отправимся в мастерскую. Под руководством мастеров каждый сможет попробовать что-то новое, отвлечься от привычных задач и создать своими руками вещь, которая останется на память об этом дне.": "After lunch, we’ll head to the workshop. Our instructors will guide you through a new craft so you can take home something you made yourself.", "Авторский блокнот": "Handbound notebook", "Познакомимся с техникой ручного книжного переплёта и создадим собственный блокнот, оформив обложку с помощью декоративных материалов, сухоцветов и штампов.": "Learn the basics of bookbinding and make your own notebook. Decorate the cover with dried flowers, stamps and other embellishments.", "Открытка с сухоцветами": "Pressed flower card", "Соберём декоративную открытку из натуральных засушенных цветов и растений. Её можно дополнить личным пожеланием, подарить близкому человеку или использовать как праздничное украшение.": "Arrange dried flowers and leaves on a card. Add a personal message for someone special or keep it as a holiday decoration.", "Кожаный кошелёк": "Leather wallet", "Освоим основные приёмы работы с натуральной кожей и самостоятельно изготовим компактный кошелёк — практичный аксессуар ручной работы. Продолжительность мастер-класса — до одного часа.": "Learn how to work with genuine leather and make a compact wallet to take home. This workshop takes up to an hour.", "Мастер-классы будут проходить одновременно в трёх группах, поэтому каждый участник сможет посетить один из них. При регистрации можно отметить одну или несколько интересующих тематик либо выбрать вариант «Любой мастер-класс». Организаторы сформируют группы с учётом предпочтений и количества мест.": "The three workshops run at the same time, so each guest can attend one. When registering, select one or more activities you like or choose “Any workshop”. The organisers will assign groups based on your preferences and available places.", "Свободное время": "Free time", "После мастер-классов можно прогуляться по территории, полюбоваться природой, посмотреть на животных фермы, сделать фотографии или просто пообщаться. Если вы хотите сменить образ к вечерней части, в это время можно воспользоваться комнатой для переодевания.": "Explore the grounds, meet the animals, take photos or spend time with friends. A changing room will be available if you’d like to dress up for the evening.", "С 18:00": "From 18:00", "С 18:00 перемещаемся в теплицу — основное пространство нашей вечерней программы. Здесь будут работать несколько зон, на столах появятся лёгкие закуски, зазвучит музыка, а ведущий поможет создать праздничное настроение.": "At 18:00 we’ll move to the Greenhouse, our main venue for the evening. Explore the different areas, enjoy light snacks and listen to music as our host gets the evening started.", "В теплице": "Inside the Greenhouse", "В барной зоне можно будет немного похулиганить с образами: украсить себя блёстками, создать забавные или нарядные аксессуары и добавить праздничных деталей к своему наряду. Отличный повод сделать яркие фотографии и подготовиться к вечеру.": "Play with glitter, make a fun accessory and add a little sparkle to your outfit. It’s a great spot for photos before dinner.", "На террасе": "On the terrace", "На открытой террасе вас ждёт горячий бар с ароматным глинтвейном, травяным чаем и другими согревающими напитками. Будут и алкогольные, и безалкогольные напитки — каждый сможет выбрать то, что ему по вкусу.": "Enjoy mulled wine, herbal tea and other warming drinks on the open terrace. Both alcoholic and non-alcoholic options will be available.", "У костра": "By the fire", "Рядом с террасой будет работать зона отдыха у живого огня. Можно укутаться в плед, согреться, взять горячий напиток и провести время за неспешным разговором на свежем воздухе. Горячий бар и зона у костра будут открыты и после ужина, до конца вечерней программы.": "Grab a blanket and a hot drink and settle in for a chat by the fire next to the terrace. The Winter Bar and fireside seating will stay open until the end of the evening.", "С 19:00": "From 19:00", "Праздничный ужин и вечеринка": "Dinner and dancing", "В 19:00 соберёмся все вместе в главном зале теплицы за праздничным ужином. После него продолжим вечер с ведущим: нас ждут развлекательная программа, DJ-сет, танцы и дискотека.": "At 19:00 we’ll gather for dinner in the main hall of the Greenhouse. Afterwards, our host will lead the entertainment, followed by a DJ set and dancing.", "Танцевать, участвовать в активностях, общаться с коллегами или возвращаться к огню за чашкой горячего напитка — выбирайте свой ритм. Музыкальное сопровождение будет во всех локациях, а ведущий и фотограф будут с нами на протяжении мероприятия. Можно будет сделать индивидуальные и совместные фотографии на память о празднике.": "Dance, join an activity, catch up with colleagues or head back to the fire for another hot drink. There’ll be music throughout the venue. Our host and photographer will be with us all day, so you can get solo and group photos.", "Перед поездкой": "Before you go", "Одежда и обувь": "Clothing and footwear", "Часть программы проходит на свежем воздухе. В Кикети может быть прохладно, возможен снег, поэтому рекомендуем тёплую, удобную одежду, обувь для прогулок и несколько слоёв, чтобы комфортно чувствовать себя как на улице, так и в помещениях.": "Some activities take place outdoors. Kiketi can be chilly and it may snow. Wear comfortable walking shoes and warm layers you can adjust when moving indoors and out.", "Праздничный образ": "Evening outfit", "Если хочется нарядиться к ужину и дискотеке, берите с собой сменную одежду. На площадке будет отдельная комната, где можно переодеться и оставить личные вещи.": "Bring a change of clothes if you’d like to dress up for dinner and dancing. There’s a separate room where you can change and leave your belongings.", "Трансфер": "Shuttle service", "Сбор в офисе Gurtam в 13:00, выезд в 13:30. Если добираетесь самостоятельно, приезжайте к 14:30. Обратно можно будет отправиться в 22:00 или в полночь (00:00). Выбрать удобное время возвращения можно будет непосредственно на мероприятии.": "Meet at the Gurtam office at 13:00 for a 13:30 departure. If you’re travelling independently, please arrive by 14:30. Return shuttles leave at 22:00 and midnight (00:00). You can choose your return time at the event.", "На фотографиях и визуализациях показаны варианты оформления. Декор и погода в день встречи могут отличаться.": "Photos and illustrations show possible arrangements. Decorations and weather may vary on the day.", "Наверх ↑": "Back to top ↑", "Предыдущее фото": "Previous photo", "Следующее фото": "Next photo", "Создание авторского блокнота": "Handbound notebook", "Создание открыток с сухоцветами": "Pressed flower card", "Изготовление кожаного кошелька": "Leather wallet", "Вернуться к письму": "Back to invitation"}
const nodes=[],walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
while(walk.nextNode()){
 const n=walk.currentNode,key=n.data.trim()
 if(translations[key])nodes.push([n,'data',n.data,n.data.replace(key,translations[key])])
}
for(const el of document.querySelectorAll('[alt],[aria-label]'))for(const key of ['alt','ariaLabel']){
 const value=el[key]
 if(translations[value])nodes.push([el,key,value,translations[value]])
}
function language(lang){
 document.documentElement.lang=lang
 for(const [el,key,ru,en] of nodes)el[key]=lang==='en'?en:ru
 document.querySelectorAll('#languages button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang))
 update()
}
document.querySelectorAll('#languages button').forEach(b=>b.onclick=()=>language(b.lang))
opener.onclick=()=>{
 mail.classList.add('open')
 opener.setAttribute('aria-expanded','true')
 opener.hidden=true
 paper.hidden=false
 read.focus({preventScroll:true})
}
function home(enter){
 document.body.classList.remove("nightMode")
 site.hidden=!enter
 gate.hidden=enter
 document.body.classList.toggle('inside',enter)
 window.scrollTo({top:0,behavior:'instant'})
 if(enter)show(0);else read.focus({preventScroll:true})
}
read.onclick=()=>home(true)
document.querySelector('#back').onclick=()=>{history.replaceState(null,'',location.pathname+location.search);home(false)}
for(let [x,y,n,size] of [[9,21,8,54],[84,57,6,73],[89,61,4,36],[21,56,5,42],[69,17,4,30],[79,66,8,32],[15,47,4,23]]){
 let el=document.createElement('span'),p=[]
 for(let j=0;j<n*2;j++){let a=Math.PI*j/n,r=j%2?10:50;p.push((50+Math.sin(a)*r)+'% '+(50-Math.cos(a)*r)+'%')}
 el.className='glint'
 el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'px;height:'+size+'px;clip-path:polygon('+p+');animation-delay:-'+x/11+'s'
 head.append(el)
}
const rnd=Math.random,flakes=Array.from({length:130},()=>[rnd(),rnd(),rnd()*2+.6,rnd()*6])
function resize(){sky.width=innerWidth;sky.height=innerHeight}
resize();addEventListener('resize',resize)
let last=0,frame
function snow(t){
 if(!paused)frame=requestAnimationFrame(snow)
 if(t-last<32)return
 let dt=Math.min(55,t-last);last=t
 ctx.clearRect(0,0,sky.width,sky.height)
 if(!site.hidden){
 if(current===2||current===11){sparkles(dt);return}
 if(current===3)firEdges(t)
 if(current===6)winterBerries(t)
 if(current===8){glitter(t);glitter(t+4500,true);return}
 if(current===10)return
 if([4,5,9,12].includes(current)){crystals(t);return}
 }
 ctx.fillStyle=site.hidden||dark.includes(current)?'white':'#80b1ef'
 for(let [x,y,r,a] of flakes.slice(0,Math.min(130,sky.width/6))){
 ctx.beginPath();ctx.globalAlpha=ctx.fillStyle==="#ffffff"?.18+r*.18:.07+r*.065;ctx.arc(x*sky.width+18*Math.sin(t/2200+a),((y*sky.height+elapsed*r/48)%(sky.height+10))-5,r,0,7);ctx.fill()
 }
 elapsed+=dt
}
let elapsed=0
function update(){
 document.body.classList.toggle('paused',paused)
 motion.textContent=paused?'▶':'Ⅱ'
 motion.setAttribute('aria-label',document.documentElement.lang==='en'?(paused?'Play animations':'Pause animations'):(paused?'Включить анимацию':'Остановить анимацию'))
 cancelAnimationFrame(frame);if(!paused)frame=requestAnimationFrame(snow)
}
motion.onclick=()=>{paused=!paused;update()};language(new URLSearchParams(location.search).get('lang')==='en'?'en':'ru')
function sparkles(dt){
 const w=sky.width,h=sky.height
 ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter'
 for(let side of [-1,1]){
 const x=w*(.5+side*(current===11?.46:.43)),y=current===11?(side===1?Math.max(106,h*.15):h*.84):h*(w<760?.12:side>0?.62:.32)
 const size=current===11?Math.min(w*.08,94):Math.min(w*.115,145)
 ctx.strokeStyle='#b5d4ff';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+side*size*.83,y+(current===11&&side===1?-1:1)*size*2.2);ctx.stroke()
 const halo=ctx.createRadialGradient(x,y,0,x,y,size)
 halo.addColorStop(0,'white');halo.addColorStop(.13,'#479dffad');halo.addColorStop(1,'#1036ee00')
 ctx.fillStyle=halo;ctx.fillRect(x-size,y-size,2*size,2*size)
 for(let i=0;i<10;i++){
 const a=rnd()*Math.PI*2,v=(.2+rnd())*size/440
 particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:130+rnd()*530,color:rnd()<.6?'#a9dfff':'#fff'})
 }
 }
 particles=particles.filter(p=>(p.age+=dt)<p.life)
 for(const p of particles){
 ctx.globalAlpha=(1-p.age/p.life)*(.55+.45*rnd());ctx.lineWidth=.6+rnd();ctx.strokeStyle=p.color
 ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.00027
 ctx.lineTo(p.x,p.y);ctx.stroke()
 if(rnd()<.22){ctx.fillStyle='#fff';ctx.fillRect(p.x,p.y,2,2)}
 }
 ctx.restore()
}
const pages=[...site.querySelectorAll('header,article,section')]
pages[12].append(site.querySelector('footer'))
const scenes=pages.map((page,i)=>{
 const box=document.createElement('div')
 box.className='scene'+(dark.includes(i)?' navy':'')+(i===2?' showtime':'')
 box.inert=true;box.append(page);site.append(box)
 page.tabIndex=-1
 if([3,6,7].includes(i)){
 page.classList.add('album')
 const f=page.querySelector('figure'),list=f.dataset.list.split(' '),track=document.createElement('div')
 track.className='track'
 list.forEach(n=>{const img=f.querySelector('img').cloneNode();img.src=n+'.jpg';track.append(img)})
 f.querySelector('img').replaceWith(track)
 f.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{
 const step=track.children[1].offsetLeft-track.children[0].offsetLeft,max=track.scrollWidth-track.clientWidth
 track.scrollTo({left:k?(track.scrollLeft>=max-2?0:track.scrollLeft+step):(track.scrollLeft<=2?max:track.scrollLeft-step),behavior:paused?'instant':'smooth'})
 })
 page.append(f)
 }
 return box
})
const bar=document.createElement('div')
bar.id='pager';bar.innerHTML='<button>←</button><span aria-live="polite"></span><button>→</button>'
site.append(bar)
const [prev,next]=bar.querySelectorAll('button')
function labels(){
 const en=document.documentElement.lang==='en'
 prev.setAttribute('aria-label',en?'Previous screen':'Предыдущий экран')
 next.setAttribute('aria-label',en?'Next screen':'Следующий экран')
}
labels();document.querySelectorAll('#languages button').forEach(b=>b.addEventListener('click',labels))
function show(i){
 if(!pages[i])return
 current=i;particles=[];document.body.classList.toggle("nightMode",dark.includes(i))
 scenes.forEach((box,k)=>{
 box.inert=k!==i;box.classList.toggle('active',k===i)
 })
 scenes[i].scrollTop=0
 pages[i].focus({preventScroll:true})
 bar.querySelector('span').textContent=String(i+1).padStart(2,'0')+' / '+pages.length
 prev.disabled=!i;next.disabled=i===pages.length-1
 ctx.clearRect(0,0,sky.width,sky.height)
 if(paused)snow(last+40)
}
prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1)
site.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();show(pages.findIndex(p=>p.id===a.hash.slice(1)))})
function edge(d){const box=scenes[current];return d>0?box.scrollTop+box.clientHeight>=box.scrollHeight-3:box.scrollTop<3}
let lock=0,amount=0,lastWheel=0
site.addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 const t=performance.now(),d=Math.sign(e.deltaY)
 if(t-lastWheel>160)amount=0
 lastWheel=t
 if(t<lock){e.preventDefault();lock=t+160>lock?t+160:lock;return}
 if(!edge(d))return
 e.preventDefault()
 amount+=e.deltaY*(e.deltaMode?24:1)
 if(Math.abs(amount)>36){show(current+d);lock=t+650;amount=0}
},{passive:false})
let touch
site.addEventListener('touchstart',e=>{const p=e.touches[0];touch=[p.clientX,p.clientY,edge(1),edge(-1)]},{passive:true})
site.addEventListener('touchend',e=>{
 if(!touch)return
 let x=touch[0]-e.changedTouches[0].clientX,y=touch[1]-e.changedTouches[0].clientY
 if(Math.abs(y)>55&&Math.abs(y)>Math.abs(x)&&touch[y>0?2:3])show(current+Math.sign(y))
 touch=null
},{passive:true})
addEventListener('keydown',e=>{
 if(document.querySelector("#contents").open||site.hidden||e.altKey||e.ctrlKey||e.metaKey)return
 let d=['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:0
 if(d&&(edge(d)||['ArrowRight','ArrowLeft'].includes(e.key))){e.preventDefault();show(current+d)}
})
const pine=document.createElement('canvas')
pine.width=720;pine.height=1140
function paintPine(){
 const c=pine.getContext('2d')
 c.scale(2,2)
 function line(x,y,u,v,width,color){
  c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function twig(x,y,angle,length,depth){
  c.save();c.translate(x,y);c.rotate(angle)
  line(0,0,length,0,depth*2+1,'#244b8b')
  if(depth){
   for(let i=1;i<=6;i++){
    for(let side of [-1,1])twig(length*i/7,0,side*(.82-i*.055),length*(.52-i*.04),depth-1)
   }
  }else{
   for(let i=0;i<length;i+=1.5){
    for(let side of [-1,1]){
     const l=(12+rnd()*16)*(1-i/length*.5)
     line(i,0,i+l,side*l*(.4+rnd()*.7),1+rnd(),['#154786','#2162aa','#5798d6','#90c6ff'][Math.floor(rnd()*4)])
    }
   }
   for(let i=0;i<length;i+=6){
    line(i,-3,i+11,-10,2+rnd()*5,'#d7edff')
    line(i,-5,i+11,-12,2+rnd()*4,'#fff')
   }
  }
  c.restore()
 }
 twig(-48,5,.84,395,2)
 twig(-80,124,1.11,334,2)
 twig(-30,4,.34,302,2)
}
paintPine()
function firEdges(t){
 const w=sky.width,h=sky.height
 for(const side of [1,-1]){
  const size=Math.min(w*(w<760?.24:.215),h*.43)
  ctx.save();ctx.globalAlpha=1
  ctx.translate(side===1?0:w,side===1?0:36)
  ctx.scale(side,1);ctx.rotate(.038*Math.sin(t/1350+side*2))
  ctx.drawImage(pine,-size*.13,0,size,size*1.58)
  ctx.translate(-size*.08,h*.49);ctx.rotate(.16+.04*Math.sin(t/960))
  ctx.drawImage(pine,0,0,size*.64,size*1.1);ctx.restore()
 }
}
function crystals(t){
 ctx.save();ctx.strokeStyle=current===12?'#478ce5':'white'
 for(let [x,y,r,a] of flakes.slice(0,sky.width<700?32:85)){
  const X=x*sky.width+18*Math.sin(a+t/1700),Y=(y*sky.height+t*r/70)%(sky.height+50)-25
  const radius=(current===5?3.6:5.8)*r
  ctx.save();ctx.translate(X,Y);ctx.rotate(a+t/4200)
  ctx.globalAlpha=(X<sky.width*.1||X>sky.width*.9||Y<95)?.72:.24
  ctx.lineWidth=Math.max(1,radius*.108)
  ctx.beginPath()
  for(let i=0;i<6;i++){
   ctx.rotate(Math.PI/3);ctx.moveTo(0,0);ctx.lineTo(0,radius)
   for(let side of [-1,1]){ctx.moveTo(0,radius*.56);ctx.lineTo(side*radius*.24,radius*.8)}
  }
  ctx.stroke();ctx.restore()
 }
 ctx.restore()
}
function glitter(t,extra=false){
 ctx.save()
 for(let [x,y,r,a] of flakes){
  const X=sky.width*(extra?1-x:x),Y=sky.height*(extra?1-y:y)
  const k=(1+Math.sin(a*8+t/(340+r*160)))/2
  ctx.save();ctx.translate(X,Y);ctx.rotate(a+t/7500)
  ctx.globalAlpha=k*(x<.12||x>.88||y<.15||y>.87?.99:.39)
  ctx.fillStyle=a>3?'#84caff':'white'
  ctx.shadowColor='#78bfff';ctx.shadowBlur=10
  const L=(a>3?8:3)*k*r
  ctx.beginPath()
  for(let i=0;i<8;i++){
   const l=i%2?L*.19:L;ctx.lineTo(Math.sin(i*Math.PI/4)*l,Math.cos(i*Math.PI/4)*l)
  }
  ctx.fill();ctx.restore()
 }
 ctx.restore()
}
function ornament(i,cls,view,html){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('class',cls);svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox',view)
 if(cls==='bulbs')svg.setAttribute('preserveAspectRatio','none');svg.innerHTML=html;scenes[i].prepend(svg)
}
let bulbs='<path d="M0 0 Q250 150 500 0 Q750 150 1000 0" stroke="#90b6f8" fill="none" stroke-width="2"/>'
for(let i=0;i<32;i++){
 const u=(i%16+.5)/16,x=500*(u+Math.floor(i/16)),y=300*u*(1-u)
 bulbs+='<g transform="translate('+x+' '+y+') rotate('+(u-.5)*46+')"><path d="M0 0V12" stroke="#bedaff" stroke-width="3"/><ellipse cy="19" rx="6" ry="10" style="color:'+['white','#75dfff','#497cff'][i%3]+';animation-delay:-'+i*.39+'s" fill="currentColor"/></g>'
}
ornament(7,'bulbs','0 0 1000 120',bulbs)
function winterBerries(t){
 const w=sky.width,h=sky.height
 ctx.save();ctx.globalAlpha=1
 for(const side of [-1,1]){
  ctx.save();ctx.translate(side>0?0:w,h*(side>0?.89:.74))
  const scale=Math.min(w/1600,h/950)
  ctx.scale(scale*side,scale)
  ctx.rotate(.025*Math.sin(t/1800+side))
  for(let j=0;j<3;j++){
   ctx.save();ctx.translate(-38,40*j);ctx.rotate(.1+j*.2)
   const length=530-173*j
   ctx.strokeStyle='#375886';ctx.lineWidth=3
   ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(66,-145,-5,-length*.69,91,-length);ctx.stroke()
   for(let i=1;i<12;i++){
    const q=i/12,x=198*q*(1-q)**2-15*q*q*(1-q)+91*q**3,y=-435*q*(1-q)**2-length*(2.07*q*q*(1-q)+q**3)
    ctx.save();ctx.translate(x,y);ctx.rotate((i%2?1:-1)*.72+.15*Math.cos(t/1200+i))
    ctx.strokeStyle='#55779e';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-64);ctx.stroke()
    for(let k=0;k<5;k++){
     ctx.save();ctx.translate(0,-k*10-10);ctx.rotate((k%2?1:-1)*.59)
     ctx.fillStyle=['#174a89','#648fc3','#a9c9eb','#396ba4','#8cb6e2'][k]
     ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-16,-18,0,-43);ctx.quadraticCurveTo(12,-16,0,0);ctx.fill()
     ctx.strokeStyle='white';ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-1,-33);ctx.stroke();ctx.restore()
    }
    if(i%2)for(let k=0;k<3;k++){
     ctx.beginPath();ctx.arc(10*Math.sin(k*2.1),-63+9*Math.cos(k*2.1),7,0,7)
     ctx.fillStyle=k===1?'#2055aa':'#bad9ff';ctx.fill();ctx.strokeStyle='white';ctx.stroke()
    }
    ctx.restore()
   }
   ctx.restore()
  }
  ctx.restore()
 }
 ctx.restore()
}
let tower='<defs><g id="coupe"><path d="M-39 0Q-43 20 -23 23L-6 27 Q0 29 -2 61Q-3 69 -20 71Q-25 76 0 76T20 71Q3 69 2 61L2 36Q2 26 13 26L28 22Q42 19 39 0Z" fill="#102446"/><path d="M-36 6Q-39 22 0 23Q38 22 36 6Z" fill="#8ad5ff" stroke="none" opacity=".87"/><ellipse rx="39" ry="6"/><path d="M-33 4v8m4 -7v5m5 -4v5m51 -7v8m-49 5q14 4 32 2M-11 70l8 -1"/></g></defs>'
for(const [x,y] of [[95,244],[170,244],[57,258],[210,258],[119,269],[74,282],[159,282],[133,177],[94,194],[172,194],[133,119]]){
 tower+='<g transform="translate('+x+' '+y+')"><use href="#coupe"/>'
 for(let j=0;j<7;j++)tower+='<circle class="bubble" cx="'+(-26+9*j)+'" cy="13" r="'+(1+j%3*.45)+'" style="animation-delay:-'+(x+j*1.78)%2+'s"/>'
 tower+='</g>'
}
tower+='<path d="M12 8L31 20Q39 24 96 24V42Q42 39 29 44L7 52M28 20Q21 32 29 43M34 23Q29 31 34 36M83 26V39M92 26V37M99 23Q105 33 100 43"/><path stroke="#a5e2ff" stroke-width="4" d="M104 36 Q129 44 130 117"/><path class="flow" stroke-width="2.5" d="M106 32Q137 51 134 117"/><path d="M109 114l-4 -6m45 6 6 -8m-9 4 1 -5" />'
ornament(11,'cascade','0 0 270 370','<g fill="none" stroke="#e6f8ff" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.75">'+tower+'</g>')
pages[11].querySelector("div").append(document.querySelector(".cascade"))
const toc=document.querySelector('#toc'),contents=document.querySelector('#contents')
const menuNames=[['Начало','Kiketi Farm','Программа дня','Дом у озера','Творческая мастерская','Мастер-классы','Свободное время','Теплица','Glitter Bar','Winter Bar','У костра','Ужин и вечеринка','Перед поездкой'],['Home','Kiketi Farm','Schedule','Lake House','Creative Workshop','Workshops','Free time','The Greenhouse','Glitter Bar','Winter Bar','Fireplace','Dinner and dancing','Before you go']]
const farewell=document.createElement('div')
farewell.className='farewell'
const mapLinks=[1,12].map(i=>{
 const a=document.createElement('a')
 a.target='_blank';a.rel='noopener';a.className='mapLink'
 if(i===1)pages[1].querySelector('.program').after(a)
 else pages[12].querySelector('h2').after(a)
 return a
})
pages[12].querySelector('footer').before(farewell)
function translateExtras(){
 const en=document.documentElement.lang==='en'
 toc.innerText=en?'☰ Menu':'☰ Меню'
 farewell.textContent=en?'Happy New Year, Gurtam!':'С Новым годом, Gurtam!'
 mapLinks.forEach(a=>{a.href='map.html'+(en?'?lang=en':'');a.textContent=en?'Kiketi Farm map ↗':'Карта Kiketi Farm ↗'})
}
translateExtras()
document.querySelectorAll('#languages button').forEach(b=>b.addEventListener('click',translateExtras))
toc.onclick=()=>{
 const en=document.documentElement.lang==='en'
 contents.innerHTML='<button class="closeMenu" aria-label="'+(en?'Close':'Закрыть')+'">×</button><h2>'+(en?'Menu':'Меню')+'</h2>'
 contents.firstChild.onclick=()=>contents.close()
 menuNames[+en].forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=String(i+1).padStart(2,'0')+'　'+name
 if(current===i&&!site.hidden)b.className='here'
 b.onclick=()=>{contents.close();if(site.hidden)home(true);show(i)}
 contents.append(b)
 })
 contents.append(mapLinks[0].cloneNode(true))
 contents.showModal()
}
contents.onclick=e=>{if(e.target===contents&&e.clientX<contents.getBoundingClientRect().left||e.target===contents&&e.clientX>contents.getBoundingClientRect().right)contents.close()}
const picnic=document.querySelector('#hearth')
const guest=(woman)=>'<g transform="'+(woman?'translate(540 0) scale(-1 1)':'')+'"><rect x="39" y="205" width="118" height="40" rx="19" fill="#4d83c5"/><circle cx="60" cy="225" r="17" fill="#9fccfa"/><circle cx="60" cy="225" r="10" stroke="#649bd6" fill="none"/><path d="M109 193L153 162Q174 151 179 177L188 218H151L146 192L121 211H81Z" fill="#639ee5"/><path d="M149 216L190 213L209 229Q215 239 194 237L149 232Z" fill="#ebfaff"/><path d="M72 90Q71 61 101 57Q122 58 127 81L134 91L126 94Q124 111 106 109V124H81Z" fill="#cde9ff"/><path d="M67 95Q65 51 97 51Q122 48 128 75L91 86L87 109Z" fill="'+(woman?'#fff':'#6eafff')+'"/><circle cx="72" cy="57" r="10" fill="#d5edff"/><circle cx="118" cy="83" r="2.5" fill="#14366f"/><path d="M115 98q4 4 10 0" stroke="#14366f" fill="none" stroke-width="2"/>'+(woman?'<path d="M83 80Q88 107 109 123L73 154Q51 114 83 80" fill="#2253a0"/>':'')+'<path d="M78 104Q43 130 57 188Q69 218 116 198L131 118Z" fill="'+(woman?'#5595ec':'#acd9ff')+'"/><path d="M76 99L126 109L122 126L97 120L92 171L70 170Z" fill="#e9f8ff"/><path d="M76 135L95 139M75 143L94 147" stroke="#5c98d8" stroke-width="3"/><path d="M108 139Q123 162 185 142" stroke="'+(woman?'#84bcff':'#e6f5ff')+'" stroke-width="31" stroke-linecap="round" fill="none"/><g class="stick"><path d="M190 144L255 100" stroke="#c6e8ff" stroke-width="3"/><rect x="245" y="94" width="20" height="15" rx="5" fill="white" transform="rotate(-32 255 100)"/><ellipse cx="196" cy="141" rx="11" ry="8" fill="#8ac6ff"/></g></g>'
picnic.innerHTML='<svg viewBox="0 0 540 255" aria-hidden="true"><ellipse cx="270" cy="235" rx="247" ry="9" fill="#4584c5" opacity=".34"/>'+guest(false)+guest(true)+'<path class="mist" d="M269 138C330 72 203 96 280 38Q306 21 277 6" fill="none" stroke="#bceaff" stroke-width="9" stroke-linecap="round"/><path class="blaze" fill="#62aeff" d="M217 191Q206 165 253 137L246 114Q286 133 291 161L306 137Q337 172 319 191Z"/><path class="blaze inner" fill="#e6f9ff" d="M241 190Q228 173 270 144L272 170L291 159Q310 177 297 190Z"/><path d="M213 190H327Q317 225 270 225Q227 225 213 190M251 217L244 236M291 217L298 236" stroke="#b6dcff" stroke-width="5" fill="#427bd2"/></svg>'
