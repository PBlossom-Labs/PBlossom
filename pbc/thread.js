// One strand per character. The five-bit value sets its bend at the fold.
const thread = document.querySelector('#thread')
const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const characters = [...document.querySelector('code').textContent]
const strands = characters.map(char => {
  const path = document.createElementNS(thread.namespaceURI, 'path')
  thread.append(path)
  return {path, value: alphabet.indexOf(char) / 31}
})
function draw(shift) {
  strands.forEach(({path, value}, index) => {
    const u = index / (strands.length - 1)
    const y = 78 + (u - .5) * 2
    const x = 450 + shift + (value - .5) * 22
    const rise = 202 * (u - .5) + 39
    path.setAttribute('d', `M6 ${y} C232 ${y} ${x-168} ${78-rise} ${x} 78 S686 ${156-y} 894 ${156-y}`)
  })
}
const still = matchMedia('(prefers-reduced-motion: reduce)')
let frame
function update(){
  frame = 0
  draw(still.matches ? 0 : Math.min(scrollY * .17, 96))
}
window.addEventListener('scroll', () => {
  if (!frame && !still.matches && scrollY < innerHeight) frame = requestAnimationFrame(update)
}, {passive:true})
still.addEventListener('change', update)
update()
