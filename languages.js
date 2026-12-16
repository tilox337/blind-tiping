const layouts={
 es:["º1234567890'¡","ª!\"·$%&/()=?¿","qwertyuiop`+ç","QWERTYUIOP^*Ç","asdfghjklñ´","ASDFGHJKLÑ¨","zxcvbnm,.-","ZXCVBNM;:_","<>","áéíóúü"],
 lat:["|1234567890'¿","°!\"#$%&/()=?¡","qwertyuiop´+]","QWERTYUIOP¨*}","asdfghjklñ[","ASDFGHJKLÑ{","zxcvbnm,.-","ZXCVBNM;:_","<>","áéíóúü"],
 de:["^1234567890ß´","°!\"§$%&/()=?`","qwertzuiopü+#","QWERTZUIOPÜ*'","asdfghjklöä","ASDFGHJKLÖÄ","yxcvbnm,.-","YXCVBNM;:_","<>",""],
 fr:["²&é\"'(-è_çà)=","²1234567890°+","azertyuiop^$*","AZERTYUIOP¨£µ","qsdfghjklmù","QSDFGHJKLM%","wxcvbn,;:!","WXCVBN?./§","<>","âêîôûëïü"],
 br:["'1234567890-=","\"!@#$%¨&*()_+","qwertyuiop´[ ]".replace(' ',''),"QWERTYUIOP`{}","asdfghjklç~","ASDFGHJKLÇ^","zxcvbnm,.;","ZXCVBNM<>:","\\|","áéíóúâêôãõàü"]
}
const accents={'´':'\u0301','`':'\u0300','¨':'\u0308','^':'\u0302','~':'\u0303'}
const polish={a:'ą',c:'ć',e:'ę',l:'ł',n:'ń',o:'ó',s:'ś',x:'ź',z:'ż'}
const phrases={
pl:'Trening pisania bezwzrokowego|Zakończ|Włącz dźwięk|Wycisz|Zacznij od nowa|Wynik|Celność|Pominięcia|Tempo|Pozostało|Ustawienia|Tryb ciemny|Układ klawiatury|Znaki interpunkcyjne|Cyfry|Wielkie litery|Czas treningu|Bez limitu|s|min|lub naciśnij|Spację|Naciśnij spację, aby rozpocząć|Pauza|Rozpocznij|Wznów|Czas minął|Trening zakończony|Trafienia|Błędy|Język interfejsu|Rosyjski|Angielski|Hiszpański|Niemiecki|Francuski|Portugalski',
ru:'Тренажёр слепой печати|Завершить|Включить звук|Выключить звук|Начать заново|Счёт|Точность|Пропуски|Скорость|Осталось|Настройки|Тёмная тема|Раскладка|Знаки препинания|Цифры|Заглавные буквы|Время тренировки|Без лимита|сек|мин|или нажмите|Пробел|Нажмите пробел, чтобы начать|Пауза|Начать игру|Продолжить|Время вышло|Тренировка завершена|Попадания|Ошибки|Язык интерфейса|Русская|Английская|Испанская|Немецкая|Французская|Португальская',
en:'Touch typing trainer|Finish|Enable sound|Mute sound|Restart|Score|Accuracy|Missed|Speed|Time left|Settings|Dark mode|Keyboard layout|Punctuation|Numbers|Uppercase letters|Duration|Unlimited|sec|min|or press|Space|Press Space to start|Pause|Start|Resume|Time’s up|Practice complete|Hits|Errors|Interface language|Russian|English|Spanish|German|French|Portuguese',
es:'Práctica de mecanografía|Finalizar|Activar sonido|Silenciar|Reiniciar|Puntos|Precisión|Omisiones|Velocidad|Tiempo|Ajustes|Modo oscuro|Distribución del teclado|Puntuación|Números|Mayúsculas|Duración|Sin límite|s|min|o pulsa|Espacio|Pulsa la barra espaciadora para empezar|Pausa|Empezar|Continuar|Se acabó el tiempo|Práctica finalizada|Aciertos|Errores|Idioma de la interfaz|Ruso|Inglés|Español|Alemán|Francés|Portugués',
de:'Zehnfingertraining|Beenden|Ton einschalten|Ton ausschalten|Neu starten|Punkte|Genauigkeit|Verpasst|Tempo|Restzeit|Einstellungen|Dunkler Modus|Tastaturbelegung|Satzzeichen|Ziffern|Großbuchstaben|Dauer|Unbegrenzt|Sek.|Min.|oder drücke die|Leertaste|Zum Starten die Leertaste drücken|Pause|Starten|Fortsetzen|Zeit abgelaufen|Training beendet|Treffer|Fehler|Sprache|Russisch|Englisch|Spanisch|Deutsch|Französisch|Portugiesisch',
fr:'Entraînement à la frappe|Terminer|Activer le son|Couper le son|Recommencer|Score|Précision|Manqués|Vitesse|Temps restant|Paramètres|Mode sombre|Disposition du clavier|Ponctuation|Chiffres|Majuscules|Durée|Sans limite|s|min|ou appuyez sur|Espace|Appuyez sur Espace pour commencer|Pause|Commencer|Reprendre|Temps écoulé|Entraînement terminé|Réussites|Erreurs|Langue de l’interface|Russe|Anglais|Espagnol|Allemand|Français|Portugais',
pt:'Treino de digitação|Encerrar|Ativar som|Desativar som|Reiniciar|Pontos|Precisão|Perdidos|Velocidade|Tempo|Configurações|Modo escuro|Layout do teclado|Pontuação|Números|Maiúsculas|Duração|Sem limite|s|min|ou pressione|Espaço|Pressione a barra de espaço para começar|Pausa|Começar|Continuar|Tempo esgotado|Treino concluído|Acertos|Erros|Idioma da interface|Russo|Inglês|Espanhol|Alemão|Francês|Português'
}
let words,expiredRound=false
function translate(){
 const locale=$('locale').value
 words=phrases[locale].split('|')
 document.documentElement.lang=locale==='pt'?'pt-BR':locale
 const [title,description,...help]=pageCopy[locale]
 document.title=title+' | KeyFall'
 document.querySelector('h1').textContent=title
 document.querySelectorAll('footer p').forEach((p,i)=>p.textContent=help[i])
 document.querySelectorAll('footer a').forEach(a=>a.toggleAttribute('aria-current',a.lang===document.documentElement.lang))
 const canonical=document.querySelector('link[hreflang="'+document.documentElement.lang+'"]').href
 document.querySelector('link[rel=canonical]').href=canonical
 document.querySelector('meta[name=description]').content=description
 for(const [key,value] of Object.entries({title:document.title,description,url:canonical}))document.querySelector('meta[property="og:'+key+'"]').content=value
 if(location.protocol==='file:'){
  for(const a of document.querySelectorAll('footer a'))a.href=a.lang==='ru'?'index.html':a.lang.split('-')[0]+'.html'
 }else{
 const next=new URL(locale==='ru'?'./':locale,location.href)
 if(next.pathname!==location.pathname)history.replaceState(null,'',next.pathname+location.search+location.hash)
 }
 const set=(selector,index)=>{
 const el=document.querySelector(selector)
 const node=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim())
 node.textContent=words[index]+' '
 }
 set('.tag',0);set('#finish',1)
 $('finish').title=words[1];$('reset').title=words[4]
 ;['score','accuracy','misses','speed','remaining'].forEach((id,i)=>$(id).previousSibling.textContent=words[i+5])
 ;['h2','label:has(#dark)','label[for=lang]','label:has(#punct)','label:has(#digits)','label:has(#caps)','.duration'].forEach((s,i)=>set(s,i+10))
 for(const o of $('duration').options)o.textContent=+o.value===0?words[17]:+o.value===30?'30 '+words[18]:o.value/60+' '+words[19]
 set('small',20);set('kbd',21)
 $('locale').ariaLabel=words[30]
 document.querySelector('label:has(#caps) em').textContent=locale==='ru'?'Аа':'Aa'
 const codes=['RU','US','ES','LatAm','QWERTZ DE','AZERTY FR','BR ABNT2','PL']
 words.push(({ru:'Польская',en:'Polish',de:'Polnisch',es:'Polaco',pt:'Polonês',fr:'Polonais',pl:'Polski (programisty)'})[locale])
 Array.from($('lang').options).forEach((o,i)=>o.textContent=words[[31,32,33,33,34,35,36,37][i]]+' · '+codes[i])
 soundUI()
 if(mode)renderState()
 if(mode==='finished')renderResults()
}

