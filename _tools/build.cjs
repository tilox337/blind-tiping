const fs=require('node:fs')
const path=require('node:path')
process.chdir(path.join(__dirname,'..'))
const base=new URL(process.argv[2]||'https://tilox337.github.io/blind-tiping/')
if(base.protocol!=='https:'||!base.href.endsWith('/')||base.search||base.hash)throw Error('Use https://host/path/')
const {phrases,pageCopy}=require('../languages.js')
const template=fs.readFileSync('_tools/page.template','utf8').replace(/^\uFEFF/,'')
const locales=Object.keys(pageCopy)
const tag=l=>l==='pt'?'pt-BR':l
const file=l=>l==='ru'?'':l+'.html'
const url=l=>new URL(file(l),base).href
const alternates=locales.map(l=>'<link rel="alternate" hreflang="'+tag(l)+'" href="'+url(l)+'">').join('\n    ')
const names=['Русский','English','Español','Deutsch','Français','Português (BR)','Polski']
const links=locales.map((l,i)=>'<a href="'+(file(l)||'index.html')+'" lang="'+tag(l)+'">'+names[i]+'</a>').join(' ')
for(const l of locales){
 const [title,desc,first,second]=pageCopy[l]
 const w=phrases[l].split('|'),ru=phrases.ru.split('|')
 let html=template.replace('Завершить тренировку',w[1]).replace('Аа',l==='ru'?'Аа':'Aa').replace('lang="ru"','lang="'+tag(l)+'"')
 for(const i of [1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,27,31,32]){
 html=html.replaceAll(ru[i],w[i])
 }
 html=html.replace('<div class="tag">'+ru[0]+'</div>','<div class="tag">'+w[0]+'</div>')
 .replace('<button id="start"></button>','<button id="start">'+w[24]+'</button>')
 .replace('<div id="pause" hidden>'+w[23]+'</div>','<div id="pause" class="ready">'+w[22]+'</div>')
 .replace(/<title>.*<\/title>/,[
 '<title>'+title+' | KeyFall</title>',
 '<meta name="description" content="'+desc+'">',
 '<link rel="canonical" href="'+url(l)+'">',
 alternates,
 '<link rel="alternate" hreflang="x-default" href="'+base.href+'">',
 '<link rel="icon" href="favicon.svg" type="image/svg+xml">',
 '<meta property="og:title" content="'+title+' | KeyFall">',
 '<meta property="og:description" content="'+desc+'">',
 '<meta property="og:url" content="'+url(l)+'">',
 '<meta property="og:type" content="website">'
 ].join('\n    '))
 .replace('</main>','</main>\n    <footer><details><summary><h1>'+title+'</h1></summary><p>'+first+'</p><p>'+second+'</p></details><nav>'+links+'</nav></footer>')
 fs.writeFileSync(file(l)||'index.html',html)
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locales.map(l=>'  <url><loc>'+url(l)+'</loc></url>').join('\n')+'\n</urlset>\n')
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base.href+'sitemap.xml\n')
