/** Ruta editorial: Diseño Web + IA (orden de lectura recomendado). */
export const BLOG_LEARN_PATH_SLUGS = [
  'que-es-el-diseno-web-guia-completa',
  'diseno-web-responsive-mobile-first',
  'tipografia-web-como-elegir-fuentes',
  'colores-web-paleta-contraste-marca',
  'layout-composicion-jerarquia-web',
  'palabras-clave-seo-por-rubro-negocio',
  'como-implemento-paginas-web-proceso-nixon-lopez',
  'diseno-web-con-inteligencia-artificial',
  'cursor-ide-desarrollo-web-con-ia',
  'claude-code-agentes-codigo-frontend',
] as const

export const BLOG_LEARN_PATH_MODULES = [
  {
    title: 'Fundamentos visuales',
    description: 'Qué es diseño web, responsive, tipografía, color y layout.',
    slugs: BLOG_LEARN_PATH_SLUGS.slice(0, 5),
  },
  {
    title: 'Negocio y visibilidad',
    description: 'Palabras clave por rubro y cómo implemento proyectos reales.',
    slugs: BLOG_LEARN_PATH_SLUGS.slice(5, 7),
  },
  {
    title: 'IA y herramientas modernas',
    description: 'Diseño con IA, Cursor IDE y Claude Code en frontend.',
    slugs: BLOG_LEARN_PATH_SLUGS.slice(7),
  },
] as const