const pageCopy={
ru:['Тренажёр слепой печати онлайн','Тренируйте слепую печать бесплатно на восьми раскладках. Падающие буквы, подсказки для пальцев, адаптивная скорость и статистика точности.','Выберите раскладку и нажмите пробел. Успейте набрать символ до того, как он коснётся линии. Если символ повторяется, первым исчезнет нижний блок. Цвет подсказывает, каким пальцем нажать клавишу.','Начните с одних букв, затем добавьте цифры и знаки препинания. Чтобы сравнить точность, выберите одинаковую длительность для нескольких тренировок.'],
en:['Online touch typing practice','Learn touch typing for free with falling letters, color-coded finger guides and eight keyboard layouts. Practice at your own pace or try a timed round.','Choose a layout and press Space. Type each character before it reaches the line. If two characters match, the lower one disappears first. Match each key’s color to the finger guide.','Start with letters, then add numbers and punctuation. Choose the same time limit for several rounds to compare your accuracy.'],
es:['Practica mecanografía en línea','Practica gratis con letras que caen, velocidad adaptativa y una guía de dedos por colores. Elige entre el teclado español de España y el latinoamericano.','Elige la distribución y pulsa la barra espaciadora. Escribe cada carácter antes de que llegue a la línea. Si hay dos iguales, desaparece primero el de abajo. El color indica qué dedo usar.','Para escribir á, pulsa primero la tecla de acento y después la A. Añade números y signos de puntuación cuando domines las letras.'],
de:['Zehnfingersystem online üben','Übe kostenlos mit deutscher QWERTZ-Tastatur, fallenden Buchstaben und farbigen Fingerhilfen. Das Tempo passt sich an deine Treffer an.','Wähle die Tastaturbelegung und drücke die Leertaste. Tippe jedes Zeichen, bevor es die Linie erreicht. Bei gleichen Zeichen verschwindet zuerst das untere. Die Farbe zeigt dir den passenden Finger.','Beginne mit Buchstaben und nimm später Ziffern und Satzzeichen dazu. Vergleiche deine Genauigkeit in mehreren gleich langen Runden.'],
fr:['Entraînement à la frappe au clavier','Apprenez à taper sans regarder le clavier avec des lettres qui tombent, un guide des doigts en couleur et une vitesse adaptative. Clavier AZERTY français inclus.','Choisissez la disposition et appuyez sur Espace. Tapez chaque caractère avant qu’il atteigne la ligne. Si deux caractères sont identiques, celui du bas disparaît en premier. La couleur indique le doigt à utiliser.','Sur le clavier AZERTY français, maintenez Maj pour saisir les chiffres. Comparez votre précision sur plusieurs séances de même durée.'],
pt:['Treino de digitação online','Pratique digitação grátis com o teclado brasileiro ABNT2, letras em queda e um guia de dedos por cores. A velocidade se adapta ao seu ritmo.','Escolha o layout e pressione a barra de espaço. Digite cada caractere antes que ele alcance a linha. Se houver dois iguais, o de baixo desaparece primeiro. A cor indica qual dedo usar.','Para digitar ã, pressione a tecla do til e depois A. Adicione números e pontuação quando estiver confortável com as letras.'],
pl:['Nauka pisania bezwzrokowego online','Ćwicz za darmo na polskiej klawiaturze programisty. Spadające litery, kolorowe wskazówki dla palców i tempo dostosowane do Twoich wyników.','Wybierz układ i naciśnij spację. Wpisz znak, zanim dotrze do linii. Gdy widzisz dwa takie same znaki, najpierw znika dolny. Kolor podpowiada, którego palca użyć.','Przytrzymaj prawy Alt, aby powiększyć polskie znaki na klawiaturze. Użyj AltGr + X dla ź oraz AltGr + Z dla ż.']
}
if(typeof module!=="undefined")module.exports={phrases,pageCopy}
