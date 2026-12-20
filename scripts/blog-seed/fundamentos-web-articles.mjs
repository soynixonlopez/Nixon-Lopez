/**
 * Serie: HTML, CSS, JS, diseño moderno e IA (10 artículos).
 */
import { img, callout, ctaBlock } from './design-ia-shared.mjs'

export function articleHtmlSemantico({ inline1, inline2 }) {
  return `
<p><strong>HTML</strong> es el esqueleto de cualquier página. No es “código difícil”: son etiquetas que le dicen al navegador qué es un título, un párrafo, una lista o un botón. Cuando usas <strong>HTML semántico</strong>, también le hablas claro a Google y a personas que usan lectores de pantalla.</p>

${callout('Idea clave', [
  'Semántico = cada etiqueta describe <strong>qué es</strong> el contenido, no solo cómo se ve.',
])}

<h2>Etiquetas que usarás siempre</h2>
<table>
<thead><tr><th scope="col">Etiqueta</th><th scope="col">Para qué sirve</th></tr></thead>
<tbody>
<tr><td><strong>header</strong></td><td>Cabecera del sitio o de una sección</td></tr>
<tr><td><strong>nav</strong></td><td>Menú de enlaces principal</td></tr>
<tr><td><strong>main</strong></td><td>Contenido principal (uno por página)</td></tr>
<tr><td><strong>section</strong></td><td>Bloque temático (servicios, testimonios)</td></tr>
<tr><td><strong>article</strong></td><td>Entrada de blog o noticia autocontenida</td></tr>
<tr><td><strong>footer</strong></td><td>Pie con contacto y legal</td></tr>
</tbody>
</table>
${img(inline1, 'Estructura HTML semántica de una página web en diagrama')}

<h2>Ejemplo mental de una landing</h2>
<p>Imagina esta estructura como capas de un edificio:</p>
<ol>
<li><strong>header + nav:</strong> logo, Inicio, Servicios, Contacto.</li>
<li><strong>main:</strong> hero con H1, beneficios, prueba social, CTA.</li>
<li><strong>footer:</strong> teléfono, WhatsApp, redes, aviso legal.</li>
</ol>
<p>En sitios reales como Apple o Stripe, el HTML detrás sigue esta lógica aunque el diseño sea sofisticado. Tú puedes lograr lo mismo en un negocio local con menos secciones pero la misma claridad.</p>

<h2>Errores que evitar</h2>
<ul>
<li>Usar solo <strong>div</strong> para todo (div soup).</li>
<li>Saltarse niveles de título (H1 → H4 sin H2).</li>
<li>Botones hechos con div clickeable (usa <strong>button</strong> o <strong>a</strong>).</li>
</ul>
${img(inline2, 'Desarrollador escribiendo HTML en editor de código')}

<h2>Relación con CSS y JS</h2>
<p>HTML define significado; <strong>CSS</strong> define apariencia; <strong>JavaScript</strong> añade comportamiento (menús, formularios dinámicos). Empieza siempre por HTML correcto: luego estilizar es más fácil.</p>

${ctaBlock({
  title: '¿Quieres un sitio bien estructurado desde el código?',
  text: 'Construyo páginas semánticas, rápidas y listas para SEO.',
  href: '/blog/aprende-html-css-js',
  label: 'Ver ruta HTML, CSS y JS',
})}
`.trim()
}

