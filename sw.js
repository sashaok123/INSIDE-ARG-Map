/* Every request goes to the network first. The copy on this device answers only when the network does not, so a new release is never hidden by an old page. saved.js fills the copy. */
const HOME = new URL('./', location.href).href
const folder = new URL(location.href).searchParams.get('large')

async function copyOf(request) {
  const { origin, pathname } = new URL(request.url), page = request.mode === 'navigate'
  if (page && ![HOME, `${HOME}index.html`].includes(origin + pathname)) return undefined
  return caches.match(page ? HOME : request.url)
}

addEventListener('install', () => skipWaiting())
addEventListener('activate', (event) => event.waitUntil(clients.claim()))
addEventListener('fetch', (event) => {
  const { request } = event
  const large = folder && request.url.startsWith(location.origin + folder)
  if (request.method !== 'GET' || !(request.url.startsWith(HOME) || large) || request.headers.has('range')) return
  const network = request.mode === 'navigate' ? fetch(request, { cache: 'no-cache' }) : fetch(request)
  event.respondWith(network.then(async (answer) => {
    if (large && !answer.ok) return (await copyOf(request)) || answer
    return answer
  }, async (problem) => {
    const copy = await copyOf(request)
    if (copy) return copy
    throw problem
  }))
})
