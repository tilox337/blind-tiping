function landscape(){
 const el=document.querySelector('canvas'),g=el.getContext('2d')
 const w=el.width=Math.round(el.clientWidth/2.5),h=el.height=Math.round(el.clientHeight/2.5)
 let seed=127
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const day=document.body.classList.contains('light')
 let grad=g.createLinearGradient(0,0,0,h)
 ;(day?['#7198df','#92c6ee','#f5c5ce','#ffdcac']:['#101630','#1b2050','#413478','#a05eaa']).forEach((c,i)=>grad.addColorStop([0,.47,.77,1][i],c))
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 function rect(x,y,a,b,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),a,b)}
 for(let i=0;i<(day?0:w*h/340);i++){
 let x=rnd()*w,y=rnd()*h*.82
 rect(x,y,1,1,['#706ca5','#bcb7ee','#464a82'][i%3])
 if(i%15===0){rect(x-1,y,3,1,'#a69bdb');rect(x,y-1,1,3,'#dad9ff')}
 }
 for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++)
 if(x*x+y*y<=98&&(day||(x-4)**2+(y+4)**2>79))rect(w*.887+x,h*.147+y,1,1,'#fff2c6')
 for(let i=0;i<26;i++){
 let x=rnd()*w,y=(.49+rnd()*.35)*h
 for(let j=0;j<4;j++)rect(x+rnd()*17,y+j,Math.floor(rnd()*24),1,'#ce96ef20')
 }
 function ridge(points,color,shade,trees){
 let noise=0
 for(let x=0;x<w;x++){
 let t=x/w*(points.length-1),k=Math.floor(t)
 noise=noise*.8+rnd()*2-1
 let y=Math.floor(h*(points[k]+(points[k+1]-points[k])*(t-k))+noise)
 rect(x,y,1,h,color)
 if(points[k]>points[k+1])rect(x,y,1,Math.floor((1-(t-k))*7+rnd()*3),shade)
 if(trees&&rnd()<.29){
 let s=Math.floor((rnd()*.7+.3)*trees*(.42+Math.abs(x/w-.5)*1.5))
 for(let i=0;i<s;i++){let a=Math.floor(i*.115+(i%5)*.38);rect(x-a,y-s+i,2*a+1,2,color)}
 }
 }}
 ridge([.72,.59,.7,.76,.69,.79,.72,.61,.71,.56,.67],'#493e88','#66549e',0)
 ridge([.64,.73,.68,.77,.84,.78,.85,.77,.7,.78,.65],'#302e69','#3e3579',0)
 ridge([.76,.81,.87,.91,.85,.89,.83,.76],'#222354','#222354',13)
 ridge([.83,.9,.98,.95,.97,.94,.87,.82],'#111731','#111731',29)
}
new ResizeObserver(landscape).observe(document.querySelector('#sky'))

