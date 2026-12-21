// One gesture selects one stop. Only swap the text while it is transparent.
window.installTurns = function(content, stops, paint, settle){
 // Native snap would scroll the viewport when the gesture translates the text.
 document.documentElement.style.scrollSnapType="none"
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0, position=null, destination, startY, startX, travel=0
 const enabled=()=>!document.querySelector('dialog[open],header.expanded') &&
   (window.visualViewport?.scale??1)===1 && stops().length>1
 function cancel(){
  cancelAnimationFrame(frame)
  frame=0
  position=null
  content.style.removeProperty('opacity')
  content.style.removeProperty('translate')
  paint(null)
 }
 function jump(top){
  if(frame?destination===top:Math.abs(scrollY-top)<1)return
  const from=position??scrollY, opacity=Number(getComputedStyle(content).opacity)
  cancelAnimationFrame(frame)
  destination=top
  const begin=performance.now(),dir=Math.sign(top-from)
  const duration=Math.abs(top-from)>innerHeight*1.25?720:540
  const initialShift=parseFloat(getComputedStyle(content).translate.split(' ')[1])||0
  paint(top,0,true)
  let swapped=false
  function tick(now){
   const t=reduced.matches?1:Math.min(1,Math.max(0,now-begin)/duration)
   position=from+(top-from)*(.5-.5*Math.cos(Math.PI*t))
   const before=t<.4
   if(!before&&!swapped){
    swapped=true
    window.scrollTo({top,behavior:'instant'})
    settle(top)
   }
   const fade=before?t/.4:(t-.4)/.6
   const alpha=before?opacity*(1-fade*fade):1-(1-fade)**3
   const shift=before?initialShift*(1-fade)-dir*16*fade*fade:dir*22*(1-alpha)
   content.style.opacity=alpha
   content.style.translate='0 '+shift+'px'
   paint(top,t)
   if(t<1)frame=requestAnimationFrame(tick)
   else cancel()
  }
  frame=requestAnimationFrame(tick)
 }
 function step(dir){
  const points=stops(), y=frame?destination:scrollY
  const next=dir>0?points.find(n=>n>y+2):points.findLast(n=>n<y-2)
  if(next!=null)jump(next)
 }
 let last=0,total=0,locked=false
 window.addEventListener('wheel',e=>{
  if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||!enabled())return
  e.preventDefault()
  const now=performance.now()
  if(now-last>175||total*e.deltaY<0){total=0;locked=false}
  last=now
  total+=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?innerHeight:1)
  if(!locked&&Math.abs(total)>=58){locked=true;step(Math.sign(total))}
 },{passive:false})
 window.addEventListener('touchstart',e=>{
  travel=0
  startY=null
  if(e.touches.length!==1||!enabled())return
  startY=e.touches[0].clientY
  startX=e.touches[0].clientX
 },{passive:true})
 window.addEventListener('touchmove',e=>{
  if(e.touches.length!==1){startY=null;return}
  if(startY==null)return
  const dy=startY-e.touches[0].clientY
  if(Math.abs(dy)<Math.abs(startX-e.touches[0].clientX)){travel=0;return}
  if(e.cancelable)e.preventDefault()
  travel=dy
  if(!frame&&!reduced.matches)content.style.translate='0 '+(-8*Math.tanh(dy/80))+'px'
 },{passive:false})
 function release(){
  if(!frame&&content.style.translate){
   if(!reduced.matches)content.animate([{translate:content.style.translate},{translate:'0 0'}],{duration:190,easing:'ease-out'})
   content.style.removeProperty('translate')
  }
  startY=null
 }
 window.addEventListener('touchcancel',release)
 window.addEventListener('touchend',()=>{
  if(startY!=null&&Math.abs(travel)>=Math.min(72,innerHeight*.1)&&enabled())step(Math.sign(travel))
  release()
 })
 window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,button,textarea,select')||!enabled())return
  const dir={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,' ':e.shiftKey?-1:1}[e.key]
  if(dir){e.preventDefault();if(!e.repeat)step(dir)}
 })
 window.addEventListener('resize',cancel)
 window.addEventListener('pagehide',cancel)
 return {jump,cancel}
}