export function articleBoxModel({ inline1, inline2 }) {
  return `
<p>El <strong>box model</strong> (modelo de caja) explica cómo el navegador calcula el tamaño de cada elemento. Todo en una web es una caja: textos, imágenes, botones. Entender margin, border, padding y content evita el clásico “¿por qué mi botón no cabe?”.</p>

${callout('Las cuatro capas', [
  '<strong>Content</strong> → texto o imagen adentro.<br><strong>Padding</strong> → espacio interno entre contenido y borde.<br><strong>Border</strong> → línea alrededor.<br><strong>Margin</strong> → espacio externo que separa cajas.',
])}
${img(inline1, 'Diagrama del CSS box model con margin padding y border')}

<h2>Ejemplo cotidiano: tarjeta de servicio</h2>
<p>Una card de “Diseño web” suele tener:</p>
<ul>
<li><strong>Padding</strong> generoso para que el texto respire.</li>
<li><strong>Border</strong> suave o sombra (la sombra no es border, pero cumple rol visual).</li>
<li><strong>Margin</strong> abajo para separarla de la siguiente card.</li>
</ul>
<p>Sitios como Airbnb usan cards con padding consistente; por eso se sienten ordenados aunque haya mucha información.</p>

<h2>box-sizing: border-box</h2>
<p>Por defecto, width: 300px + padding + border puede hacer la caja más ancha de 300px. Con <strong>border-box</strong>, el ancho incluye padding y border — mucho más predecible en layouts responsive.</p>

<h2>Truco de depuración</h2>
<p>En Chrome DevTools, pestaña Elements → hover sobre un nodo: verás capas naranja (margin), verde (padding), azul (content). Es la mejor “ilustración” gratuita que existe.</p>
${img(inline2, 'Inspección de box model en herramientas de desarrollador')}

<h2>Conexión con diseño simétrico</h2>
<p>Márgenes iguales entre columnas crean simetría. Padding uniforme en cards da ritmo. El box model es la matemática detrás de “que se vea prolijo”.</p>

${ctaBlock({
  title: '¿Tu sitio se desborda en móvil?',
  text: 'Reviso CSS, box model y espaciados para que todo encaje.',
})}
`.trim()
}

export function articleFlexbox({ inline1, inline2 }) {
  return `
<p><strong>Flexbox</strong> es un modo de CSS para alinear elementos en fila o columna y repartir espacio extra. Ideal para menús, barras de botones, cards en fila y centrar contenido verticalmente — tareas muy comunes en diseño web moderno.</p>

<h2>Conceptos en lenguaje simple</h2>
<ul>
<li><strong>display: flex</strong> → activa flex en el contenedor padre.</li>
<li><strong>flex-direction</strong> → row (horizontal) o column (vertical).</li>
<li><strong>justify-content</strong> → alineación en el eje principal (centro, extremos).</li>
<li><strong>align-items</strong> → alineación en el eje cruzado.</li>
<li><strong>gap</strong> → espacio entre hijos sin pelear con margins.</li>
</ul>
${callout('Cuándo usar Flexbox', [
  'Navegación, chips de categorías, fila de iconos + texto, footer con enlaces, hero con botones lado a lado en desktop.',
])}
${img(inline1, 'Layout flexbox con elementos alineados en fila')}

<h2>Ejemplo de web real</h2>
<p>La barra superior de muchos SaaS (Notion, Linear) usa flex: logo a la izquierda, links al centro o derecha, botón “Sign up” destacado. En móvil el mismo contenedor pasa a <strong>column</strong> o se oculta en menú hamburguesa con JS.</p>

<h2>Flexbox vs Grid</h2>
<p>Flexbox es una dimensión principal (una fila <em>o</em> una columna flexible). Si necesitas cuadrícula 2×3 de features, suele ser más claro <strong>CSS Grid</strong> (lo vemos en el siguiente artículo de la serie).</p>

<h2>Errores típicos</h2>
<ul>
<li>Olvidar poner flex en el padre y flex en el hijo sin efecto.</li>
<li>Usar margin-left:auto en cada hijo cuando justify-content:center basta.</li>
<li>No envolver filas en móvil (añade flex-wrap: wrap).</li>
</ul>
${img(inline2, 'Componentes UI alineados con CSS flexbox')}

${ctaBlock({
  title: '¿Necesitas interfaces alineadas como apps modernas?',
  text: 'Implemento navegación y secciones con Flexbox y Tailwind.',
})}
`.trim()
}

