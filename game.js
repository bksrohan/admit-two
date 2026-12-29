const $ = (id) => document.getElementById(id),
  dialog = document.querySelector('dialog')
const icons = {
  star: 'M12 2l3.1 6.4 7 .9-5.1 5 1.3 7L12 18l-6.3 3.3 1.3-7-5.1-5 7-.9Z',
  reshuffle:
    'M3 6H6Q9 6 12 12T18 18H21M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M18 3L21 6L18 9M18 15L21 18L18 21',
  fab: 'M9 18V6L20 3V15M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  bacon:
    'M9 8L15 5M9 16L15 19M6 9V15M18 7V17M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 20a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  stats: 'M4 20V10H8V20ZM10 20V4H14V20ZM16 20V13H20V20Z',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.1',
  calendar:
    'M3 6Q3 4 5 4H19Q21 4 21 6V19Q21 21 19 21H5Q3 21 3 19ZM7 2V6M17 2V6M3 10H21M8 15H9M14 15H15',
  dice: 'M3 6Q3 3 6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18ZM7 7h.6M16 7h.6M12 12h.6M7 17h.6M16 17h.6',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  list: 'M4 6h.5M4 12h.5M4 18h.5M9 6h12M9 12h12M9 18h12',
  undo: 'M9 5L3 11L9 17M3 11H14Q21 11 21 19',
  bulb: 'M9 17C9 13 5 14 5 9a7 7 0 1 1 14 0c0 5-4 4-4 8ZM10 21H14',
  flag: 'M5 22V4Q9 1 13 4T21 4V15Q17 18 13 15T5 15',
}
document
  .querySelectorAll('[data-icon]')
  .forEach((el) =>
    el.insertAdjacentHTML(
      'afterbegin',
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
        icons[el.dataset.icon] +
        '"/></svg>',
    ),
  )
const titles = [...Object.keys(films), ...series.keys()]
const graph = new Map()
for (const title of titles)
  addCast(title, series.get(title) || [{ cast: films[title] }])
function addCast(title, episodes) {
  for (const { cast } of episodes) {
    const shared = series.has(title) ? null : new Set(cast)
    for (const actor of cast) {
      if (!graph.has(actor)) graph.set(actor, new Map())
      const work = graph.get(actor)
      if (shared) {
        work.set(title, shared)
        continue
      }
      if (!work.has(title)) work.set(title, new Set())
      for (const other of cast) if (other !== actor) work.get(title).add(other)
    }
  }
}
const actors = [...graph.keys()]
function reached(v, to) {
  return to === band ? beatles.includes(v) : v === to
}
function neighbors(node, previous) {
  return graph.has(node)
    ? [...graph.get(node).keys()]
    : [...(graph.get(previous)?.get(node) || [])]
}
// Search by co-star. Retain alternative paths when a different set of
// multi-episode shows remains available, since a show cannot be reused.
const multi = [...series.keys()].filter((t) => series.get(t).length > 1)
const bits = new Map(multi.map((t, i) => [t, 1n << BigInt(i)]))
function path(from, to, blocked = []) {
  if (!graph.has(to) && to !== band) return []
  const excluded = new Set(blocked),
    queue = [],
    seen = new Map()
  function visit(route, mask) {
    const actor = route.at(-1)
    const prior = seen.get(actor) || []
    if (prior.some((m) => (m & mask) === m)) return
    prior.push(mask)
    seen.set(actor, prior)
    queue.push({ route, mask })
  }
  if (graph.has(from)) visit([from], 0n)
  else
    for (const actor of neighbors(from, blocked.at(-2))) {
      if (excluded.has(actor)) continue
      if (reached(actor, to)) return [from, actor]
      visit([from, actor], 0n)
    }
  for (const { route, mask } of queue) {
    const actor = route.at(-1)
    if (reached(actor, to)) return route
    for (const [title, cast] of graph.get(actor)) {
      if (excluded.has(title) || route.includes(title)) continue
      const nextMask = mask | (bits.get(title) || 0n)
      for (const other of cast) {
        if (other === actor || excluded.has(other) || route.includes(other))
          continue
        if (reached(other, to)) return [...route, title, other]
        visit([...route, title, other], nextMask)
      }
    }
  }
  return []
}
const date = new Date(),
  day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
  )
