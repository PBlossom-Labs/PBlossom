(() => {
  const { search, hash } = window.location
  if (document.documentElement.dataset.page === 'compute') {
    window.location.replace(`https://pblossom.art/compute.html${search}${hash}`)
    return
  }

  const params = new URLSearchParams(search)
  if (['pbc', 'qr', 's'].some(key => params.has(key))) {
    window.location.replace(`https://pblossom.art/${search}${hash}`)
  }
})()