export function articleCssGrid({ inline1, inline2 }) {
  return `
<p><strong>CSS Grid</strong> divide la pantalla en filas y columnas como una hoja de cálculo invisible. Es la base de layouts “bento”, dashboards, galerías y landings con bloques de distinto tamaño — muy visible en diseño web moderno 2024–2026.</p>

<h2>Propiedades esenciales</h2>
<table>
<thead><tr><th scope="col">Propiedad</th><th scope="col">Qué hace</th></tr></thead>
<tbody>
<tr><td>display: grid</td><td>Activa la cuadrícula en el contenedor</td></tr>
<tr><td>grid-template-columns</td><td>Define columnas (ej. 1fr 1fr 1fr)</td></tr>
<tr><td>gap</td><td>Separación entre celdas</td></tr>
<tr><td>grid-column / grid-row</td><td>Ubica un hijo en varias celdas</td></tr>
</tbody>
</table>
${img(inline1, 'Layout tipo bento grid en diseño web moderno')}

<h2>Diseño bento (ejemplo inspirador)</h2>
<p>Sitios de producto tech (Vercel, Apple event pages) muestran bloques de tamaños distintos en una cuadrícula equilibrada. No necesitas copiarlos: usa Grid con 2 columnas en tablet y 4 en desktop, dejando un bloque “hero” que ocupe 2×2.</p>

${callout('Responsive', [
  'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) crea columnas flexibles que se apilan solas en móvil.',
])}

<h2>Grid + simetría</h2>
<p>Columnas iguales (1fr 1fr 1fr) dan simetría fuerte — perfecto para planes de precios o tres servicios. Combina con imágenes del mismo aspect ratio para que la cuadrícula no “baile”.</p>
${img(inline2, 'Cuadrícula CSS en página de portfolio moderna')}

${ctaBlock({
  title: '¿Quieres un layout tipo bento para tu marca?',
  text: 'Diseño grids modernos sin sacrificar velocidad ni SEO.',
})}
`.trim()
}

export function articleJavascriptWeb({ inline1, inline2 }) {
  return `
<p><strong>JavaScript</strong> hace interactiva tu página: abrir menús, validar formularios, cargar más artículos, animaciones suaves. No necesitas ser ingeniero para entender qué hace: basta saber <em>dónde</em> entra en un sitio típico de negocio.</p>

<h2>JS en 4 escenarios reales</h2>
<ol>
<li><strong>Navegación móvil:</strong> abrir/cerrar menú hamburguesa.</li>
<li><strong>Formularios:</strong> comprobar email antes de enviar a WhatsApp o API.</li>
<li><strong>Modales:</strong> popup de promoción o video.</li>
<li><strong>Preferencias:</strong> modo oscuro, idioma, cookies.</li>
</ol>
${img(inline1, 'Código JavaScript en editor con vista de sitio web')}

<h2>HTML + CSS + JS trabajando juntos</h2>
<p>El HTML tiene un botón. CSS lo hace bonito. JS escucha el clic y cambia una clase (por ejemplo <strong>is-open</strong>) que CSS usa para mostrar el panel. Este patrón repite en frameworks como React, pero la idea es la misma.</p>

${callout('Performance', [
  'Carga JS solo donde hace falta. Un blog mostly estático puede vivir casi sin JS; una tienda necesita más. Next.js ayuda a dividir código por ruta.',
])}

<h2>¿Debo aprender JS para tener web?</h2>
<p>No para una web informativa bien hecha. Sí si quieres reservas en tiempo real, configuradores o paneles admin. Yo implemento la capa JS que tu proyecto realmente necesita — sin bloat.</p>

<h2>Webs de referencia</h2>
<p>Sitios como GitHub o Gmail son apps JS pesadas. Un restaurante local no necesita ese nivel: inspiración visual sí, misma arquitectura no.</p>
${img(inline2, 'Interacción web con formulario y validación JavaScript')}

${ctaBlock({
  title: '¿Necesitas funciones interactivas?',
  text: 'Desde menús hasta integraciones con Supabase y pagos.',
})}
`.trim()
}

export function articleSimetriaBalance({ inline1, inline2 }) {
  return `
<p><strong>Simetría</strong> y <strong>balance</strong> no son lo mismo: la simetría es espejo izquierda-derecha; el balance es distribuir peso visual para que la página se sienta estable aunque no sea simétrica. Ambos ayudan a que tu web se vea profesional sin saturar al visitante.</p>

<h2>Tipos de balance</h2>
<ul>
<li><strong>Simétrico:</strong> dos columnas iguales (servicios + imagen). Transmite formalidad (legal, finanzas).</li>
<li><strong>Asimétrico:</strong> bloque grande + bloque pequeño. Más dinámico (creativos, startups).</li>
<li><strong>Radial:</strong> foco al centro (hero con CTA central).</li>
</ul>
${img(inline1, 'Composición simétrica y asimétrica en diseño de interfaces')}

<h2>Peso visual: qué “pesa” más</h2>
<p>Lo grande, oscuro, colorido o con rostro humano atrae la mirada. Para balance asimétrico, compensa un bloque grande de texto con una foto intensa al otro lado, o con mucho espacio en blanco.</p>

${callout('Regla práctica', [
  'Si todo es simétrico y denso, la página se siente rígida. Alterna sección simétrica (precios) con asimétrica (historia del negocio).',
])}

<h2>Ejemplos en webs conocidas</h2>
<p>Stripe mezcla balance asimétrico con mucho espacio en blanco. Bancos locales suelen usar simetría fuerte en iconos de tres columnas. Elige según personalidad de marca.</p>

<h2>Simetría y grid</h2>
<p>CSS Grid con columnas 1fr 1fr facilita simetría. Flexbox con justify-content: space-between crea balance entre pocos elementos. Combina con el artículo de box model para márgenes iguales.</p>
${img(inline2, 'Landing page con balance visual entre texto e imagen')}

${ctaBlock({
  title: '¿Tu web se siente “cargada a un lado”?',
  text: 'Ajusto composición, simetría y ritmo visual en tu rediseño.',
})}
`.trim()
}

