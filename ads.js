// Public AdSense IDs only. Leave blank until the site is approved.
;(()=>{
 const client=''
 const slots={guide:'',results:''}
 if(!/^ca-pub-\d{16}$/.test(client)||location.protocol==='file:')return
 const script=document.createElement('script')
 script.async=true
 script.crossOrigin='anonymous'
 script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client
 script.onload=()=>{
  function request(name){
   const host=document.getElementById('ad-'+name)
   if(!/^\d+$/.test(slots[name])||host.childElementCount)return
   const ad=document.createElement('ins')
   ad.className='adsbygoogle'
   ad.style.display='block'
   Object.assign(ad.dataset,{adClient:client,adSlot:slots[name],adFormat:'horizontal',fullWidthResponsive:'true'})
   if(name==='results'){
    const width=host.parentElement.clientWidth-32
    if(width<320)return
    delete ad.dataset.adFormat
    delete ad.dataset.fullWidthResponsive
    ad.style.width=width>=728?'728px':'320px'
    ad.style.height=width>=728?'90px':'50px'
   }
   const release=()=>{clearTimeout(timer);observer.disconnect();ad.remove()}
   const observer=new MutationObserver(()=>{
    if(ad.dataset.adStatus==='unfilled')release()
    if(ad.dataset.adStatus==='filled'||ad.dataset.adStatus==='unfill-optimized')clearTimeout(timer)
   })
   const timer=setTimeout(release,15000)
   observer.observe(ad,{attributes:true,attributeFilter:['data-ad-status']})
   host.append(ad)
   try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{release()}
  }
  request('guide')
  const results=document.getElementById('results')
  const watch=new MutationObserver(showResults)
  function showResults(){
   if(results.hidden)return
   watch.disconnect()
   request('results')
  }
  watch.observe(results,{attributes:true,attributeFilter:['hidden']})
  showResults()
 }
 document.head.append(script)
})()
