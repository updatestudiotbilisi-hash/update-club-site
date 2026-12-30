const byId=id=>document.getElementById(id)
const [list,person,age,wish,number,modal,msg,tg,wa,copy]=
 ['list','person','age','wish','number','modal','msg','tg','wa','copy'].map(byId)
const claimed=new Set([2,3,4,6,7,8,10,12,14,15,17,18,21,24,26])
const statusLabels={
 ru:['Выполнено','Это письмо уже забрал Тайный Санта'],
 en:['Fulfilled','A Secret Santa has already chosen this letter'],
 ka:['შესრულებულია','ეს წერილი საიდუმლო სანტამ უკვე აირჩია']
}
const campaign={"ru": ["Стать Secret Santa для того, кто уже давно не верит в чудо", "Когда-то они тоже были детьми. С нетерпением ждали Нового года, загадывали желания и верили в чудеса. Впереди была целая жизнь, полная надежд, мечтаний и планов.", "Сегодня их желания гораздо скромнее: тёплая одежда, сладости и самые простые вещи, которые есть у многих из нас.", "В этом возрасте уже сложно поверить в новогоднее чудо. Но в любом возрасте хочется чувствовать заботу, внимание и знать, что ты кому-то небезразличен.", "В этом году мы в Update попросили подопечных Дома милосердия Catharsis написать письма Санте. И теперь приглашаем вас вместе с нами исполнить их желания.", "Как принять участие:", "Выберите желания, которые хотите исполнить, и напишите нам.", "Купите подарок и принесите его в UPDATE <strong>до 6 января 2027 года</strong>.", "Если вы не можете купить и привезти подарок самостоятельно, внесите любую сумму в общий сбор <strong>до 4 января 2027 года</strong>, чтобы мы успели купить все подарки.", "Мы, команда UPDATE, тоже внесём свой вклад в общий сбор. Соберем все подарки и передадим подопечным в Дом милосердия.", "В подарки можно вложить письма от руки или открытки с пожеланиями. Ведь иногда несколько тёплых слов от совершенно незнакомого человека могут значить не меньше, чем сам подарок.", "Представьте, как в этот Новый год бебиеби и бабуэби откроют подарки, которые мы выбрали специально для каждого из них. Улыбнутся и почувствуют, что к ним пришло то самое Новогоднее чудо.", "И как же здорово осознавать, что именно благодаря нам кто-то станет чуточку счастливее. Что даже в такие непростые времена мы способны создавать чудеса друг для друга.", "Эти письма написали подопечные Дома милосердия Catharsis в Тбилиси по просьбе команды UPDATE.", "Мы в UPDATE тоже готовим подарки. Присоединяйтесь — вместе мы сможем исполнить больше желаний!"], "en": ["Be a Secret Santa for someone who stopped believing in miracles long ago", "They were children once, too. They couldn’t wait for New Year’s Eve. They made wishes and believed in miracles. Their whole lives lay ahead of them, full of hopes, dreams and plans.", "Today their wishes are much simpler: warm clothes, sweets and everyday things many of us already have.", "At their age, it can be hard to believe in a New Year’s miracle. But at any age, we all want to feel cared for, to be seen and to know we matter to someone.", "This year, we at Update asked the people at the Catharsis House of Mercy to write letters to Santa. Now we invite you to join us in making their wishes come true.", "How to take part", "Choose the wishes you’d like to grant and send us a message.", "Buy a gift and bring it to UPDATE <strong>by 6 January 2027</strong>.", "If you can’t buy and deliver a gift yourself, you can contribute any amount to the fund <strong>by 4 January 2027</strong> so we have time to buy all the gifts.", "We on the UPDATE team will contribute to the fund too. We’ll collect all the gifts and take them to the House of Mercy for the people who wrote the letters.", "You can tuck a handwritten letter or a card with your wishes into the gift. Sometimes a few warm words from a complete stranger can mean as much as the gift itself.", "Imagine the grandmothers and grandfathers opening the gifts we chose especially for each of them this New Year. They’ll smile and feel that the New Year’s miracle they once believed in has come to them.", "How wonderful to know that someone will be a little happier because of us. That even in these difficult times, we can create miracles for one another.", "The people at the Catharsis House of Mercy in Tbilisi wrote these letters at the invitation of the UPDATE team.", "We’re preparing gifts at UPDATE too. Join us so we can make even more wishes come true!"], "ka": ["გახდით საიდუმლო სანტა მათთვის, ვისაც სასწაულების დიდი ხანია აღარ სჯერა", "ოდესღაც ისინიც ბავშვები იყვნენ. მოუთმენლად ელოდნენ ახალ წელს, სურვილებს იფიქრებდნენ და სასწაულების სჯეროდათ. წინ მთელი ცხოვრება ჰქონდათ, იმედებით, ოცნებებითა და გეგმებით სავსე.", "დღეს მათი სურვილები გაცილებით მოკრძალებულია: თბილი ტანსაცმელი, ტკბილეული და უბრალო ნივთები, რომლებიც ბევრ ჩვენგანს აქვს.", "ამ ასაკში საახალწლო სასწაულის დაჯერება უკვე რთულია. მაგრამ ნებისმიერ ასაკში გვინდა ვიგრძნოთ ზრუნვა, ყურადღება და ვიცოდეთ, რომ ვიღაცისთვის ძვირფასები ვართ.", "წელს Update-ის გუნდმა მოწყალების სახლის Catharsis-ის ბენეფიციარებს სთხოვა, სანტასთვის წერილები მიეწერათ. ახლა კი გიწვევთ, ერთად ავუსრულოთ მათ სურვილები.", "როგორ მივიღოთ მონაწილეობა", "აირჩიეთ სურვილები, რომელთა ასრულებაც გსურთ და მოგვწერეთ.", "შეიძინეთ საჩუქარი და მოიტანეთ UPDATE-ში <strong>2027 წლის 6 იანვრამდე</strong>.", "თუ საჩუქრის შეძენასა და მოტანას თავად ვერ ახერხებთ, შეგიძლიათ საერთო ფონდში ნებისმიერი თანხა შეიტანოთ <strong>2027 წლის 4 იანვრამდე</strong>, რათა ყველა საჩუქრის შეძენა მოვასწროთ.", "ჩვენ, UPDATE-ის გუნდიც, შევიტანთ ჩვენს წვლილს საერთო საქმეში. ყველა საჩუქარს შევაგროვებთ და მოწყალების სახლში ბენეფიციარებს გადავცემთ.", "საჩუქარში შეგიძლიათ ჩადოთ ხელით დაწერილი წერილი ან მისალოცი ბარათი. ზოგჯერ სრულიად უცნობი ადამიანის რამდენიმე თბილი სიტყვა ისეთივე ძვირფასია, როგორც თავად საჩუქარი.", "წარმოიდგინეთ, ამ ახალ წელს როგორ გახსნიან ბებიები და ბაბუები საჩუქრებს, რომლებიც თითოეული მათგანისთვის საგანგებოდ შევარჩიეთ. გაიღიმებენ და იგრძნობენ, რომ ის საოცარი საახალწლო სასწაული მათთანაც მოვიდა.", "რა სასიხარულოა იმის გაცნობიერება, რომ სწორედ ჩვენი წყალობით ვიღაც ცოტათი უფრო ბედნიერი გახდება. რომ ასეთ რთულ დროსაც შეგვიძლია ერთმანეთისთვის სასწაულები მოვახდინოთ.", "ეს წერილები UPDATE-ის გუნდის თხოვნით თბილისში, მოწყალების სახლის Catharsis-ის ბენეფიციარებმა დაწერეს.", "UPDATE-ის გუნდიც ვამზადებთ საჩუქრებს. შემოგვიერთდით — ერთად უფრო მეტ სურვილს ავასრულებთ!"]}
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
const nodes=[document.querySelector('.brand')]
while(walker.nextNode())if(!walker.currentNode.parentElement.closest("[data-copy]") && walker.currentNode.data.trim())nodes.push(walker.currentNode)
const original=nodes.map(t=>t.data)
const languages=document.querySelector('nav aside')
let n=0,x,lang,L,data
const card=document.querySelector('article')
const pager=document.querySelector('.pager')
const pagerLabels={ru:['Назад','Дальше'],en:['Back','Next'],ka:['წინა','შემდეგი']}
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
 pager.querySelectorAll('button').forEach((button,i)=>{
  button.textContent=i?pagerLabels[id][i]+' ›':'‹ '+pagerLabels[id][i]
  button.setAttribute('aria-label',L[5+i])
 })
 const keys=[0,1,2,3,4,5,9,21,23,24,22,28,31,10,11,12,13,14,15,33,34,35,36]
 const texts=id==='ru'?original:words[id].split('|')
 keys.forEach((key,i)=>{if(i)nodes[i].data=id==='ru'?original[i]:texts[key]})
 document.querySelectorAll('[data-copy]').forEach(el=>el.innerHTML=campaign[id][el.dataset.copy])
 modal.querySelector('h3').textContent=L[0];copy.textContent=L[1];modal.querySelector('p').textContent=L[2]
 document.title=L[12]
 const title=document.querySelector('h1')
 title.innerHTML=title.innerHTML.replace('Secret Santa','<em>Secret Santa</em>')
 const end=document.querySelector('[data-copy="11"]')
 end.innerHTML=end.innerHTML.replace('Новогоднее чудо.', '<em>Новогоднее чудо</em>')
 document.querySelectorAll('.controls button,.close,textarea').forEach((el,i)=>el.setAttribute('aria-label',L[i+5]))
 list.setAttribute('aria-label',texts[id==='ru'?6:9])

 data=id==='ru'?letters:(id==='en'?en:ka).split('\n').map(r=>r.split('|'))
 list.replaceChildren()
 data.forEach(([name],i)=>list.add(new Option((i+1)+'. '+(claimed.has(i+1)?'✓ ':'')+name,i)))
 show(n)
}
function show(i){
 const dir=Math.sign(i-n)||1
 n=(i+30)%30
 list.selectedIndex=n
 pager.querySelector("span").textContent=(n+1)+" / "+data.length
 const done=claimed.has(n+1)
 card.querySelector('button').hidden=done
 document.getElementById('stamp').textContent=done?statusLabels[lang][0]:''
 document.getElementById('taken').textContent=done?statusLabels[lang][1]:''
 number.textContent='✦   '+L[10]+' '+(n+1)+' '+L[11]+' 30   ✦'
 person.textContent=data[n][0]
 const a=data[n][1]
 age.textContent=a&&Number(a)?a+(lang==='ka'?' წლის':' years old'):a
 wish.textContent=data[n][2].replaceAll('<br>','\n')
 if(!matchMedia('(max-width:820px)').matches && card.animate && card.getAnimations && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  card.getAnimations().forEach(a=>a.cancel())
  card.animate([
   {opacity:.18,transform:`perspective(950px) translateX(${dir*4}%) rotateY(${dir*24}deg) rotateZ(${dir*2}deg)`},
   {opacity:1,transform:'perspective(950px) translateX(0) rotateY(0) rotateZ(0)'}
  ],{duration:620,easing:'cubic-bezier(.18,.8,.24,1)'})
 }
}
list.onchange=()=>show(list.selectedIndex)
function turnPage(step){
 show(n+step)
 if(matchMedia('(max-width:820px)').matches){
  card.scrollIntoView({block:'start'})
 }
}
let startY
card.ontouchstart=e=>{
 x=e.touches.length===1 && !e.target.closest('button')?e.touches[0].clientX:null
 startY=e.touches[0].clientY
}
card.ontouchend=e=>{
 if(x==null)return
 const dx=x-e.changedTouches[0].clientX,dy=startY-e.changedTouches[0].clientY
 x=null
 if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4)turnPage(Math.sign(dx))
}
function links(){
 const t=encodeURIComponent(msg.value)
 tg.href='https://t.me/Update_Tbilisi?text='+t
 wa.href='https://wa.me/995591253261?text='+t
 copy.textContent=L[1]
}
function respond(pool){
 if(!pool && claimed.has(n+1))return
 const who='№ '+(n+1)+' ('+person.textContent+')'
 msg.value=pool?{ru:'Здравствуйте, команда UPDATE! Хочу принять участие в рождественском сборе для Catharsis. Подскажите, как это сделать?',en:'Hello, UPDATE team! How can I contribute to the Christmas collection for Catharsis?',ka:'გამარჯობა, UPDATE-ის გუნდო! როგორ შემიძლია Catharsis-ისთვის საშობაო თანხის შეგროვებაში მონაწილეობა?'}[lang]:{ru:'Здравствуйте, команда UPDATE! Хочу исполнить желание из письма '+who+' для подопечного Catharsis. Оно ещё свободно? Как передать подарок?',en:'Hello, UPDATE team! I’d love to be Secret Santa for Catharsis letter '+who+'. Is this wish still available? How can I deliver the gift?',ka:'გამარჯობა, UPDATE-ის გუნდო! მსურს Catharsis-ის საიდუმლო სანტა გავხდე. წერილი '+who+' ჯერ კიდევ თავისუფალია? როგორ გადმოგცეთ საჩუქარი?'}[lang]
 links()
 if(typeof modal.showModal==='function') modal.showModal()
 else modal.setAttribute('open','')
 modal.scrollTop=0
}
document.querySelectorAll('a[href="#letters"]').forEach(link=>{
 link.addEventListener('click',event=>{
  event.preventDefault()
  if(claimed.has(n+1))show(data.findIndex((_,i)=>!claimed.has(i+1)))
  byId('letters').scrollIntoView({block:'start'})
  list.focus({preventScroll:true})
 })
})
document.querySelectorAll('[data-step]').forEach(button=>{
 button.addEventListener('click',()=>turnPage(Number(button.dataset.step)))
})
byId('claim').addEventListener('click',()=>respond(false))
byId('contribute').addEventListener('click',()=>respond(true))
modal.querySelector('.close').addEventListener('click',()=>{
 if(typeof modal.close==='function')modal.close()
 else modal.removeAttribute('open')
})
msg.oninput=links
copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);copy.textContent=L[3]}catch{msg.select();copy.textContent=L[4]}}
let initial='ru'
try{initial=localStorage.getItem('language')||initial}catch{}
translate(['ru','ka','en'].includes(initial)?initial:'ru')

