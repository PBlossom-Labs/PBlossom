const rows = [...document.querySelectorAll('.model')]
const search = document.querySelector('input')
const best = document.querySelector('#best')
const all = document.querySelector('#all')
const lang = document.querySelector('.lang')
const other = lang.getAttribute('href')
const params = new URLSearchParams(location.search)
let showAll = params.get('view') !== 'best'
search.value = params.get('q') || ''
function render(){
  const query = search.value.trim().toLowerCase()
  const expanded = showAll || !!query
  best.setAttribute('aria-pressed', String(!expanded))
  all.setAttribute('aria-pressed', String(expanded))
  const visible = rows.filter(row => {
    row.hidden = (!expanded && row.dataset.top !== 'true') || !row.dataset.search.toLowerCase().includes(query)
    return !row.hidden
  })
  document.querySelector('#empty').hidden = visible.length > 0
  const url = new URL(location.href)
  if (!showAll) url.searchParams.set('view','best')
  else url.searchParams.delete('view')
  if (query) url.searchParams.set('q',search.value)
  else url.searchParams.delete('q')
  history.replaceState(null,'',url)
  lang.href = other + url.search + location.hash
  refreshPages()
}
best.onclick = () => {showAll=false;search.value='';render()}
all.onclick = () => {showAll=true;search.value='';render()}
search.oninput = render
window.addEventListener('hashchange',render)

const finder = document.querySelector('.find')
const lookup = document.querySelector('#lookup')
function showSearch(open){
  lookup.hidden = !open
  refreshPages()
  finder.setAttribute('aria-expanded',String(open))
  if (!open && search.value) {
    search.value = ''
    render()
  }
}
finder.onclick = () => {
  showSearch(lookup.hidden)
  if (!lookup.hidden) search.focus()
}
search.onkeydown = event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    showSearch(false)
    finder.focus()
  }
}
for (const tab of [best,all]) tab.addEventListener('click',()=>showSearch(false))

