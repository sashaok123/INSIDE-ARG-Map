/* A file whose address names its version never changes: the copy on this device answers at once. Pictures answer from the copy too, and the network looks after them once in every release. The page itself always comes from the network first, so a new release is never hidden by an old page. saved.js keeps the page and clears what no release needs. */
const HOME = new URL('./', location.href).href
const folder = new URL(location.href).searchParams.get('large')
const FIXED = 'fixed 1', PICTURES = 'pictures 1', MARK = `${HOME}since`
const MOST = { [FIXED]: 900, [PICTURES]: 2400 }
const VERSIONED = /^(?:(?:js|css|start)\/[^?]*-[\w]{8}\.\w+$|data\/.+\.gz\?v=)/, SHOWN = /^(?:media|start|fonts|share)\/.+\.(?:avif|webp|png|jpe?g|svg|woff2)$|^mark[\w-]*\.(?:svg|png|avif)$|^css\/[\w-]+\.css$/
const looked = new Set(), writes = { [FIXED]: 0, [PICTURES]: 0 }
let since = null

const sinceWhen = () => (since ??= caches.match(MARK).then(async (row) => (row ? Number((await row.text()).split(' ')[0]) : 0)).catch(() => 0))

async function trim(name) {
  const box = await caches.open(name), keys = await box.keys()
  for (const key of keys.slice(0, Math.max(0, keys.length - MOST[name]))) await box.delete(key)
}

async function keep(name, request, answer) {
  if (answer.status !== 200 || answer.type === 'opaque') return
  try {
    await (await caches.open(name)).put(request.url, answer)
    if (++writes[name] % 60 === 0) await trim(name)
  } catch {}
}

const fromCopy = (request) => caches.match(request.url, { ignoreVary: true })

async function fixed(event) {
  const copy = await fromCopy(event.request)
  if (copy) return copy
  const answer = await fetch(event.request)
  event.waitUntil(keep(FIXED, event.request, answer.clone()))
  return answer
}

async function shown(event) {
  const { request } = event, copy = await fromCopy(request)
  if (!copy) {
    const answer = await fetch(request)
    event.waitUntil(keep(PICTURES, request, answer.clone()))
    return answer
  }
  if (!looked.has(request.url)) {
    looked.add(request.url)
    event.waitUntil((async () => {
      if (Date.parse(copy.headers.get('date') || 0) > await sinceWhen()) return
      const answer = await fetch(request.url, { cache: 'no-cache', priority: 'low' }).catch(() => null)
      if (answer) await keep(PICTURES, request, answer)
    })())
  }
  return copy
}

async function direct({ request }, large) {
  const page = request.mode === 'navigate'
  try {
    const answer = await fetch(request, page ? { cache: 'no-cache' } : undefined)
    return large && !answer.ok ? (await fromCopy(request)) || answer : answer
  } catch (problem) {
    const { origin, pathname } = new URL(request.url)
    const copy = page ? [HOME, `${HOME}index.html`].includes(origin + pathname) && await caches.match(HOME) : await fromCopy(request)
    if (copy) return copy
    throw problem
  }
}

addEventListener('install', () => skipWaiting())
addEventListener('activate', (event) => event.waitUntil(clients.claim()))
addEventListener('message', ({ data }) => data === 'release' && (since = null, looked.clear()))
addEventListener('fetch', (event) => {
  const { request } = event, large = folder && request.url.startsWith(location.origin + folder), own = request.url.startsWith(HOME)
  if (request.method !== 'GET' || !(own || large) || request.headers.has('range')) return
  const name = own ? request.url.slice(HOME.length) : ''
  if (request.cache === 'no-store' || request.cache === 'reload') return
  event.respondWith(own && VERSIONED.test(name) ? fixed(event) : large || SHOWN.test(name) ? shown(event) : direct(event, large))
})
