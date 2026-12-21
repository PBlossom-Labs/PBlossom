const tracks = [...document.querySelectorAll('[data-track]')]
const search = document.querySelector('input')
const best = document.querySelector('#best')
const all = document.querySelector('#all')
const lang = document.querySelector('.lang')
const other = lang.getAttribute('href')
const params = new URLSearchParams(location.search)
let track = tracks.find(t=>t.dataset.track===params.get('track'))?.dataset.track || 'combined'
let showAll = params.get('view') !== 'best'
search.value = params.get('q') || ''
function render(){
  for (const tab of tracks) {
    const active = tab.dataset.track === track
    tab.setAttribute('aria-pressed', String(active))
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active
  }
  const rows = [...document.querySelectorAll('.results ul:not([hidden]) .model')]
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
  if (track==='combined') url.searchParams.delete('track')
  else url.searchParams.set('track',track)
  if (!showAll) url.searchParams.set('view','best')
  else url.searchParams.delete('view')
  if (query) url.searchParams.set('q',search.value)
  else url.searchParams.delete('q')
  history.replaceState(null,'',url)
  lang.href = other + url.search + location.hash
}
// Use the animated width in CSS pixels, including fractional scores.
const svgNS = 'http://www.w3.org/2000/svg'
const traceObserver = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    const w = contentRect.width
    if (!w) continue
    const scale = Math.min(1, w / 95)
    const x = offset => w + offset * scale
    const strokes = target.firstElementChild.children
    for (let j = 0; j < strokes.length; j++) {
      const h = (j + 1) * 5
      // The first three points are collinear: zero slope and curvature at lift-off.
      // Mirrored handles carry the tangent across each join, including the dot.
      const start = j === strokes.length - 1 ? `M0 20 H${x(-95)}` : `M${x(-95)} 20`
      strokes[j].setAttribute('d', [
        start,
        `C${x(-77)} 20 ${x(-59)} 20 ${x(-43)} ${20 - .18*h}`,
        `S${x(-8)} ${20 - h} ${w} 20`,
        `C${x(5)} ${20 + .625*h} ${x(11)} 20 ${x(18)} 20`
      ].join(' '))
    }
  }
})
for (const line of document.querySelectorAll('.trace i')) {
  const svg = document.createElementNS(svgNS,'svg')
  for (let j = 0; j < 5; j++) svg.append(document.createElementNS(svgNS,'path'))
  line.append(svg)
  traceObserver.observe(line)
}

function scoreLines(){
  return [...document.querySelectorAll('.results ul:not([hidden]) .model:not([hidden]) .trace i')]
}
for (const tab of tracks) tab.onclick = () => {
  if (track===tab.dataset.track) return
  // Sample the visible width so reversing a switch continues from the current frame.
  const previous = new Map(scoreLines().map(line=>[
    line.closest('.model').dataset.model,
    100*line.getBoundingClientRect().width/line.parentElement.getBoundingClientRect().width
  ]))
  track=tab.dataset.track
  render()
  if (reduced.matches) return
  for (const line of scoreLines()){
    const from=previous.get(line.closest('.model').dataset.model)
    line.getAnimations().forEach(animation=>animation.cancel())
    if (Number.isFinite(from)) line.animate([{width:from+'%'},{width:line.style.width}],
      {duration:520,easing:'cubic-bezier(.22,.7,.2,1)'})
  }
  document.getElementById('list-'+track).animate(
    [{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],
    {duration:280,easing:'ease-out'})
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

// A single sheet of curves, with a vermilion thread along the fold.
const paths=[...document.querySelectorAll('.ribbon path')]
let x=0,y=0,tx=0,ty=0,frame=0
function draw(){
 frame=0
 x+=(tx-x)*.12
 y+=(ty-y)*.12
 const phase=reduced.matches?0:Math.sin(scrollY/Math.max(innerHeight,1)*2.6)*1.2+x*.7
 paths.forEach((path,i)=>{
  const u=i/(paths.length-1), arc=Math.sin(Math.PI*u)
  const fold=365+phase*40, lift=y*18
  const mid=118+lift+28*u-26*arc
  const dx=102-30*u,dy=138-70*u
  const d=[
   'M',8+54*u,165-93*u,
   'C',163-40*u,375-352*u,fold-dx,mid+dy,fold,mid,
   'S',572+46*u,-110+322*u,710-52*u,83+91*u
  ]
  path.setAttribute('d',d.join(' '))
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