export function articleDisenoModerno({ inline1, inline2 }) {
  return `
<p>El <strong>diseño web moderno</strong> en 2026 apuesta por claridad, velocidad y personalidad medida: mucho espacio en blanco, tipografía grande, grids tipo bento, microanimaciones suaves y modo oscuro bien resuelto. No es moda por moda — cada tendencia resuelve un problema (lectura, confianza, diferenciación).</p>

<h2>Tendencias que sí suman para negocios</h2>
<ul>
<li><strong>Hero directo:</strong> titular claro + un CTA, sin carrusel infinito.</li>
<li><strong>Bento grids:</strong> servicios en bloques escaneables.</li>
<li><strong>Glass / blur suave:</strong> headers flotantes (con cuidado en performance).</li>
<li><strong>Ilustración + foto real:</strong> humaniza sin stock genérico.</li>
<li><strong>Dark mode opcional:</strong> respeta preferencia del usuario.</li>
</ul>
${img(inline1, 'Interfaz web moderna minimalista con tipografía grande')}

<h2>Webs para inspirarte (qué mirar)</h2>
<table>
<thead><tr><th scope="col">Sitio</th><th scope="col">Qué observar</th></tr></thead>
<tbody>
<tr><td>linear.app</td><td>Contraste, animaciones mínimas, copy corto</td></tr>
<tr><td>vercel.com</td><td>Grid, gradientes sutiles, jerarquía</td></tr>
<tr><td>stripe.com</td><td>Balance asimétrico, ilustraciones 3D suaves</td></tr>
<tr><td>apple.com</td><td>Fotografía producto, mucho aire, pocos links</td></tr>
</tbody>
</table>
<p>Copia <em>principios</em>, no pixels: estructura, espaciado, tono — no robar assets ni textos.</p>

${callout('Anti-patrones', [
  'Sliders automáticos, pop-ups agresivos, fuentes decorativas ilegibles, gradientes neón en párrafos largos.',
])}
${img(inline2, 'Comparación diseño web moderno versus plantilla antigua')}

<h2>Moderno también es técnico</h2>
<p>Core Web Vitals, imágenes next-gen y HTML semántico son parte del diseño moderno. Un sitio “bonito” lento no es moderno.</p>

${ctaBlock({
  title: '¿Quieres look moderno sin perder conversiones?',
  text: 'Rediseño alineado a tu rubro y a performance real.',
})}
`.trim()
}

export function articleVariablesCss({ inline1, inline2 }) {
  return `
<p>Las <strong>variables CSS</strong> (custom properties) guardan colores, tamaños y radios en un solo lugar. Cambias --color-brand una vez y todo el sitio se actualiza — base de un <strong>design system</strong> ligero sin frameworks pesados.</p>

<h2>Ejemplo conceptual</h2>
<p>En la raíz defines: color de marca, fondo, texto, radio de botones. Cada componente usa var(--color-brand) en lugar de un hex suelto. En modo oscuro, redefines las variables en un selector .dark.</p>

${callout('Ventaja', [
  'Ideal para marcas que aún no tienen Figma gigante pero sí necesitan consistencia entre web, blog y emails.',
])}
${img(inline1, 'Tokens de color CSS en sistema de diseño web')}

<h2>Variables vs clases Tailwind</h2>
<p>En Tailwind v4/theme muchos proyectos mapean tokens a clases bg-brand. La idea es la misma: una fuente de verdad. En nixonlopez.com uso convenciones de theme para no duplicar hex en componentes.</p>

<h2>Qué tokenizar primero</h2>
<ol>
<li>Colores primario / neutros / semánticos</li>
<li>Escala de espaciado (4, 8, 16, 24, 32…)</li>
<li>Radios y sombras</li>
<li>Tamaños de fuente (scale modular)</li>
</ol>
${img(inline2, 'Panel de design tokens en proyecto frontend')}

${ctaBlock({
  title: '¿Tu web tiene 20 rojos distintos?',
  text: 'Unifico tokens CSS/Tailwind para marca coherente.',
})}
`.trim()
}

