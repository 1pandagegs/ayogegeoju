// Site-wide motion layer. It only adds behaviour to markup that already exists, so the look stays the same.
// - Scroll reveal: sections and cards rise and fade in, staggered, as they come into view
// - Headline rise: page headings come in word by word
// - Glass tilt: cards lean toward the cursor with a soft light sheen (mouse and trackpad only)
// - Magnetic buttons: main buttons lean toward the cursor
// - Scroll progress: thin gradient line under the nav
// With "reduce motion" on, reveals are a plain fade and the cursor effects are off.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(pointer: fine)').matches

const REVEAL = [
  'main section > div[class*="rounded-[40px]"]',
  'main section > div[class*="rounded-[36px]"]',
  'main section > div[class*="rounded-[28px]"]',
  'main article',
  'main .brand-card',
  'main a.group.block',
  'main .grid > div.rounded-\\[26px\\]',
  'main .grid > div.rounded-\\[22px\\]'
].join(',')

const TILT = 'main article, main .brand-card, main a.group.block, main .grid > div.rounded-\\[26px\\]'
const MAGNETIC = 'main a.rounded-full.bg-\\[\\#0b1530\\], nav a.rounded-full.bg-\\[\\#0b1530\\]'

// ---- scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return
    const el = entry.target
    io.unobserve(el)
    el.classList.add('mx-in')
    const done = () => {
      el.classList.remove('mx-reveal', 'mx-in')
      el.style.removeProperty('--mx-delay')
    }
    const onEnd = e => { if (e.target === el) { el.removeEventListener('transitionend', onEnd); done() } }
    el.addEventListener('transitionend', onEnd)
    setTimeout(done, 1600)
  })
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

function prepareReveal(root) {
  const nodes = root.matches?.(REVEAL) ? [root] : []
  root.querySelectorAll?.(REVEAL).forEach(n => nodes.push(n))
  const perParent = new Map()
  nodes.forEach(el => {
    if (el.dataset.mxSeen) return
    el.dataset.mxSeen = '1'
    if (el.closest('.poster-wall') || el.closest('#brand-lightbox') || el.closest('.fade-up')) return
    // stagger siblings that sit in the same grid
    const parent = el.parentElement
    const i = perParent.get(parent) || 0
    perParent.set(parent, i + 1)
    el.style.setProperty('--mx-delay', `${Math.min(i, 6) * 70}ms`)
    el.classList.add('mx-reveal')
    io.observe(el)
  })
}

// ---- headline rise (plain-text headings only)
const headIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return
    headIO.unobserve(entry.target)
    entry.target.classList.add('mx-go')
  })
}, { threshold: 0.2 })

function splitHeadline(h) {
  if (h.dataset.mxSplit || h.children.length || reduce || h.classList.contains('text-gradient')) return
  const text = h.textContent.trim()
  if (!text || text.length > 90) return
  h.dataset.mxSplit = '1'
  h.setAttribute('aria-label', text)
  h.innerHTML = text.split(/\s+/).map((word, i) =>
    `<span class="mx-word" aria-hidden="true"><span style="animation-delay:${120 + i * 70}ms">${word.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`
  ).join(' ')
  h.classList.add('mx-split')
  headIO.observe(h)
}

// ---- glass tilt with light sheen
function bindTilt(el) {
  if (el.dataset.mxTilt || reduce || !finePointer) return
  if (el.closest('.poster-wall')) return
  el.dataset.mxTilt = '1'
  el.classList.add('mx-tilt')
  let raf = 0
  let rx = 0
  let ry = 0
  const max = el.offsetWidth > 520 ? 3 : 5
  el.addEventListener('pointermove', e => {
    if (el.classList.contains('mx-reveal')) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry = (px - 0.5) * max * 2
    rx = (0.5 - py) * max * 2
    el.style.setProperty('--mx-x', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--mx-y', `${(py * 100).toFixed(1)}%`)
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
    })
  })
  el.addEventListener('pointerenter', () => el.classList.add('mx-tilting'))
  el.addEventListener('pointerleave', () => {
    el.classList.remove('mx-tilting')
    el.style.transform = ''
  })
}

// ---- magnetic buttons
function bindMagnetic(el) {
  if (el.dataset.mxMag || reduce || !finePointer) return
  el.dataset.mxMag = '1'
  el.classList.add('mx-magnetic')
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    el.style.transform = `translate(${(dx * 0.18).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px)`
  })
  el.addEventListener('pointerleave', () => { el.style.transform = '' })
}

function enhance(root) {
  prepareReveal(root)
  root.querySelectorAll?.('main h1, main h2').forEach(splitHeadline)
  root.querySelectorAll?.(TILT).forEach(bindTilt)
  root.querySelectorAll?.(MAGNETIC).forEach(bindMagnetic)
}

// ---- scroll progress line
function addProgress() {
  const bar = document.createElement('div')
  bar.className = 'mx-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.appendChild(bar)
  let ticking = false
  const update = () => {
    ticking = false
    const max = document.documentElement.scrollHeight - window.innerHeight
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update) }
  }, { passive: true })
  update()
}

function start() {
  document.documentElement.classList.add('mx-on')
  if (reduce) document.documentElement.classList.add('mx-calm')
  enhance(document)
  addProgress()
  // pages that re-render (Work tabs, brand filters) get the same treatment
  const mo = new MutationObserver(records => {
    records.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1) enhance(n) }))
  })
  const main = document.querySelector('main') || document.body
  mo.observe(main, { childList: true, subtree: true })
}

// page scripts fill #app right after their imports run, so start on the next frame
if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  requestAnimationFrame(start)
}
