// Tiny checks kept apart from poster-wall.js so pages only download three.js when the wall can run.
export function hasWebGL2() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// The wall only needs WebGL2. With "reduce motion" on, it still shows, but stays still until dragged.
export const supportsPosterWall = hasWebGL2