const pairs = stars.flatMap((a) =>
  stars.filter((b) => a !== b && path(a, b).length > 3).map((b) => [a, b]),
)
function fresh([a, b]) {
  return { moves: [a], target: b, hints: 0 }
}
// V1.12. Daily stays on its original schedule. The other modes share
// recent players so changing tabs or refreshing doesn't reset the rotation.
const rotationPool = actors.filter((n) => graph.get(n).size >= 3)
function rememberStars(...names) {
  const recent = new Set(db.recentStars || [])
  for (const name of names) {
    if (!rotationPool.includes(name)) continue
    recent.delete(name)
    recent.add(name)
  }
  db.recentStars = [...recent].slice(-60)
}
function candidates(...previous) {
  rememberStars(...previous)
  const blocked = new Set([
    ...previous,
    ...db.daily.moves.slice(0, 1),
    db.daily.target,
    db.free?.moves[0],
    db.free?.target,
    db.fab?.moves[0],
    db.bacon?.moves[0],
  ])
  const allowed = rotationPool.filter((n) => !blocked.has(n))
  const unseen = allowed.filter((n) => !db.recentStars.includes(n))
  // Randomize new names first. Only use older names if no new route works.
  for (let i = unseen.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[unseen[i], unseen[j]] = [unseen[j], unseen[i]]
  }
  return [...unseen, ...db.recentStars.filter((n) => allowed.includes(n))]
}
function random(previous) {
  const choices = candidates(previous.moves[0], previous.target)
  for (const a of choices) {
    for (const b of choices) {
      if (a === b || path(a, b).length <= 3) continue
      rememberStars(a, b)
      return fresh([a, b])
    }
  }
  return previous
}
function challenge(target, previous) {
  for (const a of candidates(previous)) {
    if (reached(a, target)) continue
    const route = path(a, target)
    if (route.length >= 3 && route.length <= 13) {
      rememberStars(a)
      return fresh([a, target])
    }
  }
  return fresh([previous, target])
}
const modes = ['daily', 'free', 'fab', 'bacon']
let db = { wins: 0, total: 0, best: 0, mode: 'daily' }
try {
  Object.assign(db, JSON.parse(localStorage.reelRelay1 || '{}'))
} catch {}
// Earlier versions counted two picks per completed co-star connection.
if (!db.actorLinks) {
  db.best = Math.floor(db.best / 2)
  db.actorLinks = true
}
if (db.day !== day) {
  db.day = day
  db.daily = fresh(
    pairs[
      ((((day - 20815) * 37) % pairs.length) + pairs.length) % pairs.length
    ],
  )
}
rememberStars(db.daily.moves[0], db.daily.target)
db.free ??= random(db.daily)
db.fab ??= challenge(band)
db.bacon ??= challenge(bacon)
let options,
  g,
  tip,
  pool,
  valid,
  showing = false
function save() {
  try {
    localStorage.reelRelay1 = JSON.stringify(db)
  } catch {}
}
const q = $('query'),
  msg = $('message'),
  res = $('results')
