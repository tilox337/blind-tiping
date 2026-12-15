const $=id=>document.getElementById(id)
const paths={
star:'M12 2l3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1z',
target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
miss:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9l6 6m0-6-6 6',
speed:'M3 19a10 10 0 1 1 18 0H3zm9-5 5-6',
reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10z',
sliders:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M7 4h4v4H7zM14 10h4v4h-4zM7 16h4v4H7z',
keyboard:'M2 5h20v14H2zM6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M9 15h6',
down:'M7 10l5 5 5-5',play:'M6 4v16l13-8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6'}
const icon=n=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="${['play','pause'].includes(n)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const settings=['locale','duration','lang','punct','digits','caps','dark']
let muted=false,pending='',combos={}
const localHome=location.protocol==='file:'&&location.pathname.endsWith('/index.html')
const pageLocale=document.documentElement.lang.split('-')[0]
const browserLang=localHome?navigator.language.split('-')[0]:pageLocale
if(phrases[browserLang])$('locale').value=browserLang
$('lang').value=({pt:'br',es:navigator.language==='es-ES'?'es':'lat'})[browserLang]||$('locale').value
try{
 const prefs=JSON.parse(localStorage.keyFall||'{}')
 for(const id of settings)if(id in prefs)$(id)[$(id).tagName==='SELECT'?'value':'checked']=prefs[id]
 if(!localHome)$('locale').value=pageLocale
 muted=!!prefs.muted
}catch{}
function save(){
 let p={muted}
 for(const id of settings)p[id]=$(id)[$(id).tagName==='SELECT'?'value':'checked']
 try{localStorage.keyFall=JSON.stringify(p)}catch{}
}
const rows=[
'Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace',
'Tab KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash',
'CapsLock KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter',
'ShiftLeft KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight',
'ControlLeft MetaLeft AltLeft Space AltRight MetaRight ControlRight']
const labels={Backspace:'⌫',Tab:'Tab',CapsLock:'Caps',Enter:'Enter',ShiftLeft:'Shift',ShiftRight:'Shift',ControlLeft:'Ctrl',ControlRight:'Ctrl',MetaLeft:'Win',MetaRight:'Win',AltLeft:'Alt',AltRight:'Alt',Space:' '}
const zones=['00123344567777','00123344567777','0012334456777','001233445677','0088887']
const widths=[[1,2],[1.5,1.5],[1.8,2.2],[2.3,2.7],[1.4,1.4]]
const palette=['#ff829c','#ffbe71','#f2dc73','#65e4ae','#62d6ef','#839fff','#b59aff','#f089d3','#58b7ff']
let map,chars,pool,blocks=[],mode='ready',hits,misses,wrong,pace,elapsed,last,context
function hand(side){
 let offset=side==='left'?0:7,dir=side==='left'?1:-1
 const finger=(n,d)=>`<path id="finger${side}${n}" d="${d}" stroke="${palette[n]}" fill="${palette[n]}44"/>`
 $(side).innerHTML=`<svg viewBox="0 0 174 190" fill="var(--palm)" stroke="var(--outline)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
 <path stroke="none" d="M47 181v-16Q22 148 18 118L15 103 29 90 105 78 114 108 122 109 142 123 125 150 106 167v14Z"/><path fill="none" d="M47 181v-16Q22 148 18 118L15 103M105 78L114 108q3 7 8 1M142 123L125 150l-19 17v14"/>
 ${[54,23,9,25].map((y,i)=>{
 let x=[7,30,57,84][i],end=[103,86,80,85][i]
 return finger(offset+dir*i,`M${x} ${y+11}a11 11 0 0 1 22 0V${end}a11 11 0 0 1-22 0Z`)
 }).join('')}
 <path d="M90 39h10" stroke="${palette[offset+dir*3]}" stroke-width="4"/>
 ${finger(8,'M119 111l22-24q10-10 19-2 8 7 1 17l-22 27q-9 10-19 2-9-8-1-20Z')}
 <path fill="none" d="M111 115q-18 7-22 27M40 118q17 7 36 2"/></svg>`
}
function glyph(c){
 if(c!=='0')return c
 return '<svg class="zero" viewBox="0 0 22 30" role="img" aria-label="0" fill="none" stroke="currentColor" stroke-width="3.6"><rect x="3" y="2" width="16" height="26" rx="8"/><path d="M4 23L18 7" stroke-width="3"/></svg>'
}
function face(c){
 if(c==='0')return glyph(c)
 return c.length===1&&/[a-zа-яёñäöüç]/.test(c)&&!($('lang').value==='fr'&&c==='ç')?c.toUpperCase():c
}
function keyboard(){
 document.body.classList.toggle('light',!$('dark').checked)
 const ru=$('lang').value==='ru'
 let normal=ru?'ё1234567890-=йцукенгшщзхъ\\фывапролджэячсмитьбю.':"`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./"
 let shifted=(ru?'Ё!"№;%:?*()_+ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,':'~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?')
 const layout=layouts[$('lang').value]
 if(layout){
 normal=[0,2,4,6].map(i=>layout[i]).join('')
 shifted=[1,3,5,7].map(i=>layout[i]).join('')
 }
 pending='';combos={};map={};chars={};let j=0
 $('keyboard').innerHTML=rows.map((row,r)=>{
 let keys=row.split(' ')
 if(layout&&r===3){
 keys.splice(1,0,'IntlBackslash')
 if($('lang').value==='br')keys.splice(-1,0,'IntlRo')
 }
 if(layout&&r===1)keys.pop()
 if(layout&&r===2)keys.splice(-1,0,'Backslash')
 return '<div class="keys">'+keys.map((code,i)=>{
 const extra=code==='IntlBackslash'?layout[8]:code==='IntlRo'?'/?':null
 const pos=layout&&r===3?Math.max(0,i-1):i
 const special=labels[code],n=+(zones[r][pos]??7)
 const index=extra||special?0:layout&&code==='Backslash'?25:j++
 if(layout&&code==='BracketRight')j++
 const c=special||extra?.[0]||normal[index],s=special||extra?.[1]||shifted[index]
 map[code]={c,s,n,side:(pos<6&&r!==4||r===4&&i<4)?'left':'right'}
 if(!special){chars[c]=code;chars[s]=code}
 let size=i===0?widths[r][0]:i===keys.length-1?widths[r][1]:r===4?(i===3?6.6:1.3):1
 return `<div id="${code}" class="key ${special?'special':''}" style="flex:${size};--c:${special&&code!=='Space'&&!code.startsWith('Shift')?'var(--muted)':$('dark').checked?palette[n]:'color-mix(in srgb,'+palette[n]+' 58%,black)'}">${face(c)}</div>`
 }).join('')+'</div>'
 }).join('')
 for(const c of layout?.[9]||''){
 const [base,mark]=c.normalize('NFD')
 const accent=Object.keys(accents).find(a=>accents[a]===mark)
 for(const target of [c,c.toUpperCase()]){
 const letter=target===c?base:base.toUpperCase()
 combos[target]={accent,letter}
 chars[target]=chars[letter]
 }
 }
 pool=[...normal,...(layout?.[9]||'')].filter(c=>/\p{Ll}/u.test(c)&&!['ª','º'].includes(c))
 if($('lang').value==='pl'){
 $('AltRight').textContent='AltGr'
 AltRight.classList.add('thumb')
 $('AltRight').style.setProperty('--c',$('Space').style.getPropertyValue('--c'))
 for(const [base,letter] of Object.entries(polish)){
 const code=chars[base]
 map[code].alt=letter
 $(code).dataset.alt=letter.toUpperCase()
 pool.push(letter)
 chars[letter]=chars[letter.toUpperCase()]=code
 }
 }
 if($('digits').checked)pool.push(...'0123456789')
 if($('punct').checked)pool.push(...[...('.,!?;:-'+(['es','lat'].includes($('lang').value)?'¿¡':''))].filter(c=>chars[c]))
 hand('left');hand('right');landscape()
}
function highlight(code,on){
 const v=map[code];if(!v)return
 $(code).classList.toggle('lit',on)
 if(code.startsWith('Shift')){
  const shift=$('ShiftLeft').classList.contains('lit')||$('ShiftRight').classList.contains('lit')
  for(const [key,item] of Object.entries(map)){
   if(labels[key])continue
   $(key).innerHTML=shift?glyph(item.s):face(item.c)
  }
 }
 $('finger'+v.side+v.n)?.classList.toggle('hot',on)
}
function soundUI(){
 $('sound').innerHTML=icon(muted?'mute':'sound')
 $('sound').title=words[muted?2:3]
}
function audioReady(){
 if(muted||!window.AudioContext)return
 context??=new AudioContext()
 if(context.state==='suspended')context.resume()
}
function buzz(){
 if(muted||!context)return
 const o=context.createOscillator(),gain=context.createGain(),t=context.currentTime
 o.type='triangle';o.frequency.setValueAtTime(265,t);o.frequency.exponentialRampToValueAtTime(90,t+.23)
 gain.gain.setValueAtTime(.22,t);gain.gain.exponentialRampToValueAtTime(.001,t+.28)
 o.connect(gain);gain.connect(context.destination);o.start();o.stop(t+.3)
}
$('sound').onclick=()=>{muted=!muted;soundUI();save();audioReady()}
function stats(){
 $('score').textContent=hits*10
 $('accuracy').textContent=(hits+wrong+misses?Math.round(hits*100/(hits+misses+wrong)):100)+'%'
 $('misses').textContent=misses
 $('speed').textContent=pace.toFixed(2)+'×'
}
let played=0,startedAt=0,limit=0
function formatTime(seconds){
 return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function updateTime(now=performance.now()){
 const active=played+(mode==='playing'?Math.max(0,now-startedAt):0)
 if(!limit)return false
 const left=Math.max(0,Math.ceil((limit-active)/1000))
 const label=formatTime(left)
 if($('remaining').textContent!==label)$('remaining').textContent=label
 $('remaining').classList.toggle('urgent',left<=10)
 if(active<limit)return false
 finish(true)
 return true
}
function state(next){
 if(mode==='playing')played+=performance.now()-startedAt
 if(next==='playing')startedAt=performance.now()
 $('duration').disabled=next==='playing'||next==='paused'
 mode=next
 renderState()
}
function renderState(){
 const next=mode
 $('finish').hidden=next==='ready'||next==='finished'
 $('results').hidden=next!=='finished'
 $('pause').hidden=next==='playing'||next==='finished'
 $('pause').classList.toggle('ready',next==='ready')
 $('pause').textContent=next==='ready'?words[22]:words[23]
 $('start').innerHTML=icon(next==='playing'?'pause':'play')+({ready:words[24],playing:words[23],paused:words[25],finished:words[4]})[next]
}
function spawn(c,x,y){
 if(!c){
 c=pool[Math.floor(Math.random()*pool.length)]
 if($('caps').checked&&Math.random()<.25&&chars[c.toUpperCase()])c=c.toUpperCase()
 let options=Array.from({length:10},(_,i)=>i*9.6+6).filter(a=>!blocks.some(b=>b.y<.3&&Math.abs(a-b.x)<15))
 if(!options.length)return
 x=options[Math.floor(Math.random()*options.length)];y=0
 }
 const el=document.createElement('div')
 el.className='tile'
 const key=map[chars[c]]
 if(/[0-9]/.test(c))el.dataset.hint='ЦИФРА'
 if((combos[c]?.letter||c)===key.s)el.classList.add('shifted')
 if(key.alt&&key.alt===c.toLowerCase()){
 if(c!==key.alt)el.classList.add('shifted')
 }
 if(combos[c])el.dataset.accent=combos[c].accent
 el.innerHTML=glyph(c)
 el.style.left=x+'%';el.style.setProperty('--c',palette[key.n])
 $('field').append(el);blocks.push({el,c,x,y})
}
let travel
function draw(){
 travel=$('field').clientHeight*.92-10-(blocks[0]?.el.offsetHeight||52)
 for(const b of blocks)b.el.style.transform='translateY('+(10+b.y*travel)+'px)'
}
new ResizeObserver(draw).observe($('field'))
function reset(){
 pending='';state('ready')
 played=0;limit=Number($('duration').value)*1000
 $('clock').hidden=!limit
 updateTime()
 hits=misses=wrong=elapsed=0;pace=1;stats()
 $('field').replaceChildren();blocks=[]
 draw()
}
function toggle(){
 if(mode==='finished')reset()
 if(mode==='playing'){if(!updateTime())state('paused');return}
 audioReady();state('playing');last=performance.now()
}
function tick(now){
 if(mode==='playing'){
 if(updateTime()){requestAnimationFrame(tick);return}
 let dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now
 elapsed+=dt
 for(const b of blocks)b.y+=dt*pace/8
 for(const b of blocks.filter(b=>b.y>=1)){
 removeBlock(b);misses++;pace=Math.max(.5,pace-.065);stats();buzz()
 $('line').classList.add('flash');setTimeout(()=>$('line').classList.remove('flash'),230)
 }
 if(!blocks.length||elapsed>=1.55/pace**1.65){spawn();elapsed=0}
 draw()
 }
 requestAnimationFrame(tick)
}
function removeBlock(b){blocks.splice(blocks.indexOf(b),1);b.el.remove()}
function press(c){
 let lowest
 for(const b of blocks)if(b.c===c&&(!lowest||b.y>lowest.y))lowest=b
 if(lowest){
 removeBlock(lowest);hits++;pace=Math.min(3,pace+.025)
 }else wrong++
 stats()
}
window.addEventListener('keydown',e=>{
 const altGr=$('lang').value==='pl'&&(e.code==='AltRight'||$('AltRight').classList.contains('lit')||e.getModifierState('AltGraph')||(e.ctrlKey&&e.altKey))
 if((!altGr&&(e.ctrlKey||e.altKey))||e.metaKey||e.target.matches('select'))return
 if(altGr&&e.code==='AltRight'&&mode==='playing')e.preventDefault()
 if(e.target.matches('select,input,button')&&e.code==='Space'&&e.target.matches(':focus-visible'))return
 if(e.code==='Space'||e.code==='Escape'){
 e.preventDefault();if(!e.repeat&&(e.code==='Space'||mode==='playing'))toggle();return
 }
 let v=map[e.code]
 if(!v)return
 highlight(e.code,true)
 if(mode!=='playing'||labels[e.code])return
 e.preventDefault()
 if(e.repeat||updateTime())return
 const upper=e.shiftKey!== (e.getModifierState('CapsLock')&&v.s===v.c.toUpperCase()&&v.s!==v.c)
 if(altGr&&v.alt){press(upper?v.alt.toUpperCase():v.alt);return}
 let c=upper?v.s:v.c
 if(Object.values(combos).some(pair=>pair.accent===c)){
 pending=c
 return
 }
 if(pending){
 c=(c+accents[pending]).normalize('NFC')
 pending=''
 }
 press(c)
})
window.addEventListener('keyup',e=>highlight(e.code,false))
window.addEventListener('blur',()=>{
 if(mode==='playing')toggle()
 document.querySelectorAll('.lit,.hot').forEach(e=>e.classList.remove('lit','hot'))
 highlight('ShiftLeft',false)
})
$('start').onclick=toggle;$('reset').onclick=reset
$('finish').onclick=()=>{if(!updateTime())finish(false)}
function finish(expired){
 state('finished')
 if(expired)played=limit
 expiredRound=expired
 renderResults()
}
function renderResults(){
 $('results').querySelector('strong').textContent=words[expiredRound?26:27]
 $('totalTime').textContent=words[16]+' — '+formatTime(Math.floor(played/1000))
 $('summary').textContent=words[28]+' — '+hits+' · '+words[29]+' — '+wrong+' · '+words[7]+' — '+misses
}
document.addEventListener('click',e=>{if(e.detail&&e.target.closest('button'))document.activeElement.blur()})
for(const id of settings)$(id).onchange=()=>{
 save();$(id).blur()
 if(id==='locale'){translate();return}
 keyboard()
 if(id==='lang'||id==='duration')reset()
 else if(id!=='dark')for(const b of [...blocks])if(!pool.includes(b.c.toLowerCase())||(!$('caps').checked&&b.c!==b.c.toLowerCase()))removeBlock(b)
}
translate();keyboard();reset();requestAnimationFrame(tick)





function fitDesktop(){
 const scale=Math.min(innerWidth/1080,innerHeight/900)
 document.documentElement.style.setProperty("--ui-scale",Math.max(.6,scale))
 document.documentElement.style.setProperty("--field-height",Math.min(920,innerHeight/scale-355)+"px")
}
fitDesktop()
window.addEventListener("resize",fitDesktop)


