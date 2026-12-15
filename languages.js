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
 document.title='KeyFall — '+words[0]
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