export function articleBucleIa({ inline1, inline2 }) {
  return `
<p>El <strong>bucle de trabajo con IA</strong> (a veces lo llaman <em>AI loop</em>) es repetir cuatro pasos hasta tener algo publicable: <strong>planear → generar → probar → corregir</strong>. No es “pedir magia una vez”; es un ritmo que combina velocidad de IA con tu criterio de diseño y negocio.</p>

<h2>Los 4 pasos explicados</h2>
<ol>
<li><strong>Planear:</strong> objetivo, rubro, secciones, tono. Un brief de 10 líneas basta.</li>
<li><strong>Generar:</strong> wire en texto, borrador HTML/CSS, componente React, imagen de referencia.</li>
<li><strong>Probar:</strong> móvil real, Lighthouse, leer en voz alta, mostrar a alguien del negocio.</li>
<li><strong>Corregir:</strong> prompts concretos (“aumenta padding del hero en móvil”, “H2 más descriptivos para SEO”).</li>
</ol>
${callout('Una vuelta del bucle ≈ 15–45 min', [
  'Proyectos enteros son muchas vueltas, no un chat infinito sin revisión.',
])}
${img(inline1, 'Flujo iterativo de diseño web asistido por inteligencia artificial')}

<h2>Herramientas en el bucle</h2>
<ul>
<li><strong>Cursor / Claude Code:</strong> código y refactors.</li>
<li><strong>Chat IA:</strong> copy, FAQs, keywords.</li>
<li><strong>Figma o boceto:</strong> validar layout antes de codear.</li>
<li><strong>Git + preview:</strong> cada vuelta deja un commit revisable.</li>
</ul>

<h2>Errores del bucle roto</h2>
<p>Generar 500 líneas sin probar, aceptar datos inventados, no comparar con guías de marca, saltarse accesibilidad. El bucle cierra cuando <em>tú</em> apruebas el resultado.</p>

<h2>Ejemplo aplicado a una sección hero</h2>
<p>Vuelta 1: IA propone titular genérico → corriges con ciudad y servicio. Vuelta 2: CSS demasiado apretado en móvil → pides más padding y font-size 18px. Vuelta 3: contraste del botón bajo → ajustas color con variables CSS. Publicas.</p>
${img(inline2, 'Desarrollador iterando diseño con asistente de IA en IDE')}

${ctaBlock({
  title: '¿Quieres un equipo que use IA con método?',
  text: 'Aplico el bucle planear–generar–probar–corregir en tu proyecto real.',
  href: '/blog/aprende-diseno-web',
  label: 'Ver ruta diseño e IA',
})}
`.trim()
}

