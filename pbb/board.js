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
}
best.onclick = () => {showAll=false;search.value='';render()}
all.onclick = () => {showAll=true;search.value='';render()}
search.oninput = render
window.addEventListener('hashchange',render)

const finder = document.querySelector('.find')
const lookup = document.querySelector('#lookup')
function showSearch(open){
  lookup.hidden = !open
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

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
lookup.hidden=!search.value
finder.setAttribute("aria-expanded",String(!lookup.hidden))
render()

// Follow the four strands from the introduction's PBB chapter.
const paths=[...document.querySelectorAll('.ribbon path')]
let x=0,y=0,tx=0,ty=0,frame=0
function draw(){
 frame=0
 x+=(tx-x)*.12
 y+=(ty-y)*.12
 const phase=reduced.matches?0:Math.sin(scrollY/Math.max(innerHeight,1)*2.6)*1.2+x*.7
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
window.addEventListener('scroll',requestDraw,{passive:true})
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 tx=2*e.clientX/innerWidth-1
 ty=2*e.clientY/innerHeight-1
 requestDraw()
})
document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;requestDraw()})
draw()
