// 3D poster wall: cards sit on the inside of a sphere with the camera in the middle.
// Drag to explore (it wraps forever), tap a card to bring it forward while the rest fade back.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  CanvasTexture,
  Vector3,
  LinearMipmapLinearFilter,
  LinearFilter
} from 'three'

const vertexShader = /* glsl */ `
  uniform vec2 uCenter;
  uniform float uR;
  uniform float uLift;
  uniform float uDim;
  uniform float uHover;
  uniform vec2 uVel;
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;

  vec3 sphere(vec2 p, float r) {
    float theta = p.x / uR;
    float phi = p.y / uR;
    return vec3(sin(theta) * cos(phi), sin(phi), -cos(theta) * cos(phi)) * r;
  }

  void main() {
    vUv = uv;
    vec2 local = position.xy;

    // paper bend: the card bows a little as the wall moves, and breathes slightly at rest
    float bowX = sin(uv.x * 3.14159);
    float bowY = sin(uv.y * 3.14159);
    float bend = bowX * uVel.x * 0.55 + bowY * uVel.y * 0.55;
    bend += bowX * bowY * sin(uTime * 0.9 + uPhase) * 0.035;

    float r = uR - bend - uHover * 0.35 + uDim * 1.4;
    vec3 onWall = sphere(uCenter + local, r);

    // lifted: a flat card facing the camera, pulled forward along its own direction
    float theta = uCenter.x / uR;
    float phi = uCenter.y / uR;
    vec3 dir = vec3(sin(theta) * cos(phi), sin(phi), -cos(theta) * cos(phi));
    vec3 right = vec3(cos(theta), 0.0, sin(theta));
    vec3 up = cross(right, dir);
    vec3 flatPos = dir * (uR * 0.42) + right * local.x + up * local.y;

    float t = smoothstep(0.0, 1.0, uLift);
    vec3 pos = mix(onWall, flatPos, t);
    gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uLoaded;
  uniform float uImgAspect;
  uniform float uCardAspect;
  uniform float uFade;
  uniform float uDim;
  uniform float uHover;
  uniform vec3 uHaze;
  varying vec2 vUv;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // card space: height 1, width = aspect
    vec2 p = (vUv - 0.5) * vec2(uCardAspect, 1.0);
    vec2 half_ = vec2(uCardAspect, 1.0) * 0.5;

    float outer = roundedBox(p, half_, 0.075);
    float aa = fwidth(outer) * 1.2;
    float shape = 1.0 - smoothstep(-aa, aa, outer);
    if (shape <= 0.001) discard;

    // thin white frame like the site's glass cards
    float inset = 0.028;
    float inner = roundedBox(p, half_ - inset, 0.055);
    float imgMask = 1.0 - smoothstep(-aa, aa, inner);

    // object-fit: cover
    vec2 uv = vUv;
    if (uImgAspect > uCardAspect) {
      uv.x = (uv.x - 0.5) * (uCardAspect / uImgAspect) + 0.5;
    } else {
      uv.y = (uv.y - 0.5) * (uImgAspect / uCardAspect) + 0.5;
    }
    vec3 img = texture2D(uTex, uv).rgb;
    vec3 placeholder = vec3(0.91, 0.93, 0.97);
    img = mix(placeholder, img, uLoaded);

    vec3 frame = vec3(1.0);
    vec3 col = mix(frame, img, imgMask);
    col = mix(col, col * 1.04, uHover);

    // fade into the blue-purple haze toward the edges and when another card is picked
    float fade = uFade * (1.0 - uDim * 0.8);
    col = mix(uHaze, col, clamp(0.35 + fade * 0.65, 0.0, 1.0));
    float alpha = shape * fade;
    gl_FragColor = vec4(col, alpha);
  }
`

import { prefersReducedMotion } from './poster-wall-support.js'
export { supportsPosterWall } from './poster-wall-support.js'

const textureCache = new Map()

// The wall draws cards at most 560 px wide, so it loads small copies from /assets/wall/
// (made from the same images) instead of the full-size covers. Falls back to the original.
function thumbFor(url) {
  const file = String(url).split('?')[0].split('/').pop()
  let base = file.replace(/\.(webp|png|jpe?g)$/i, '')
  if (import.meta.env.PROD) base = base.replace(/-[A-Za-z0-9_-]{8}$/, '')
  return `/assets/wall/${base}.webp`
}