export function articleReferenciasWeb({ inline1, inline2 }) {
  return `
<p>Estudiar <strong>webs de referencia</strong> acelera tu criterio: ves qué funciona en navegación, jerarquía y confianza. La meta no es clonar Linear o Apple — es anotar patrones que puedes adaptar a un negocio en Panamá con presupuesto realista.</p>

<h2>Checklist de análisis (15 minutos)</h2>
<ol>
<li>¿Qué entiendes en 5 segundos en el hero?</li>
<li>¿Cuántos clics hasta contactar?</li>
<li>¿Cómo se ve en móvil (DevTools)?</li>
<li>¿Qué tipografía y espaciado usan?</li>
<li>¿Dónde están testimonios, logos, garantías?</li>
<li>¿Qué NO copiarías y por qué?</li>
</ol>
${img(inline1, 'Análisis de landing page de referencia en navegador')}

<h2>Referencias por objetivo</h2>
<table>
<thead><tr><th scope="col">Objetivo</th><th scope="col">Tipo de referencia</th></tr></thead>
<tbody>
<tr><td>Confianza B2B</td><td>SaaS con copy sobrio, logos clientes, casos de estudio</td></tr>
<tr><td>Conversión local</td><td>Negocios con WhatsApp visible, mapa, horarios</td></tr>
<tr><td>E-commerce</td><td>Tiendas con filtros claros y fotos consistentes</td></tr>
<tr><td>Educación / blog</td><td>Tipografía legible, índice, artículos largos bien troceados</td></tr>
</tbody>
</table>

${callout('Ética', [
  'Inspiración ≠ copia. No uses capturas ajenas como tuyas ni textos traducidos de competidores.',
])}

<h2>De la referencia a tu implementación</h2>
<p>Traduce patrones a HTML semántico + Flexbox/Grid + tokens CSS. Si usas IA, pega tu checklist al prompt: “Hero como referencia X pero con copy de clínica dental en Panamá, mobile-first, accesible”.</p>

<h2>Construye tu biblioteca</h2>
<p>Guarda 5–10 URLs en Notion o marcadores por rubro. Revisítalas cada 6 meses: el diseño moderno evoluciona, tus principios (claridad, velocidad, confianza) no.</p>
${img(inline2, 'Colección de inspiración UI para proyectos web')}

${ctaBlock({
  title: '¿Quieres un diseño inspirado en lo mejor de tu industria?',
  text: 'Investigo referencias y las adapto a tu marca y presupuesto.',
})}
`.trim()
}

const BUILDERS = {
  'fund-01': articleHtmlSemantico,
  'fund-02': articleBoxModel,
  'fund-03': articleFlexbox,
  'fund-04': articleCssGrid,
  'fund-05': articleJavascriptWeb,
  'fund-06': articleSimetriaBalance,
  'fund-07': articleDisenoModerno,
  'fund-08': articleVariablesCss,
  'fund-09': articleBucleIa,
  'fund-10': articleReferenciasWeb,
}