const list=document.querySelector('ul')
const mast=document.querySelector('.mast')
const dialog=document.querySelector('dialog')
const note=document.querySelector('.note')
const footer=document.querySelector('footer')
const pager=document.querySelector('.pager')
const prev=document.querySelector('#prev'),next=document.querySelector('#next')
const count=pager.querySelector('output')
const pageLayout=matchMedia("(min-height:540px)")
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const root=document.documentElement
const initialPage=Number(location.hash.match(/^#page-(\d+)$/)?.[1]||1)-1
let page=0,starts=[],offsets=[]
function updatePage(){
 if(!offsets.length)return
 page=offsets.reduce((best,v,i)=>Math.abs(scrollY-v)<Math.abs(scrollY-offsets[best])?i:best,0)
 prev.disabled=page===0
 next.disabled=page===offsets.length-1
 const label=[page+1,offsets.length].map(n=>String(n).padStart(2,'0')).join(' / ')
 if(count.textContent!==label)count.textContent=label
 const hash=page?'#page-'+(page+1):''
 lang.href=other+location.search+hash
 if(location.hash!==hash&&(!location.hash||location.hash.startsWith('#page-')))
  history.replaceState(null,'',location.pathname+location.search+hash)
}
function go(index,animate=true){
 if(!offsets.length)return
 const top=offsets[Math.max(0,Math.min(index,offsets.length-1))]
 if(animate)return turns.jump(top)
 window.scrollTo({top,behavior:"instant"})
 updatePage()
}
function refreshPages(keep=false){
 turns.cancel()
 const anchor=keep?starts[page]:null
 const active=rows.filter(row=>!row.hidden)
 const paged=pageLayout.matches && lookup.hidden && active.length>0
 root.classList.toggle('paged',paged)
 offsets=[]
 if(!paged){
  lang.href=other+location.search
  if(location.hash.startsWith("#page-"))history.replaceState(null,"",location.pathname+location.search)
  if(dialog.open)dialog.close()
  if(dialog.contains(note)){pager.after(note);document.body.append(footer)}
  if(!keep&&scrollY)window.scrollTo({top:0,behavior:'instant'})
  return
 }
 if(!dialog.contains(note))dialog.append(note,footer)
 const header=mast.getBoundingClientRect().height
 const base=pager.getBoundingClientRect().height
 const room=innerHeight-header-base
 const size=Math.max(74,parseFloat(getComputedStyle(root).fontSize)*4.8)
 let per=Math.max(1,Math.min(6,Math.floor(room/size)))
 const pages=Math.max(1,Math.ceil(active.length/per))
 if(pages>1)per=Math.ceil(active.length/pages)
 root.style.setProperty('--mast',header+'px')
 root.style.setProperty('--base',base+'px')
 list.style.setProperty('--row',room/per+'px')
 list.style.setProperty('--pad','0px')
 active.forEach((row,i)=>row.classList.toggle('snap',i%per===0))
 starts=active.filter((_,i)=>i%per===0)
 offsets=starts.map(row=>row.getBoundingClientRect().top+scrollY-header)
 if(active.some(row=>row.offsetHeight>Math.ceil(room/per))){
  // Large type or wrapped names need unconstrained document scrolling.
  root.classList.remove("paged")
  pager.after(note)
  document.body.append(footer)
  offsets=[]
  return
 }
 const missing=room+offsets.at(-1)-list.getBoundingClientRect().height
 if(missing>0)list.style.setProperty('--pad',missing+'px')
 pager.querySelector('div').hidden=pages===1
 go(Math.floor(Math.max(0,active.indexOf(anchor))/per),false)
}
prev.onclick=()=>go(page-1)
next.onclick=()=>go(page+1)
document.querySelector('#methods').onclick=()=>dialog.showModal()
dialog.addEventListener('click',e=>{if(e.clientY<dialog.getBoundingClientRect().top)dialog.close()})
let turnY=null
const turns=installTurns(list,()=>offsets,y=>{turnY=y;if(pathsReady)requestDraw()},updatePage)
let pathsReady=false
lookup.hidden=!search.value
finder.setAttribute("aria-expanded",String(!lookup.hidden))
render()
if(pageLayout.matches)go(initialPage,false)
window.addEventListener('resize',()=>refreshPages(true))
document.fonts.ready.then(()=>refreshPages(true))

// Follow the four strands from the introduction's PBB chapter.
const paths=[...document.querySelectorAll('.ribbon path')]
let x=0,y=0,tx=0,ty=0,frame=0
function draw(){
 frame=0
 x+=(tx-x)*.12
 y+=(ty-y)*.12
 const phase=reduced.matches?0:Math.sin((turnY??scrollY)/Math.max(innerHeight,1)*2.6)*1.2+x*.7
 paths.forEach((path,i)=>{
  const band=Math.floor(i/7)-1.5,f=i%7/6-.5
  let d=''
  for(let k=0;k<=64;k++){
   const s=k/64,span=Math.sin(Math.PI*s)
   const bend=Math.sin(2*Math.PI*s+phase)
   const v=198+.67*(band*(101-90*span*span)+span*(124*bend+band*73*Math.cos(Math.PI*s+phase*.5)+y*32)+f*(20+68*span*span))
   d+=(k?'L':'M')+(684*s)+' '+v.toFixed(2)
  }
  path.setAttribute('d',d)
 })
 if(Math.abs(tx-x)+Math.abs(ty-y)>.002)requestDraw()
}
function requestDraw(){if(!frame&&!reduced.matches)frame=requestAnimationFrame(draw)}
window.addEventListener('scroll',()=>{updatePage();requestDraw()},{passive:true})
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 tx=2*e.clientX/innerWidth-1
 ty=2*e.clientY/innerHeight-1
 requestDraw()
})
document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;requestDraw()})
pathsReady=true
draw()