// Decorative layers stay outside the translated text and the interactive controls.
const ornaments=['297f0d6b','431bb8d7','d55e1fc9']
const house=document.querySelector('.house')
for(const [x,y] of [[26,60],[47,39],[69,60],[81,41],[37,60],[58,60]]){
 const light=document.createElement('i')
 light.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+x/13+'s'
 house.append(light)
}
const scenes=document.querySelectorAll('header,section,footer')
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('shine',entry.isIntersecting)
})
scenes.forEach((scene,i)=>{
 const field=document.createElement('div')
 field.className='stars'
 field.setAttribute('aria-hidden','true')
 const positions=[[3,19],[95,34],[6,82],[92,84],[51,12],[53,74],[23,10],[76,90]]
 if(scene.matches('.closing'))positions.length=4
 if(scene.matches('.tree,#about')){
  field.classList.add('spread')
  positions.push([0,0],[0,0])
 }
 if(scene.id==='letters')positions.push([14,46],[84,65],[22,76],[80,29])
 positions.forEach(([x,y],j)=>{
  const star=document.createElement('i')
  const seed=17*i+11*j
  star.style.cssText='left:'+x+'%;top:'+(y+seed%9-4)+'%;--size:'+(1.6+seed%4*.65)+'vw;--delay:-'+(seed%21)/4+'s;--tilt:'+seed%75+'deg;background-image:url('+ornaments[seed%3]+'.webp)'
  field.append(star)
 })
 scene.append(field)
 observer.observe(scene)
})
