// Only the public Convex deployment URL is available to this script.
if (window.convexURL)
  (() => {
    const cache = new Map(),
      records = new Map(),
      names = new Map(),
      ids = new Map()
    const storage = 'admitTwoCredits1'
    let revision = 0,
      timer,
      starRevision = 0
    async function lookup(args) {
      const key = JSON.stringify(args)
      if (cache.has(key)) return cache.get(key)
      const response = await fetch(window.convexURL + '/api/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: 'catalog:lookup', format: 'json', args }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw Error()
      const data = await response.json()
      if (data.status !== 'success' || data.value?.error) throw Error()
      if (cache.size >= 60) cache.delete(cache.keys().next().value)
      cache.set(key, data.value)
      return data.value
    }
    // Only cache validated TMDB profile paths.
    const profiles = new Map()
    const photoKey = 'admitTwoPhotos1',
      savedPhotos = new Map(),
      fetching = new Map()
    const profile = (path) =>
      typeof path === 'string' && /^\/[\w.-]+$/.test(path)
    const tmdbPhoto = (path, size = 'w185') =>
      'https://image.tmdb.org/t/p/' + size + path
    try {
      for (const [name, p] of JSON.parse(
        localStorage.getItem(photoKey) || '[]',
      )) {
        if (profile(p.photo) && Number.isSafeInteger(p.id))
          savedPhotos.set(name, p)
      }
    } catch {}
    function rememberPhoto(name, p, save = false) {
      if (
        !profile(p?.photo) ||
        !name ||
        (ids.has(name) && ids.get(name) !== p.id)
      )
        return
      profiles.set(name, { id: p.id, photo: p.photo })
      if (save) {
        savedPhotos.delete(name)
        savedPhotos.set(name, { id: p.id, photo: p.photo })
        if (savedPhotos.size > 250)
          savedPhotos.delete(savedPhotos.keys().next().value)
        try {
          localStorage.setItem(photoKey, JSON.stringify([...savedPhotos]))
        } catch {}
      }
    }
    async function resolvePhoto(name) {
      const id = ids.get(name)
      const key = id || name
      if (fetching.has(key)) return fetching.get(key)
      const query = id ? name.replace(/ \(\d+\)$/, '') : name
      const task = lookup({ kind: 'people', query })
        .then((rows) => {
          const matches = rows.filter((p) =>
            id ? p.id === id : norm(p.name) === norm(name),
          )
          if (matches.length === 1) {
            rememberPhoto(name, matches[0], true)
            return matches[0].photo
          }
        })
        .catch(() => {})
        .finally(() => fetching.delete(key))
      fetching.set(key, task)
      return task
    }
    function cachedPath(name) {
      const p = profiles.get(name)
      if (p && (!ids.has(name) || ids.get(name) === p.id)) return p.photo
    }
    function cachedURL(name) {
      const path = cachedPath(name)
      return path ? tmdbPhoto(path) : ''
    }
    async function loadStarPhoto(slot) {
      const name = slot.dataset.star
      const path = cachedPath(name) || (await resolvePhoto(name))
      if (!profile(path)) return
      for (const size of ['w185', 'h632', 'original']) {
        if (!slot.isConnected) return
        const img = new Image()
        img.alt = ''
        img.src = tmdbPhoto(path, size)
        try {
          await img.decode()
        } catch {
          continue
        }
        if (slot.isConnected) slot.replaceChildren(img)
        return
      }
    }
    function identify(p) {
      if (names.has(p.id)) {
        const n = names.get(p.id)
        rememberPhoto(n, p)
        return n
      }
      const existing = actors.find((n) => norm(n) === norm(p.name))
      let n = existing || p.name
      if (
        (ids.has(n) && ids.get(n) !== p.id) ||
        titles.includes(n) ||
        n === band
      )
        n = p.name + ' (' + p.id + ')'
      names.set(p.id, n)
      ids.set(n, p.id)
      rememberPhoto(n, p)
      return n
    }
    function saveCredits() {
      try {
        localStorage.setItem(
          storage,
          JSON.stringify({ works: [...records.values()], people: [...names] }),
        )
      } catch {
        msg.textContent =
          'Storage full. New credits will last for this session.'
      }
    }
    function ingest(work, focus = []) {
      const tv = work.type === 'tv'
      const key = work.type + work.id + (tv ? '/' + work.episode : '')
      let title =
        records.get(key)?.title ||
        work.title ||
        work.name + (work.year ? ' (' + work.year + ')' : '')
      const related = [...records.values()].find(
        (w) => w.type === work.type && w.id === work.id,
      )
      if (related) title = related.title
      else if (titles.includes(title) || graph.has(title) || title === band)
        title += ' · ' + work.type + ' ' + work.id
      const include = new Set(focus)
      const cast = work.cast.filter(
        (p, i) =>
          i < 28 ||
          include.has(p.id) ||
          ids.has(p.name) ||
          graph.has(p.name) ||
          names.has(p.id),
      )
      const people = [...new Set(cast.map(identify))]
      if (people.length < 2) return
      if (!titles.includes(title)) titles.push(title)
      for (const name of people) if (!graph.has(name)) actors.push(name)
      const row = { cast: people, episode: work.episode }
      if (tv) {
        if (!series.has(title)) {
          series.set(title, [])
          bits.set(title, 1n << BigInt(bits.size))
        }
        const group = series.get(title)
        const index = group.findIndex((r) => r.episode === row.episode)
        if (index < 0) group.push(row)
        else group[index] = row
      } else films[title] = people
      addCast(title, [row])
      records.set(key, { ...work, title, cast })
      return title
    }
    try {
      const saved = JSON.parse(localStorage.getItem(storage))
      if (saved) {
        for (const [id, n] of saved.people) {
          names.set(id, n)
          ids.set(n, id)
        }
        for (const work of saved.works) ingest(work)
        document.querySelectorAll('.face').forEach((f) => delete f.dataset.name)
        render()
      }
    } catch {}
    for (const [name, p] of savedPhotos) rememberPhoto(name, p)
    window.loadStarPhoto = loadStarPhoto
    const fillMissing = () =>
      document.querySelectorAll('.portrait').forEach((slot) => {
        if (!slot.querySelector('img')) loadStarPhoto(slot)
      })
    fillMissing()
    window.addEventListener('online', fillMissing)
    function option(box, text, action, badge) {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = text
      if (badge) {
        const span = document.createElement('span')
        span.className = badge === 'TV' ? 'tvBadge' : 'movieBadge'
        span.textContent = badge
        b.append(span)
      }
      b.onclick = action
      box.append(b)
      b.dataset.live = '1'
      return b
    }
    // 1.10 — rank within a single list, leaving the original buttons usable offline.
    function rank(box, query) {
      const str = norm(query)
      function score(b) {
        const text = norm(b.dataset.label || b.firstChild.textContent)
        return text === str
          ? 0
          : text.startsWith(str)
            ? 1
            : text.includes(str)
              ? 2
              : 3
      }
      const rows = [...box.querySelectorAll('button')]
      rows.sort(
        (a, b) =>
          score(a) - score(b) ||
          Number(!!b.dataset.live) - Number(!!a.dataset.live),
      )
      box.replaceChildren(...rows)
    }
    function avatar(button, src, label) {
      button.dataset.label = label
      const holder = document.createElement('span')
      holder.style.cssText =
        'flex:0 0 34px;height:34px;border-radius:50%;background:#fff0ba;display:grid;place-items:center;overflow:hidden;font-size:13px'
      holder.setAttribute('aria-hidden', 'true')
      const initials = () => {
        holder.textContent = label
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join('')
      }
      if (src) {
        const img = new Image()
        img.alt = ''
        img.loading = 'lazy'
        img.style.cssText =
          'width:34px;height:34px;object-fit:cover;object-position:center 28%'
        img.onerror = () => {
          if (img.src.startsWith('https://image.tmdb.org/t/p/w185/')) {
            img.src = img.src.replace('/w185/', '/h632/')
          } else initials()
        }
        img.src = src
        holder.append(img)
      } else initials()
      button.prepend(holder)
      button.style.gap = '10px'
    }
    function localFaces(box) {
      for (const b of box.querySelectorAll('button')) {
        const n = b.textContent
        b.dataset.local = n
        avatar(b, cachedURL(n), n)
      }
    }
    function mergeWorks(found, query, rev) {
      const key = (w) => w.type + ':' + w.id
      const group = (type, name) => type + ':' + norm(name)
      const works = [...new Map(found.map((w) => [key(w), w])).values()]
      const byTitle = new Map([...records.values()].map((w) => [w.title, w]))
      const used = new Set(
        g.moves
          .map((t) => byTitle.get(t))
          .filter(Boolean)
          .map(key),
      )
      const locals = [...res.querySelectorAll('button')]
      const groups = new Set(works.map((w) => group(w.type, w.name)))
      const all = new Set(works.map(key))
      for (const b of locals) {
        const title = b.firstChild.textContent
        const type = series.has(title) ? 'tv' : 'movie'
        const saved = byTitle.get(title)
        if (saved ? all.has(key(saved)) : groups.has(group(type, title)))
          b.remove()
      }
      for (const w of works) {
        if (used.has(key(w)) || g.moves.includes(w.name)) continue
        const text = w.name + (w.year ? ' (' + w.year + ')' : '')
        const b = option(
          res,
          text,
          () => chooseWork(w, rev),
          w.type === 'tv' ? 'TV' : 'Movie',
        )
        b.dataset.label = w.name
      }
      rank(res, query)
      if (!res.childElementCount) list([])
    }
    window.liveReset = () => {
      revision++
      clearTimeout(timer)
    }
    const local = q.oninput
    q.oninput = () => {
      window.liveReset()
      local()
      if (!graph.has(g.moves.at(-1))) localFaces(res)
      const query = q.value.trim(),
        rev = revision
      if (query.length < 2 || query.length > 90 || !graph.has(g.moves.at(-1)))
        return
      if (!res.querySelector('button')) res.textContent = 'Searching…'
      timer = setTimeout(async () => {
        try {
          const found = await lookup({ kind: 'works', query })
          if (rev !== revision) return
          mergeWorks(found, query, rev)
        } catch {
          if (rev === revision && !res.querySelector('button')) list([])
          if (rev === revision)
            msg.textContent = 'Live search unavailable. Using saved credits.'
        }
      }, 350)
    }
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.liveReset()
    })
    for (const id of ['choices', 'hint', 'quit', 'custom'])
      $(id).addEventListener('click', window.liveReset, true)
    async function chooseWork(work, rev) {
      if (rev !== revision) return
      if (work.type === 'tv') {
        modal(
          'Which episode?',
          `<form id="episodeForm"><label>Season <input required type="number" min="1" value="1" id="season"></label><label>Episode <input required type="number" min="1" value="1" id="episode"></label><button class="primary">Check cast</button></form>`,
        )
        $('episodeForm').onsubmit = (e) => {
          e.preventDefault()
          const season = Number($('season').value),
            episode = Number($('episode').value)
          dialog.close()
          checkWork(
            { ...work, episode: 'S' + season + ' E' + episode },
            { kind: 'episode', id: work.id, season, episode },
            rev,
          )
        }
      } else checkWork(work, { kind: 'movie', id: work.id }, rev)
    }
    async function checkWork(work, args, rev) {
      const current = g.moves.at(-1)
      msg.textContent = 'Checking cast…'
      try {
        const result = await lookup(args)
        if (rev !== revision) return
        const actor = result.cast.find((p) =>
          ids.has(current)
            ? ids.get(current) === p.id
            : norm(current) === norm(p.name),
        )
        if (!actor) {
          msg.textContent = 'No acting credit found for ' + current + '.'
          return
        }
        const title = ingest({ ...work, cast: result.cast }, [
          actor.id,
          ...result.cast.map((p) => p.id),
        ])
        if (!title) {
          msg.textContent = 'No co-stars found.'
          return
        }
        if (g.moves.includes(title) || g.moves.includes(work.name)) {
          msg.textContent = 'Already used. Try another title.'
          return
        }
        saveCredits()
        valid = neighbors(current).filter((n) => !g.moves.includes(n))
        pick(title)
      } catch {
        if (rev === revision)
          msg.textContent = 'Could not verify that cast. Try again.'
      }
    }
    window.liveStars = (input, box, suggest, check) => {
      const update = () => {
        suggest()
        localFaces(box)
        const query = input.value.trim(),
          rev = ++starRevision
        if (query.length < 2 || query.length > 90) return
        if (!box.childElementCount) box.textContent = 'Searching…'
        setTimeout(async () => {
          const active = () =>
            dialog.open &&
            input.isConnected &&
            rev === starRevision &&
            input.value.trim() === query
          if (!active()) return
          try {
            const found = await lookup({ kind: 'people', query })
            if (!active()) return
            const people = [
              ...new Map(found.map((p) => [p.id, p])).values(),
            ].filter((p) => db.mode === 'free' || !reached(p.name, g.target))
            const groups = new Map()
            for (const p of people) {
              const k = norm(p.name)
              if (!groups.has(k)) groups.set(k, [])
              groups.get(k).push(p)
            }
            const liveIds = new Set(people.map((p) => p.id))
            const remaining = new Set()
            for (const b of box.querySelectorAll('button')) {
              const n = b.dataset.local
              const id = ids.get(n)
              const key = norm(id ? n.replace(/ \(\d+\)$/, '') : n)
              if (id ? liveIds.has(id) : groups.has(key)) b.remove()
              else remaining.add(key)
            }
            for (const p of people) {
              const group = groups.get(norm(p.name))
              const same = group.length > 1 || remaining.has(norm(p.name))
              const detail =
                p.known && group.filter((q) => q.known === p.known).length === 1
                  ? p.known
                  : '#' + p.id
              const label = p.name + (same ? ' · ' + detail : '')
              const b = option(box, label, async () => {
                if (!active()) return
                const fallback =
                  names.get(p.id) ||
                  (!same && actors.find((n) => norm(n) === norm(p.name)))
                box.textContent = 'Loading credits…'
                try {
                  const works = await lookup({ kind: 'person', id: p.id })
                  if (!active()) return
                  // Reserve the local name for the most relevant matching ID.
                  if (
                    same &&
                    group[0].id !== p.id &&
                    graph.has(p.name) &&
                    !ids.has(p.name)
                  )
                    identify(group[0])
                  const n = identify(p)
                  rememberPhoto(n, p, true)
                  document
                    .querySelectorAll('.face')
                    .forEach((f) => delete f.dataset.name)
                  for (const work of works) ingest(work, [p.id])
                  if (!graph.has(n)) {
                    box.textContent =
                      'No playable movie credits. Try another star.'
                    return
                  }
                  saveCredits()
                  input.value = n
                  box.replaceChildren()
                  check()
                } catch {
                  if (!active()) return
                  if (fallback && graph.has(fallback)) {
                    rememberPhoto(fallback, p, true)
                    input.value = fallback
                    box.replaceChildren()
                    check()
                  } else box.textContent = 'Could not load credits. Try again.'
                }
              })
              avatar(
                b,
                /^\/[\w.-]+$/.test(p.photo)
                  ? 'https://image.tmdb.org/t/p/w185' + p.photo
                  : cachedURL(names.get(p.id) || p.name),
                p.name,
              )
            }
            rank(box, query)
            if (!box.childElementCount) box.textContent = 'No matching stars.'
          } catch {
            if (active() && !box.childElementCount)
              box.textContent = 'No saved matches.'
            if (active())
              $('feedback').textContent =
                'Live search unavailable. Using saved stars.'
          }
        }, 350)
      }
      input.onfocus = input.oninput = update
    }
  })()
