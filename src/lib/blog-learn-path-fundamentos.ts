/** Ruta editorial: HTML, CSS, JS y diseño moderno. */
export const BLOG_FUNDAMENTOS_PATH_SLUGS = [
  'html-semantico-guia-facil',
  'css-box-model-explicado-facil',
  'css-flexbox-guia-facil',
  'css-grid-layouts-bento-modernos',
  'javascript-web-que-hace-guia-facil',
  'simetria-balance-visual-diseno-web',
  'diseno-web-moderno-tendencias-2026',
  'variables-css-design-tokens-facil',
  'bucle-trabajo-ia-ai-loop-diseno-web',
  'webs-referencia-como-analizar-inspiracion',
] as const

export const BLOG_FUNDAMENTOS_PATH_MODULES = [
  {
    title: 'HTML y CSS base',
    description: 'Semántica, box model, Flexbox y Grid con ejemplos de webs modernas.',
    slugs: BLOG_FUNDAMENTOS_PATH_SLUGS.slice(0, 4),
  },
  {
    title: 'JavaScript y composición visual',
    description: 'Qué hace JS en tu sitio, simetría, balance y diseño actual.',
    slugs: BLOG_FUNDAMENTOS_PATH_SLUGS.slice(4, 7),
  },
  {
    title: 'Sistema e IA',
    description: 'Variables CSS, bucle AI loop e inspiración de referencias reales.',
    slugs: BLOG_FUNDAMENTOS_PATH_SLUGS.slice(7),
  },
] as const