export function buildFundamentosContent(meta, urls) {
  const fn = BUILDERS[meta.key]
  if (!fn) throw new Error(`Unknown article key: ${meta.key}`)
  return fn({ inline1: urls.inline1, inline2: urls.inline2 })
}

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const FUNDAMENTOS_WEB_META = [
  {
    key: 'fund-01',
    title: 'HTML semántico explicado fácil (con ejemplos reales)',
    slug: 'html-semantico-guia-facil',
    category: 'Desarrollo Web',
    tags: ['HTML', 'semántica', 'accesibilidad', 'SEO', 'principiantes'],
    excerpt:
      'Etiquetas header, nav, main, section y footer: qué significan, errores comunes y cómo se ven en landings profesionales.',
    seo_title: 'HTML semántico | Guía fácil',
    seo_description:
      'Aprende HTML semántico con ejemplos claros: estructura de página, SEO, accesibilidad y relación con CSS y JavaScript.',
    featured_alt: 'Estructura HTML semántica de un sitio web',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-21T14:00:00.000Z',
    images: {
      featured: unsplash('1547658719-da2b51169166'),
      inline1: unsplash('1555066931-4365d14bab8c', 1400),
      inline2: unsplash('1461749480684-dccba630e2f6', 1400),
    },
    imageOrigins: { featured: 'Unsplash — code', inline1: 'Unsplash — screen', inline2: 'Unsplash — dev' },
  },
  {
    key: 'fund-02',
    title: 'CSS Box Model: margin, padding, border y content',
    slug: 'css-box-model-explicado-facil',
    category: 'Desarrollo Web',
    tags: ['CSS', 'box model', 'layout', 'principiantes'],
    excerpt:
      'Entiende el modelo de caja de CSS, border-box, cards de servicio y cómo depurar tamaños en DevTools.',
    seo_title: 'CSS Box Model explicado',
    seo_description:
      'Guía del CSS box model: margin, padding, border, content y box-sizing border-box con ejemplos visuales.',
    featured_alt: 'Diagrama conceptual del CSS box model',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-22T14:00:00.000Z',
    images: {
      featured: unsplash('1507727745512-ac3272766753', 1600),
      inline1: unsplash('1555949963-aa79dcee981c', 1400),
      inline2: unsplash('1516321318423-f06f85e504b3', 1400),
    },
    imageOrigins: { featured: 'Unsplash — abstract', inline1: 'Unsplash — laptop', inline2: 'Unsplash — code' },
  },
  {
    key: 'fund-03',
    title: 'Flexbox en CSS: alinear menús y cards sin complicarte',
    slug: 'css-flexbox-guia-facil',
    category: 'Desarrollo Web',
    tags: ['CSS', 'Flexbox', 'layout', 'diseño web'],
    excerpt:
      'justify-content, align-items, gap y flex-direction con ejemplos tipo barra de navegación SaaS.',
    seo_title: 'CSS Flexbox | Guía fácil',
    seo_description:
      'Aprende CSS Flexbox para menús, botones y cards: propiedades esenciales y errores típicos en diseño web.',
    featured_alt: 'Layout flexbox en interfaz web',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-23T14:00:00.000Z',
    images: {
      featured: unsplash('1504639725590-34d0984388bd', 1600),
      inline1: unsplash('1618477247222-acd299088406', 1400),
      inline2: unsplash('1498050108023-c5249f4df085', 1400),
    },
    imageOrigins: { featured: 'Unsplash — code', inline1: 'Unsplash — UI', inline2: 'Unsplash — laptop' },
  },
  {
    key: 'fund-04',
    title: 'CSS Grid y layouts bento para webs modernas',
    slug: 'css-grid-layouts-bento-modernos',
    category: 'Desarrollo Web',
    tags: ['CSS', 'Grid', 'bento', 'diseño moderno'],
    excerpt:
      'Grid-template-columns, gap y auto-fit: cuándo usar Grid vs Flexbox e inspiración tipo Vercel o Apple.',
    seo_title: 'CSS Grid y diseño bento',
    seo_description:
      'Guía de CSS Grid para layouts modernos, grids bento responsive y balance visual en landing pages.',
    featured_alt: 'Cuadrícula CSS en diseño web moderno',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-24T14:00:00.000Z',
    images: {
      featured: unsplash('1558655146-d09347e92766', 1600),
      inline1: unsplash('1561070791-2526d30994b5', 1400),
      inline2: unsplash('1559028012-481c04fa702d', 1400),
    },
    imageOrigins: { featured: 'Unsplash — design', inline1: 'Unsplash — UI', inline2: 'Unsplash — desk' },
  },
  {
    key: 'fund-05',
    title: 'JavaScript en tu web: qué hace y cuándo lo necesitas',
    slug: 'javascript-web-que-hace-guia-facil',
    category: 'Tecnología',
    tags: ['JavaScript', 'frontend', 'interactividad', 'principiantes'],
    excerpt:
      'Menús, formularios, modales y modo oscuro: JS explicado para dueños de negocio y principiantes.',
    seo_title: 'JavaScript en la web | Guía fácil',
    seo_description:
      'Qué hace JavaScript en una página web, ejemplos reales y cuánto JS necesita un sitio de negocio local.',
    featured_alt: 'JavaScript en desarrollo web frontend',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-25T14:00:00.000Z',
    images: {
      featured: unsplash('1579462746239-aa1e3d4d3b0c', 1600),
      inline1: unsplash('1517694712202-14dd9538aa97', 1400),
      inline2: unsplash('1555066931-4365d14bab8c', 1400),
    },
    imageOrigins: { featured: 'Unsplash — JS', inline1: 'Unsplash — dev', inline2: 'Unsplash — screen' },
  },
  {
    key: 'fund-06',
    title: 'Simetría y balance visual en diseño web',
    slug: 'simetria-balance-visual-diseno-web',
    category: 'Diseño Web',
    tags: ['simetría', 'composición', 'diseño web', 'UI'],
    excerpt:
      'Simétrico vs asimétrico, peso visual y ejemplos tipo Stripe o sitios corporativos locales.',
    seo_title: 'Simetría y balance en diseño web',
    seo_description:
      'Aprende simetría y balance visual en interfaces: composición, grids y cuándo usar cada estilo.',
    featured_alt: 'Balance visual en composición web',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-26T14:00:00.000Z',
    images: {
      featured: unsplash('1561214115-f2f902ccb05e', 1600),
      inline1: unsplash('1618005182384-a83a8bd57be6', 1400),
      inline2: unsplash('1586717799252-5c05d1a3ae50', 1400),
    },
    imageOrigins: { featured: 'Unsplash — type', inline1: 'Unsplash — abstract', inline2: 'Unsplash — wireframe' },
  },
  {
    key: 'fund-07',
    title: 'Diseño web moderno: tendencias que funcionan en 2026',
    slug: 'diseno-web-moderno-tendencias-2026',
    category: 'Diseño Web',
    tags: ['diseño moderno', 'UI', 'tendencias', 'bento'],
    excerpt:
      'Bento grids, dark mode, heroes claros y referencias (Linear, Vercel, Stripe) sin copiar mal.',
    seo_title: 'Diseño web moderno 2026',
    seo_description:
      'Tendencias de diseño web moderno: bento, minimalismo, performance y qué copiar de sitios referentes.',
    featured_alt: 'Interfaz web moderna y minimalista',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-27T14:00:00.000Z',
    images: {
      featured: unsplash('1618005182384-a83a8bd57be6', 1600),
      inline1: unsplash('1557682250-33bd709cbe85', 1400),
      inline2: unsplash('1541701494587-46f9745a83a8', 1400),
    },
    imageOrigins: { featured: 'Unsplash — gradient', inline1: 'Unsplash — color', inline2: 'Unsplash — swatch' },
  },
  {
    key: 'fund-08',
    title: 'Variables CSS y design tokens para principiantes',
    slug: 'variables-css-design-tokens-facil',
    category: 'Desarrollo Web',
    tags: ['CSS', 'variables', 'design tokens', 'Tailwind'],
    excerpt:
      'Custom properties, modo oscuro y una fuente de verdad para colores y espaciado en tu sitio.',
    seo_title: 'Variables CSS y design tokens',
    seo_description:
      'Guía de variables CSS y design tokens: colores, espaciado, dark mode y relación con Tailwind.',
    featured_alt: 'Design tokens y variables CSS',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-28T14:00:00.000Z',
    images: {
      featured: unsplash('1557682250-33bd709cbe85', 1600),
      inline1: unsplash('1547658719-da2b51169166', 1400),
      inline2: unsplash('1507727745512-ac3272766753', 1400),
    },
    imageOrigins: { featured: 'Unsplash — gradient', inline1: 'Unsplash — code', inline2: 'Unsplash — abstract' },
  },
  {
    key: 'fund-09',
    title: 'Bucle de trabajo con IA (AI loop): planear, probar, corregir',
    slug: 'bucle-trabajo-ia-ai-loop-diseno-web',
    category: 'IA',
    tags: ['IA', 'AI loop', 'Cursor', 'flujo de trabajo', 'diseño web'],
    excerpt:
      'El ciclo planear → generar → probar → corregir para publicar secciones web con IA sin perder calidad.',
    seo_title: 'Bucle IA (AI loop) para diseño web',
    seo_description:
      'Aprende el bucle de trabajo con IA en diseño web: planear, generar, probar y corregir con Cursor y chat.',
    featured_alt: 'Flujo iterativo de diseño con inteligencia artificial',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-29T14:00:00.000Z',
    images: {
      featured: unsplash('1677442136019-21780ecad995', 1600),
      inline1: unsplash('1620712943543-bcc4688e7485', 1400),
      inline2: unsplash('1633356122544-f134324a6cee', 1400),
    },
    imageOrigins: { featured: 'Unsplash — AI', inline1: 'Unsplash — tech', inline2: 'Unsplash — digital' },
  },
  {
    key: 'fund-10',
    title: 'Webs de referencia: cómo analizarlas y aplicar ideas',
    slug: 'webs-referencia-como-analizar-inspiracion',
    category: 'Diseño Web',
    tags: ['inspiración', 'referencias', 'UI', 'análisis'],
    excerpt:
      'Checklist de 15 minutos, referencias por objetivo y cómo pasar de mirar Linear a tu landing local.',
    seo_title: 'Webs de referencia | Cómo analizar',
    seo_description:
      'Aprende a analizar webs de referencia: checklist, ética, patrones UI y implementación con HTML/CSS.',
    featured_alt: 'Análisis de sitios web de inspiración',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-30T14:00:00.000Z',
    images: {
      featured: unsplash('1460925895917-afdab827c52f', 1600),
      inline1: unsplash('1551288049-bebda4e38f71', 1400),
      inline2: unsplash('1559028012-481c04fa702d', 1400),
    },
    imageOrigins: { featured: 'Unsplash — analytics', inline1: 'Unsplash — dashboard', inline2: 'Unsplash — workspace' },
  },
]