// Load a few images at a time, so the cards people see first are not stuck behind the rest.
const MAX_LOADS = 6
let activeLoads = 0
const loadQueue = []
function runQueue() {
  while (activeLoads < MAX_LOADS && loadQueue.length) {
    const job = loadQueue.shift()
    activeLoads++
    job().finally(() => { activeLoads--; runQueue() })
  }
}
function fetchImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function loadTexture(url, maxSide) {
  if (textureCache.has(url)) return textureCache.get(url)
  const promise = new Promise((resolve, reject) => {
    loadQueue.push(() => fetchImage(thumbFor(url)).catch(() => fetchImage(url)).then(img => {
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight))
      const w = Math.max(2, Math.round(img.naturalWidth * scale))
      const h = Math.max(2, Math.round(img.naturalHeight * scale))
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      canvas.getContext('2d').drawImage(img, 0, 0, w, h)
      const tex = new CanvasTexture(canvas)
      tex.minFilter = LinearMipmapLinearFilter
      tex.magFilter = LinearFilter
      tex.generateMipmaps = true
      resolve({ tex, aspect: w / h })
    }).catch(reject))
    runQueue()
  })
  textureCache.set(url, promise)
  return promise
}

const mod = (a, n) => ((a % n) + n) % n
const lerp = (a, b, t) => a + (b - a) * t

/**
 * @param {HTMLElement} host  element that receives the canvas (positioned, with a height)
 * @param {Array<{image:string,title:string,label?:string}>} items
 * @param {{cardAspect?:number, onSelect?:(item:any)=>void, caption?:HTMLElement}} options
 */
