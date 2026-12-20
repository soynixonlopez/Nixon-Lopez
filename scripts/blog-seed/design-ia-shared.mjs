/** Helpers editoriales compartidos — serie Diseño Web + IA */

export function img(src, alt) {
  return `<img src="${src}" alt="${alt}" loading="lazy">`
}

export function callout(title, paragraphs) {
  const body = paragraphs.map((p) => `<p>${p}</p>`).join('')
  return `<aside class="blog-callout"><p><strong>${title}</strong></p>${body}</aside>`
}

export function ctaBlock({
  title,
  text,
  href = '/cotizacion',
  label = 'Solicitar cotización',
}) {
  return `
<aside class="blog-cta">
<p><strong>${title}</strong></p>
<p>${text}</p>
<p><a href="${href}">${label}</a></p>
</aside>`.trim()
}