function mediaType(name) {
  return series.has(name) ? 'TV' : Object.hasOwn(films, name) ? 'Movie' : ''
}
function showChain(container, moves) {
  container.replaceChildren()
  for (const [i, move] of moves.entries()) {
    const chip = document.createElement('span')
    chip.textContent = move
    const type = mediaType(move)
    if (type) {
      if (type === 'TV') chip.className = 'tv'
      const ep = series
        .get(move)
        ?.find(
          (e) => e.cast.includes(moves[i - 1]) && e.cast.includes(moves[i + 1]),
        )
      const label = document.createElement('small')
      label.textContent = ep ? 'TV · ' + ep.episode : type
      chip.append(label)
    }
    container.append(chip)
  }
}
function linkCount(moves) {
  return Math.floor((moves.length - 1) / 2)
}
function starPairMode() {
  return db.mode === 'daily' || db.mode === 'free'
}
function routeLength(moves) {
  const count = linkCount(moves)
  return count + ' connection' + (count === 1 ? '' : 's')
}
// Also complete rounds saved while waiting for the final co-star.
function finishSharedTitle() {
  if (g.end || g.moves.length % 2 !== 0) return
  const cast = neighbors(g.moves.at(-1), g.moves.at(-2))
  const finish = cast.find((actor) => reached(actor, g.target))
  if (!finish) return
  g.moves.push(finish)
  g.end = 'won'
  db.wins++
  db.total++
  const length = linkCount(g.moves)
  if (!db.best || length < db.best) db.best = length
}
function render() {
  window.liveReset?.()
  options = null
  g = db[db.mode]
  finishSharedTitle()
  save()
  for (const id of modes) $(id).setAttribute('aria-pressed', db.mode === id)
  const fab = db.mode === 'fab',
    kevin = db.mode === 'bacon'
  $('firstTag').textContent = starPairMode() ? 'STAR 1' : 'START'
  $('lastTag').textContent = starPairMode() ? 'STAR 2' : 'FINISH'
  document.querySelector('main').className = fab
    ? 'special'
    : kevin
      ? 'special kevin'
      : ''
  $('title').textContent = fab
    ? 'Fab Four Connections'
    : kevin
      ? 'Six Degrees of Kevin Bacon'
      : db.mode === 'daily'
        ? 'Daily'
        : 'Free Play'
  $('goal').textContent = fab
    ? 'Any Beatle in six connections or fewer.'
    : kevin
      ? 'Six connections or fewer.'
      : ''
  const cur = g.moves.at(-1),
    movie = graph.has(cur),
    end = !!g.end
  document.querySelectorAll('.card').forEach((card, i) => {
    const name = i ? g.target : g.moves[0]
    card.querySelector('.name').textContent = name
    const face = card.querySelector('.face')
    const preset = i === 1 && (fab || kevin) ? db.mode : ''
    if (face.dataset.name === name && face.dataset.preset === preset) return
    face.dataset.name = name
    face.dataset.preset = preset
    face.replaceChildren()
    const slot = document.createElement('span')
    slot.textContent = name
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
    face.append(slot)
    if (preset) {
      slot.className = 'fixedPhoto'
      const img = new Image()
      img.alt = ''
      img.onload = () => slot.replaceChildren(img)
      img.src = 'legends.webp'
      return
    }
    slot.className = 'portrait'
    slot.dataset.star = name
    window.loadStarPhoto?.(slot)
  })
  const picks = g.moves.length - 1
  $('count').textContent = routeLength(g.moves).replace(' ', '\n')
  showChain($('route'), picks ? g.moves : [])
  $('route').scrollTop = $('route').scrollHeight
  const won = g.end === 'won'
  $('burst').replaceChildren()
  $('promptText').className = won ? 'stamp' : ''
  const best = won ? path(g.moves[0], g.target) : []
  const compare = won && best.length > 0 && best.length < g.moves.length
  $('mine').hidden = !compare
  $('mine').textContent = compare ? 'Your route · ' + routeLength(g.moves) : ''
  $('comparison').hidden = !compare
  $('bestLabel').textContent = compare
    ? 'Shortest known route · ' + routeLength(best)
    : ''
  showChain($('bestRoute'), compare ? best : [])
  tip = end ? [] : path(cur, g.target, g.moves)
  const overLimit = (fab || kevin) && picks + tip.length - 1 > 12
  if (overLimit) tip = []
  pool = movie ? titles : actors
  valid = neighbors(cur, g.moves.at(-2)).filter((a) => !g.moves.includes(a))
  $('promptText').textContent = end
    ? g.end === 'won'
      ? 'Connected!'
      : 'Shortest known route'
    : !picks
      ? 'Connect ' + cur + ' to ' + g.target + '.'
      : movie
        ? 'Pick a movie or show with ' + cur + '.'
        : 'Pick a co-star from ' + cur + '.'
  q.value = ''
  q.placeholder = movie ? 'Movie or TV…' : 'Search actors…'
  showing = false
  res.replaceChildren()
  const hintCount = g.hints + ' hint' + (g.hints === 1 ? '' : 's') + ' used'
  msg.textContent = end
    ? won
      ? compare
        ? hintCount
        : 'Shortest known route · ' + hintCount
      : db.mode === 'daily'
        ? 'New Daily tomorrow.'
        : ''
    : overLimit
      ? 'Over six connections. Try Undo.'
      : tip.length
        ? ''
        : 'No known route. Try Undo.'
  for (const sel of ['.search', '.actions'])
    document.querySelector(sel).style.display = end ? 'none' : 'flex'
  $('undo').disabled = !picks
  $('hint').disabled = $('choices').disabled = q.disabled = !tip.length
  if (window.convexURL && !end && (starPairMode() || picks < 12))
    q.disabled = false
  $('next').hidden = !end
  $('custom').hidden = db.mode === 'daily'
  $('custom').lastChild.textContent =
    fab || kevin ? 'Choose start' : 'Choose stars'
  $('reshuffle').hidden = end || db.mode === 'daily'
  $('next').textContent = db.mode === 'daily' ? 'Try Free Play' : 'Play again'
}
function pick(v) {
  if (g.end) return
  if (!valid.includes(v)) {
    msg.textContent = series.has(g.moves.at(-1))
      ? 'No shared episode. Try another co-star.'
      : 'Credit not found. Try Connections.'
    return
  }
  const before = linkCount(g.moves)
  g.moves.push(v)
  q.blur()
  render()
  if (linkCount(g.moves) > before) celebrateLink()
}
function celebrateLink() {
  const stamp = $('promptText')
  if (
    !stamp.animate ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  if (!g.end) {
    $('count').animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.1)' },
        { transform: 'scale(1)' },
      ],
      300,
    )
    return
  }
  stamp.scrollIntoView({ block: 'nearest' })
  stamp.animate(
    [
      { transform: 'rotate(-11deg) scale(1.22)', opacity: 0 },
      { transform: 'rotate(-3deg) scale(.93)', opacity: 1, offset: 0.48 },
      { transform: 'rotate(-3deg) scale(1.04)', offset: 0.72 },
      { transform: 'rotate(-3deg) scale(1)' },
    ],
    { duration: 400, easing: 'ease-out' },
  )
  const burst = $('burst')
  const colors = ['#e8ac21', '#00846b', '#e56742', '#7655ac', 'var(--accent)']
  for (let i = 0; i < 32; i++) {
    const piece = document.createElement('i')
    const side = i % 2 ? 1 : -1
    piece.style.left = side < 0 ? '20%' : '80%'
    piece.style.background = colors[i % colors.length]
    burst.append(piece)
    const dx = side * (Math.random() * 140 - 90),
      height = 75 + Math.random() * 125
    const frames = Array.from({ length: 17 }, (_, j) => {
      const t = j / 16
      const y = -4 * height * t * (1 - t) + 55 * t
      return {
        transform:
          'translate(' +
          dx * t +
          'px,' +
          y +
          'px) rotate(' +
          side * 540 * t +
          'deg)',
        opacity: Math.min(1, t * 12, (1 - t) * 4),
      }
    })
    piece.animate(frames, {
      duration: 850 + Math.random() * 430,
      delay: 120 + Math.random() * 90,
      fill: 'backwards',
    }).onfinish = () => piece.remove()
  }
}
function list(items) {
  res.scrollTop = 0
  requestAnimationFrame(() => {
    if (res.childElementCount) q.scrollIntoView({ block: 'nearest' })
  })
  res.replaceChildren()
  if (!items.length) {
    res.innerHTML = '<p>No match. Try Connections.</p>'
    return
  }
  for (const v of items) {
    const b = document.createElement('button')
    b.textContent = v
    const type = mediaType(v)
    if (type) {
      const badge = document.createElement('span')
      badge.className = type === 'TV' ? 'tvBadge' : 'movieBadge'
      badge.textContent = type
      b.append(badge)
    }
    b.onclick = () => pick(v)
    res.append(b)
  }
}
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')
q.oninput = () => {
  showing = false
  msg.textContent = ''
  const str = norm(q.value)
  if (!str) return res.replaceChildren()
  list(
    pool
      .filter((v) => norm(v).includes(str) && !g.moves.includes(v))
      .sort(
        (a, b) =>
          norm(a).indexOf(str) - norm(b).indexOf(str) || a.localeCompare(b),
      )
      .slice(0, 24),
  )
}
q.onkeydown = (e) => {
  if (e.key === 'Enter') res.querySelector('button')?.click()
  if (e.key === 'Escape') res.replaceChildren()
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
$('choices').onclick = () => {
  q.value = ''
  msg.textContent = ''
  if (showing) {
    showing = false
    return res.replaceChildren()
  }
  showing = true
  const other = shuffle(
    pool.filter((v) => !valid.includes(v) && !g.moves.includes(v)),
  ).slice(0, 3)
  options ??= shuffle([tip[1], ...other])
  list(options)
}
$('undo').onclick = () => {
  g.moves.pop()
  render()
}
$('hint').onclick = () => {
  if (g.hinted !== g.moves.join('|')) g.hints++
  g.hinted = g.moves.join('|')
  save()
  msg.textContent = ''
  q.value = ''
  showing = false
  list([tip[1]])
}
function modal(title, body) {
  $('content').innerHTML = '<h2>' + title + '</h2>' + body
  dialog.showModal()
}
$('help').onclick = () =>
  modal(
    'How to play',
    `<div class="guide">
<ol><li>Pick a movie or show with the first star.</li>
<li>Pick a co-star and repeat. The last connection is automatic.</li></ol>
<div class="chain" aria-label="One connection"><span>Ryan Gosling</span><span>Barbie<small>Movie</small></span><span>Margot Robbie</span></div>
<details><summary>Rules</summary>
<p>One shared movie or TV episode counts as one connection. Acting credits only, including cameos and voice roles.</p>
<p>Find the shortest route without repeating actors or titles.</p></details>
<details><summary>Game modes</summary>
<p><b>Daily</b> · Two new stars to connect daily</p>
<p><b>Free Play</b> · Random or custom pairs</p>
<p><b>Fab Four</b> · Reach any of The Beatles in six connections or fewer</p>
<p><b>Bacon</b> · Reach Kevin Bacon in six connections or fewer</p></details>
<details><summary>Controls</summary>
<p><b>Connections</b> · Show four choices</p>
<p><b>Hint</b> · Reveal the next step</p>
<p><b>Undo</b> · Remove the last pick</p>
<p><b>Reshuffle</b> · New round, same stats</p>
<p><b>Give up</b> · End the round and reveal the solution</p></details>
<details><summary>Data &amp; photos</summary><img src="tmdb.svg" width="80" alt="TMDB"><p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p><p>Routes use the credits loaded on this device.</p>
<p>From <a href="https://www.themoviedb.org/">TMDB</a></p></details></div>`,
  )
$('stats').onclick = () =>
  modal(
    'Your stats',
    '<p>Games finished <b>' +
      db.total +
      '</b></p><p>Pairs connected <b>' +
      db.wins +
      '</b></p><p>Fewest connections <b>' +
      (db.best || '—') +
      '</b></p>',
  )
$('quit').onclick = () => {
  modal(
    'Give up this round?',
    '<p>End the round and reveal the solution?</p><button onclick="dialog.close()">Keep playing</button> <button class=primary id=reveal>Show solution</button>',
  )
  $('reveal').onclick = () => {
    g.moves = path(g.moves[0], g.target)
    g.end = 'lost'
    db.total++
    dialog.close()
    render()
  }
}
for (const id of modes)
  $(id).onclick = () => {
    db.mode = id
    render()
  }
function newRound() {
  if (db.mode === 'daily') {
    if (db.free.end) db.free = random(db.free)
    db.mode = 'free'
  } else if (db.mode === 'free') db.free = random(g)
  else db[db.mode] = challenge(g.target, g.moves[0])
  render()
  window.scrollTo(0, 0)
}
$('next').onclick = newRound
$('reshuffle').onclick = () => {
  if (db.mode === 'daily' || g.end) return
  if (g.moves.length === 1) return newRound()
  modal(
    'Reshuffle this round?',
    '<p>Clear this chain? Stats stay the same.</p><button onclick="dialog.close()">Keep playing</button><button class=primary id=confirmShuffle>Reshuffle</button>',
  )
  $('confirmShuffle').onclick = () => {
    dialog.close()
    newRound()
  }
}
$('custom').onclick = () => {
  if (db.mode === 'daily') return
  const free = db.mode === 'free'
  const field = (id, label) =>
    '<label>' +
    label +
    '<input type=search autocomplete=off id="' +
    id +
    '" placeholder="Search actors…"></label><div class=matches id="' +
    id +
    'List"></div>'
  modal(
    free ? 'Choose stars' : 'Choose start',
    `<div class=choose>
 ${field('first', free ? 'Star 1' : 'Starting star')}
 ${free ? field('last', 'Star 2') : '<p>Finish with <b>' + g.target + '</b></p>'}
 <p id=feedback role=status></p>
 ${g.moves.length > 1 && !g.end ? '<p>Starting a new round replaces your current chain.</p>' : ''}
 <button class=primary disabled id=begin>Start round</button></div>`,
  )
  const ids = free ? ['first', 'last'] : ['first']
  const find = (id) =>
    actors.find((a) => a === $(id).value) ||
    actors.find((a) => norm(a) === norm($(id).value))
  function check() {
    const a = find('first'),
      b = free ? find('last') : g.target
    let error = ''
    if (a && b) {
      if (reached(a, b)) error = 'Choose a different starting star.'
      else {
        const route = path(a, b)
        if (!route.length || (!free && route.length > 13))
          error = 'No playable route. Try another star.'
      }
    }
    $('feedback').textContent = error
    $('begin').disabled = !a || !b || !!error
    return [a, b]
  }
  for (const id of ids) {
    const input = $(id),
      box = $(id + 'List')
    function suggest() {
      for (const key of ids) $(key + 'List').replaceChildren()
      const str = norm(input.value)
      check()
      const results = actors
        .filter((a) => norm(a).includes(str) && (free || !reached(a, g.target)))
        .sort(
          (a, b) =>
            norm(a).indexOf(str) - norm(b).indexOf(str) || a.localeCompare(b),
        )
      if (!results.length) box.textContent = 'No matching star in this catalog.'
      for (const name of results.slice(0, 40)) {
        const btn = document.createElement('button')
        btn.textContent = name
        btn.onclick = () => {
          input.value = name
          box.replaceChildren()
          check()
        }
        box.append(btn)
      }
    }
    input.onfocus = input.oninput = suggest
    window.liveStars?.(input, box, suggest, check)
    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        box.querySelector('button')?.click()
      }
    }
  }
  $('begin').onclick = () => {
    const pair = check()
    if ($('begin').disabled) return
    rememberStars(g.moves[0], g.target, ...pair)
    db[db.mode] = fresh(pair)
    dialog.close()
    render()
    window.scrollTo(0, 0)
  }
}
render()