export function createPosterWall(host, items, options = {}) {
  const cardAspect = options.cardAspect || 1.5
  const calm = prefersReducedMotion()
  const isCoarse = window.matchMedia('(pointer: coarse)').matches
  const R = 6
  const cardH = options.cardHeight || (cardAspect >= 1 ? 1.05 : 1.3)
  const cardW = cardH * cardAspect
  const gap = Math.min(0.42, cardH * 0.32)
  const cellW = cardW + gap
  const cellH = cardH + gap

  const renderer = new WebGLRenderer({ antialias: !isCoarse, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 1.75))
  renderer.setClearColor(0x000000, 0)
  const canvas = renderer.domElement
  canvas.className = 'poster-wall-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  host.prepend(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(isCoarse ? 58 : 52, 1, 0.1, 50)
  camera.position.set(0, 0, 0)
  camera.lookAt(0, 0, -1)

  const geometry = new PlaneGeometry(cardW, cardH, 14, 14)
  const shared = {
    uR: { value: R },
    uVel: { value: { x: 0, y: 0 } },
    uTime: { value: 0 },
    uHaze: { value: new Vector3(0.86, 0.88, 0.98) },
    uCardAspect: { value: cardAspect }
  }

  let list = items.slice()
  let cols = 0
  let rows = 0
  let cells = [] // { mesh, col, row, item, cx, cy, lift, dim, hover }
  let halfW = 4
  let halfH = 3

  const offset = { x: 0, y: 0 }
  const vel = { x: 0, y: 0 }
  let selected = null
  let hovered = null
  let focusTween = null
  let lastInteraction = performance.now()

  function itemFor(col, row) {
    if (!list.length) return null
    return list[mod(col + row * cols + row * Math.ceil(cols / 3), list.length)]
  }

  function makeMaterial(phase) {
    return new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        ...shared,
        uCenter: { value: { x: 0, y: 0 } },
        uLift: { value: 0 },
        uDim: { value: 0 },
        uHover: { value: 0 },
        uFade: { value: 1 },
        uPhase: { value: phase },
        uTex: { value: null },
        uLoaded: { value: 0 },
        uImgAspect: { value: cardAspect }
      }
    })
  }

  function assignTexture(cell) {
    const mat = cell.mesh.material
    mat.uniforms.uLoaded.value = 0
    cell.loaded = 0
    if (!cell.item) return
    const url = cell.item.image
    loadTexture(url, isCoarse ? 400 : 560)
      .then(({ tex, aspect }) => {
        if (cell.item?.image !== url) return
        mat.uniforms.uTex.value = tex
        mat.uniforms.uImgAspect.value = aspect
        cell.loadedTarget = 1
      })
      .catch(() => {})
  }

  function buildGrid() {
    const needCols = Math.max(6, Math.ceil((2 * halfW + 2 * cellW) / cellW))
    const needRows = Math.max(4, Math.ceil((2 * halfH + 2 * cellH) / cellH))
    // keep the wrapped wall inside about 140 degrees so it never meets itself
    const newCols = Math.min(needCols, Math.floor((2 * R * 2.4) / cellW))
    const newRows = Math.min(needRows, Math.floor((2 * R * 1.2) / cellH))
    if (newCols === cols && newRows === rows && cells.length) return

    cells.forEach(c => { scene.remove(c.mesh); c.mesh.material.dispose() })
    cells = []
    cols = newCols
    rows = newRows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mesh = new Mesh(geometry, makeMaterial(Math.random() * 6.28))
        mesh.frustumCulled = false
        scene.add(mesh)
        const cell = { mesh, col: c, row: r, item: itemFor(c, r), cx: 0, cy: 0, lift: 0, dim: 0, hover: 0, loaded: 0, loadedTarget: 0 }
        cells.push(cell)
      }
    }
    // load the middle of the wall first, then work outwards
    const midC = (cols - 1) / 2, midR = (rows - 1) / 2
    cells.slice().sort((a, b) => Math.hypot(a.col - midC, (a.row - midR) * 1.4) - Math.hypot(b.col - midC, (b.row - midR) * 1.4)).forEach(assignTexture)
  }

  function wrapCenter(cell) {
    const W = cols * cellW
    const H = rows * cellH
    const gx = (cell.col - (cols - 1) / 2) * cellW
    const gy = ((rows - 1) / 2 - cell.row) * cellH + (cell.col % 2 ? cellH * 0.18 : 0)
    cell.cx = mod(gx + offset.x + W / 2, W) - W / 2
    cell.cy = mod(gy + offset.y + H / 2, H) - H / 2
  }

  function resize() {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const vHalf = (camera.fov * Math.PI) / 360
    const hHalf = Math.atan(Math.tan(vHalf) * camera.aspect)
    halfH = R * vHalf
    halfW = R * hHalf
    buildGrid()
  }

  // ---- picking: the ray from the camera hits the sphere at the same angles the shader uses
  const ray = new Vector3()
  function pick(clientX, clientY) {
    const rect = canvas.getBoundingClientRect()
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1
    ray.set(nx, ny, 0.5).unproject(camera).normalize()
    const wx = Math.atan2(ray.x, -ray.z) * R
    const wy = Math.asin(Math.max(-1, Math.min(1, ray.y))) * R
    for (const cell of cells) {
      if (Math.abs(wx - cell.cx) < cardW / 2 && Math.abs(wy - cell.cy) < cardH / 2 && cell.fade > 0.25) return cell
    }
    return null
  }

  function unitsPerPixel() {
    return (2 * halfH) / Math.max(1, host.clientHeight)
  }

  // ---- pointer handling
  let dragging = false
  let moved = 0
  let downAt = 0
  let lastX = 0
  let lastY = 0
  let lastT = 0

  function setCaption(cell) {
    if (!options.caption) return
    if (cell && cell.item) {
      options.caption.innerHTML = `<span class="poster-wall-caption-label">${cell.item.label || ''}</span><span class="poster-wall-caption-title">${cell.item.title}</span>`
      options.caption.classList.add('is-visible')
    } else {
      options.caption.classList.remove('is-visible')
    }
  }

  function onDown(e) {
    if (selected) return
    dragging = true
    moved = 0
    downAt = performance.now()
    lastX = e.clientX
    lastY = e.clientY
    lastT = downAt
    vel.x = 0
    vel.y = 0
    canvas.setPointerCapture?.(e.pointerId)
    host.classList.add('is-dragging')
    lastInteraction = downAt
  }

  function onMove(e) {
    if (dragging) {
      const now = performance.now()
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      moved += Math.abs(dx) + Math.abs(dy)
      const u = unitsPerPixel()
      offset.x += dx * u
      offset.y -= dy * u
      const dt = Math.max(8, now - lastT) / 1000
      vel.x = lerp(vel.x, (dx * u) / dt, 0.5)
      vel.y = lerp(vel.y, (-dy * u) / dt, 0.5)
      lastX = e.clientX
      lastY = e.clientY
      lastT = now
      lastInteraction = now
      if (moved > 6 && hovered) { hovered = null; host.classList.remove('is-hovering'); setCaption(null) }
      return
    }
    if (selected || e.pointerType === 'touch') return
    const cell = pick(e.clientX, e.clientY)
    if (cell !== hovered) {
      hovered = cell
      host.classList.toggle('is-hovering', !!cell)
      setCaption(cell)
    }
  }

  function onUp(e) {
    if (!dragging) return
    dragging = false
    host.classList.remove('is-dragging')
    canvas.releasePointerCapture?.(e.pointerId)
    const quick = performance.now() - downAt < 450
    if (moved < 8 && quick) {
      const cell = pick(e.clientX, e.clientY)
      if (cell) select(cell)
    }
    if (performance.now() - lastT > 80) { vel.x = 0; vel.y = 0 }
  }

  function onCancel() {
    dragging = false
    host.classList.remove('is-dragging')
  }

  function onLeave() {
    if (hovered && !selected) { hovered = null; host.classList.remove('is-hovering'); setCaption(null) }
  }

  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onCancel)
  canvas.addEventListener('pointerleave', onLeave)

  let selectTimer = 0
  function select(cell) {
    selected = cell
    hovered = null
    vel.x = 0
    vel.y = 0
    host.classList.add('has-selection')
    host.classList.remove('is-hovering')
    setCaption(cell)
    // glide the wall so the picked card sits in the middle
    focusTween = { fromX: offset.x, fromY: offset.y, toX: offset.x - cell.cx, toY: offset.y - cell.cy, t: 0 }
    clearTimeout(selectTimer)
    selectTimer = setTimeout(() => {
      options.onSelect?.(cell.item)
    }, 720)
  }

  function reset() {
    clearTimeout(selectTimer)
    selected = null
    focusTween = null
    host.classList.remove('has-selection')
    setCaption(null)
    lastInteraction = performance.now()
    start()
  }

  function setItems(next) {
    list = next.slice()
    reset()
    cells.forEach(cell => {
      cell.item = itemFor(cell.col, cell.row)
      cell.loadedTarget = 0
      assignTexture(cell)
    })
  }

  // ---- render loop, paused when off screen or in a background tab
  let raf = 0
  let running = false
  let visible = true
  let prev = performance.now()

  function frame(now) {
    raf = 0
    const dt = Math.min(0.05, (now - prev) / 1000)
    prev = now
    if (!calm) shared.uTime.value += dt

    if (focusTween) {
      focusTween.t = Math.min(1, focusTween.t + dt / (calm ? 0.3 : 0.6))
      const e = 1 - Math.pow(1 - focusTween.t, 3)
      offset.x = lerp(focusTween.fromX, focusTween.toX, e)
      offset.y = lerp(focusTween.fromY, focusTween.toY, e)
    } else if (!dragging) {
      offset.x += vel.x * dt
      offset.y += vel.y * dt
      const damp = Math.exp(-dt * (calm ? 12 : 3.2))
      vel.x *= damp
      vel.y *= damp
      // gentle drift when nobody is touching it
      if (!selected && now - lastInteraction > 1500) offset.x -= dt * (calm ? 0.08 : 0.14)
    }

    const bendScale = calm ? 0 : 0.05
    shared.uVel.value = {
      x: Math.max(-0.6, Math.min(0.6, vel.x * bendScale)),
      y: Math.max(-0.6, Math.min(0.6, vel.y * bendScale))
    }

    const k = 1 - Math.exp(-dt * 9)
    for (const cell of cells) {
      wrapCenter(cell)
      const d = Math.hypot(cell.cx / (halfW * 1.02), cell.cy / (halfH * 1.05))
      cell.fade = 1 - smooth(0.62, 1.08, d)
      const isSel = selected === cell
      cell.lift = lerp(cell.lift, isSel ? 1 : 0, k * 0.8)
      cell.dim = lerp(cell.dim, selected && !isSel ? 1 : 0, k)
      cell.hover = lerp(cell.hover, hovered === cell ? 1 : 0, k)
      cell.loaded = lerp(cell.loaded, cell.loadedTarget, k * 0.6)
      const u = cell.mesh.material.uniforms
      u.uCenter.value = { x: cell.cx, y: cell.cy }
      u.uLift.value = cell.lift
      u.uDim.value = cell.dim
      u.uHover.value = cell.hover
      u.uLoaded.value = cell.loaded
      u.uFade.value = isSel ? Math.max(cell.fade, cell.lift) : cell.fade
      cell.mesh.renderOrder = isSel ? 10 : 0
    }

    renderer.render(scene, camera)
    if (running) raf = requestAnimationFrame(frame)
  }

  function smooth(a, b, x) {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)
  }

  function start() {
    if (running || !visible || document.hidden) return
    running = true
    prev = performance.now()
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  const io = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting
    visible ? start() : stop()
  }, { rootMargin: '100px' })
  io.observe(host)

  const onVisibility = () => (document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVisibility)

  const ro = new ResizeObserver(() => { resize(); if (!running) renderer.render(scene, camera) })
  ro.observe(host)

  resize()
  start()
  host.classList.add('is-ready')

  function destroy() {
    stop()
    clearTimeout(selectTimer)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    cells.forEach(c => c.mesh.material.dispose())
    geometry.dispose()
    renderer.dispose()
    renderer.forceContextLoss?.()
    canvas.remove()
  }

  return { setItems, reset, destroy }
}
