// Small label that only shows on Vercel preview addresses, so a preview is never mistaken for the live site.
if (typeof window !== 'undefined' && /\.vercel\.app$/.test(window.location.hostname)) {
  const badge = document.createElement('div')
  badge.textContent = 'Preview · poster wall'
  badge.setAttribute('aria-hidden', 'true')
  badge.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:60;padding:6px 12px;border-radius:9999px;font:600 12px/1.2 KoHo,sans-serif;color:#fff;background:linear-gradient(90deg,#3082BE,#a78bfa);box-shadow:0 10px 24px -12px rgba(30,41,90,.6);pointer-events:none'
  document.body.appendChild(badge)
}
