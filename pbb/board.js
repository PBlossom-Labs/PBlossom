const rows = [...document.querySelectorAll('.model')]
const search = document.querySelector('input')
const best = document.querySelector('#best')
const all = document.querySelector('#all')
const lang = document.querySelector('.lang')
const other = lang.getAttribute('href')
const params = new URLSearchParams(location.search)
let showAll = params.get('view') === 'all'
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
  const leaders = rows.filter(row => expanded || row.dataset.top === 'true')
  for(const row of visible){
    const score = row.querySelector('.score').textContent
    const rank = leaders.findIndex(el => el.querySelector('.score').textContent === score) + 1
    row.querySelector('.rank').textContent = String(rank).padStart(2,'0')
  }
  const url = new URL(location.href)
  if (showAll) url.searchParams.set('view','all')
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
render()
