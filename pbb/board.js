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
render()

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
showSearch(!!search.value)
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
