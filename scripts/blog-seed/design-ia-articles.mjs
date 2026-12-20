/**
 * Serie editorial: Diseño Web + IA (10 artículos).
 * Imágenes vía seed → bucket `blog`.
 */
import { img, callout, ctaBlock } from './design-ia-shared.mjs'

export function articleQueEsDisenoWeb({ inline1, inline2 }) {
  return `
<p>El <strong>diseño web</strong> no es “hacer que se vea bonito”. Es decidir cómo una persona entiende tu negocio en segundos, confía en ti y da el siguiente paso: escribir, llamar, agendar o comprar. Si tu sitio se ve amateur, lento o confuso, el diseño está fallando aunque el código sea perfecto.</p>
<p>En esta guía verás qué incluye el diseño web moderno, cómo se conecta con desarrollo y marketing, y por qué invertir en diseño antes de publicar suele ahorrar dinero en anuncios y retrabajos.</p>

${callout('En una frase', [
  'Diseño web = <strong>estructura + identidad visual + usabilidad</strong> aplicados a pantallas, pensando en personas reales (sobre todo en celular).',
])}

<h2>¿Qué problemas resuelve un buen diseño web?</h2>
<ul>
<li><strong>Claridad comercial:</strong> qué vendes, para quién y por qué elegirte.</li>
<li><strong>Confianza:</strong> tipografía legible, imágenes coherentes, datos de contacto visibles.</li>
<li><strong>Acción:</strong> botones y formularios en lugares predecibles.</li>
<li><strong>Consistencia:</strong> mismos colores, tono y ritmo en todas las páginas.</li>
</ul>
${img(inline1, 'Boceto de interfaz web con jerarquía visual clara en una laptop')}

<h2>Diseño web vs desarrollo web</h2>
<p>El diseño define <em>qué</em> debe verse y <em>cómo</em> debe sentirse la experiencia. El desarrollo lo convierte en código accesible, rápido y mantenible. En proyectos profesionales conviven ambos desde el día uno: no diseñas 20 pantallas en Figma si luego el CMS no puede administrarlas.</p>
<p>En mi flujo de trabajo suelo trabajar con wireframes ligeros, sistema de color/tipo y componentes reutilizables (hero, servicios, testimonios, CTA) antes de escribir HTML o React.</p>

<h2>Las capas del diseño web</h2>
<h3>1. Estrategia y contenido</h3>
<p>Textos orientados a intención de búsqueda, propuesta de valor y objeciones comunes. Sin copy claro, ningún layout lo salva.</p>
<h3>2. UX (experiencia de usuario)</h3>
<p>Orden de información, menús, formularios cortos y rutas sin callejones sin salida.</p>
<h3>3. UI (interfaz visual)</h3>
<p>Color, tipografía, iconografía, espaciado y microinteracciones.</p>
<h3>4. Diseño responsive</h3>
<p>La misma marca debe funcionar en 360px y en pantallas grandes; no es “achicar” el desktop.</p>

<h2>Señales de un diseño web débil</h2>
<table>
<thead><tr><th scope="col">Síntoma</th><th scope="col">Qué suele pasar</th></tr></thead>
<tbody>
<tr><td>Texto diminuto en móvil</td><td>La gente no lee; rebota.</td></tr>
<tr><td>Demasiados colores fuertes</td><td>No hay jerarquía; todo grita.</td></tr>
<tr><td>CTA escondido</td><td>Tráfico sin conversiones.</td></tr>
<tr><td>Fotos genéricas sin contexto</td><td>Poca confianza local.</td></tr>
</tbody>
</table>
${img(inline2, 'Comparación entre wireframe y página web terminada')}

<h2>Cómo encaja con SEO y palabras clave</h2>
<p>Google no “premia” colores bonitos, pero sí premia páginas útiles, rápidas y bien estructuradas. Un diseño con headings claros (H2/H3), enlaces internos y secciones por servicio ayuda a posicionar términos como “diseño web Panamá” o “clínica dental en [ciudad]”.</p>
<p>En artículos siguientes de esta serie profundizamos en responsive, tipografía, color, layout y keywords por rubro.</p>

${ctaBlock({
  title: '¿Quieres un sitio con diseño pensado para convertir?',
  text: 'Cuéntame tu rubro y te propongo una estructura clara antes de desarrollar.',
})}
`.trim()
}

export function articleDisenoResponsive({ inline1, inline2 }) {
  return `
<p>Más del 70% del tráfico de muchos negocios en Panamá llega desde el celular. Si tu web solo “se ve bien” en desktop, estás diseñando para una minoría. El <strong>diseño responsive</strong> adapta layout, tamaños y prioridades según el ancho de pantalla — sin duplicar sitios ni esconder contenido crítico.</p>

${callout('Mobile-first', [
  'Diseñar primero para pantallas pequeñas obliga a priorizar lo esencial: propuesta, prueba social y contacto. Luego se expande el layout en tablet y desktop.',
])}

<h2>Breakpoints: puntos de quiebre habituales</h2>
<p>No existe un estándar único, pero en Tailwind y muchos sistemas modernos se usan referencias como:</p>
<ul>
<li><strong>&lt; 640px:</strong> móvil — una columna, menú hamburguesa o navegación compacta.</li>
<li><strong>640–1024px:</strong> tablet — grids de 2 columnas, más aire lateral.</li>
<li><strong>&gt; 1024px:</strong> desktop — sidebar, tablas completas, imágenes grandes.</li>
</ul>
${img(inline1, 'Mockup de la misma web en móvil, tablet y escritorio')}

<h2>Qué cambia en móvil (y qué no)</h2>
<h3>Sí debe cambiar</h3>
<ul>
<li>Tamaño de fuente base (16px mínimo en cuerpo).</li>
<li>Orden de bloques (CTA arriba del pliegue).</li>
<li>Menús y tablas (scroll horizontal o cards apiladas).</li>
<li>Imágenes (recortes distintos con <strong>object-fit</strong> en implementación).</li>
</ul>
<h3>No debería cambiar</h3>
<ul>
<li>Colores de marca y tono de voz.</li>
<li>Información legal y de contacto.</li>
<li>Accesibilidad de contraste.</li>
</ul>

<h2>Prueba rápida en 5 minutos</h2>
<ol>
<li>Abre tu sitio en el celular en modo incógnito.</li>
<li>¿Entiendes el negocio en 5 segundos?</li>
<li>¿Puedes tocar WhatsApp o llamar con un dedo?</li>
<li>¿El formulario se puede llenar sin zoom?</li>
<li>¿Las imágenes cargan sin bloquear el texto?</li>
</ol>
${img(inline2, 'Persona navegando un sitio responsive en smartphone')}

<h2>Responsive y performance</h2>
<p>Un layout fluido mal optimizado sigue siendo lento. Comprime imágenes (WebP/AVIF), evita sliders pesados en hero y limita fuentes externas. La velocidad es parte del diseño: una página hermosa que tarda 6 segundos pierde clientes.</p>

<h2>Errores comunes en Panamá</h2>
<p>Copiar plantillas de otros países sin adaptar teléfonos (+507), horarios, moneda USD y referencias locales. El responsive también es cultural: botones de WhatsApp visibles, mapas con barrio correcto y fotos del equipo real.</p>

${ctaBlock({
  title: '¿Tu web falla en celular?',
  text: 'Puedo auditar la experiencia móvil y proponerte mejoras concretas de layout y velocidad.',
  label: 'Pedir cotización',
})}
`.trim()
}

export function articleTipografiaWeb({ inline1, inline2 }) {
  return `
<p>La <strong>tipografía web</strong> es la voz silenciosa de tu marca. Dos sitios con el mismo copy se sienten distintos solo por la fuente, el interlineado y el peso. Elegir tipografía no es gustos personales: es legibilidad, jerarquía y coherencia en todos los dispositivos.</p>

<h2>Fuentes seguras vs fuentes web</h2>
<p>Las <em>system fonts</em> cargan al instante pero se parecen a mil sitios genéricos. Google Fonts o fuentes self-hosted permiten personalidad, con costo de peso si abusas de familias y grosores.</p>
${callout('Regla práctica', [
  'Usa <strong>1 familia para títulos</strong> y <strong>1 para cuerpo</strong> (o una sola familia con varios pesos). Tres fuentes distintas rara vez suman.',
])}

<h2>Jerarquía tipográfica</h2>
<table>
<thead><tr><th scope="col">Elemento</th><th scope="col">Función</th></tr></thead>
<tbody>
<tr><td>H1 (solo uno por página en SEO)</td><td>Título principal — en blog usamos H2 visible equivalente al hero.</td></tr>
<tr><td>H2</td><td>Secciones grandes del artículo o landing.</td></tr>
<tr><td>H3</td><td>Subtemas dentro de un H2.</td></tr>
<tr><td>Cuerpo 16–18px</td><td>Lectura cómoda en móvil.</td></tr>
<tr><td>Caption / meta</td><td>Fechas, etiquetas, notas legales.</td></tr>
</tbody>
</table>
${img(inline1, 'Escala tipográfica en diseño de interfaz web')}

<h2>Interlineado y longitud de línea</h2>
<p>En párrafos largos (blog), apunta a <strong>1.5–1.7</strong> de line-height y <strong>60–75 caracteres</strong> por línea en desktop. En móvil el ancho se regula solo, pero el interlineado generoso evita bloques densos.</p>

<h2>Combinaciones que funcionan en negocios locales</h2>
<ul>
<li><strong>Serif moderna + sans geométrica:</strong> elegancia (abogados, arquitectura).</li>
<li><strong>Sans humanista única:</strong> claridad (clínicas, educación).</li>
<li><strong>Sans condensada en títulos + sans neutra en cuerpo:</strong> retail y restaurantes.</li>
</ul>

<h2>Accesibilidad</h2>
<p>Contraste mínimo WCAG AA entre texto y fondo. Evita texto gris claro sobre blanco. No uses mayúsculas sostenidas en párrafos enteros. Prueba con usuarios mayores de 50 años: si ellos leen bien, casi todos leerán bien.</p>
${img(inline2, 'Detalle de tipografía en pantalla de diseño UI')}

<h2>Tipografía con IA</h2>
<p>Herramientas como Cursor o Claude pueden sugerir pares de fuentes y escala modular, pero tú validas con tu marca y con pruebas en dispositivos reales. La IA acelera borradores; no reemplaza criterio de diseño.</p>

${ctaBlock({
  title: '¿Tu marca necesita un sistema tipográfico?',
  text: 'Integro fuentes, tamaños y componentes en tu sitio Next.js o WordPress.',
})}
`.trim()
}

export function articleColoresWeb({ inline1, inline2 }) {
  return `
<p>Los <strong>colores web</strong> comunican antes que el primer párrafo. Un azul médico transmite calma; un naranja en restaurante puede estimular apetito. Pero sin sistema, acabas con cinco rojos distintos en botones, enlaces y banners. Una <strong>paleta</strong> ordenada acelera diseño, desarrollo y contenido futuro.</p>

<h2>Capas de una paleta profesional</h2>
<ul>
<li><strong>Primario:</strong> acciones principales (CTA, enlaces clave).</li>
<li><strong>Secundario:</strong> acentos, badges, iconos.</li>
<li><strong>Neutros:</strong> fondos, bordes, texto (slate/gris, no negro puro).</li>
<li><strong>Semánticos:</strong> éxito, error, advertencia (formularios).</li>
</ul>
${callout('60-30-10', [
  'Regla clásica: ~60% neutro, ~30% color de marca en bloques, ~10% acento para llamar la atención.',
])}
${img(inline1, 'Paleta de colores de marca aplicada a componentes web')}

<h2>Contraste y accesibilidad</h2>
<p>Verifica contraste con herramientas (WebAIM, plugins Figma). Un botón “bonito” pero ilegible es un fallo de diseño legal y comercial. En modo oscuro, redefine neutros: el gris #999 sobre negro no sirve igual que sobre blanco.</p>

<h2>Color y conversión</h2>
<p>El color del botón importa menos que el <em>contexto</em>: tamaño, texto del botón (“Agendar cita” vs “Enviar”) y ubicación. A/B tests extremos de rojo vs verde suelen perder ante mejor copy.</p>

<h2>Implementación en código</h2>
<p>En proyectos modernos guardo tokens en CSS variables (<strong>--color-brand</strong>) o Tailwind theme. Así cambias marca en un solo archivo sin buscar hex en 40 componentes.</p>
${img(inline2, 'Muestrario de swatches de color para diseño digital')}

<h2>Errores frecuentes</h2>
<ul>
<li>Gradientes fuertes detrás de texto largo.</li>
<li>Imágenes de producto con colores que chocan con la UI.</li>
<li>Modo oscuro a medias (solo header oscuro).</li>
</ul>

${ctaBlock({
  title: '¿Quieres una paleta lista para web?',
  text: 'Defino colores accesibles y los aplico en tu sitio desde el primer sprint.',
})}
`.trim()
}

export function articleLayoutComposicion({ inline1, inline2 }) {
  return `
<p>El <strong>layout</strong> es cómo distribuyes elementos en la pantalla: columnas, márgenes, alineación y ritmo vertical. Una buena composición guía la mirada en forma de “Z” o “F” hacia tu llamado a la acción. Sin layout, incluso buenas fotos y textos compiten entre sí.</p>

<h2>Grid y contenedores</h2>
<p>La mayoría de sitios profesionales usan un <strong>contenedor máximo</strong> (p. ej. 1152px) con padding lateral en móvil. Dentro, grids de 12 columnas o sistemas de 4/8px para espaciado consistente.</p>
${img(inline1, 'Grid de diseño web con columnas y márgenes marcados')}

<h2>Jerarquía visual</h2>
<ol>
<li><strong>Tamaño:</strong> lo más importante es más grande (con moderación).</li>
<li><strong>Contraste:</strong> color o peso tipográfico.</li>
<li><strong>Espacio en blanco:</strong> separa secciones; no llenes cada pixel.</li>
<li><strong>Proximidad:</strong> agrupa lo relacionado (precio + botón comprar).</li>
</ol>

${callout('Patrón hero', [
  'Título claro + subtítulo de beneficio + un CTA primario + prueba social (logos, reseñas). Repetir este patrón en servicios evita reinventar cada página.',
])}

<h2>Componentes reutilizables</h2>
<p>En mi implementación típica construyo: Hero, Feature grid, Testimonios, FAQ, CTA final y Footer rico. Cada rubro cambia copy e imágenes, no la lógica de composición.</p>

<h2>Layout responsive</h2>
<p>En móvil: una columna, cards apiladas, acordeones para FAQs. En desktop: dos columnas texto+imagen alternadas (zigzag) para mantener interés en scroll largo.</p>
${img(inline2, 'Wireframe de landing page con secciones anotadas')}

<h2>Layout y SEO</h2>
<p>Secciones con H2 descriptivos (“Servicios de diseño web en Panamá”) ayudan a Google y a usuarios escaneando. Evita paredes de texto sin subtítulos.</p>

${ctaBlock({
  title: '¿Necesitas una landing con estructura probada?',
  text: 'Aplico layouts que ya convierten en negocios de servicios y comercio local.',
})}
`.trim()
}

export function articleKeywordsPorRubro({ inline1, inline2 }) {
  return `
<p>Las <strong>palabras clave</strong> conectan lo que la gente busca en Google con las páginas que publicas. No se trata de repetir un término 50 veces, sino de crear secciones útiles alineadas con intención de búsqueda. Aquí verás ejemplos por rubro común en Panamá y cómo mapearlos al diseño de tu sitio.</p>

${callout('Intención primero', [
  'Clasifica keywords en <strong>informacional</strong> (blog), <strong>comercial</strong> (comparar servicios) y <strong>transaccional</strong> (contratar ya). Cada una va en un tipo de página distinto.',
])}

<h2>Estructura base recomendada</h2>
<ul>
<li><strong>Inicio:</strong> marca + categoría principal + ciudad.</li>
<li><strong>Servicios:</strong> una URL por servicio con keyword en H1/H2.</li>
<li><strong>Ubicación:</strong> barrio/ciudad si aplica (sin spam).</li>
<li><strong>Blog:</strong> preguntas frecuentes long-tail.</li>
</ul>
${img(inline1, 'Planificación de contenido SEO en pizarra digital')}

<h2>Palabras clave por rubro (ejemplos)</h2>
<table>
<thead><tr><th scope="col">Rubro</th><th scope="col">Keywords ejemplo</th><th scope="col">Página sugerida</th></tr></thead>
<tbody>
<tr><td>Restaurante</td><td>menú, reservas, delivery [barrio], restaurante [ciudad]</td><td>Menú digital, landing delivery</td></tr>
<tr><td>Clínica / dental</td><td>odontólogo [ciudad], blanqueamiento, urgencias</td><td>Servicios + FAQ + contacto</td></tr>
<tr><td>Abogado</td><td>abogado migratorio Panamá, divorcio, laboral</td><td>Áreas de práctica</td></tr>
<tr><td>Inmobiliaria</td><td>apartamentos en alquiler [zona], casas en venta</td><td>Listados + filtros</td></tr>
<tr><td>Salón / spa</td><td>uñas gel, barbería cerca, cita online</td><td>Servicios + booking</td></tr>
<tr><td>Taller mecánico</td><td>mecánico [ciudad], cambio aceite, diagnóstico</td><td>Servicios + WhatsApp</td></tr>
<tr><td>Academia / cursos</td><td>curso inglés Panamá, clases online</td><td>Programas + inscripción</td></tr>
<tr><td>E-commerce</td><td>comprar [producto] Panamá, envío nacional</td><td>Categorías + fichas producto</td></tr>
</tbody>
</table>

<h2>Cómo diseñar pensando en keywords</h2>
<p>Cada servicio merece bloque propio: título con keyword natural, párrafo que responda la duda, imagen real, testimonio y CTA. El diseño debe hacer escaneable esa información, no esconderla en sliders.</p>

<h2>Keywords e IA</h2>
<p>Puedes usar IA para brainstorm de variaciones, pero valida volumen y relevancia con Search Console y con lo que tus clientes realmente dicen por WhatsApp. Esas frases son oro para títulos H2.</p>
${img(inline2, 'Análisis de palabras clave en herramienta SEO')}

<h2>Evita</h2>
<ul>
<li>Páginas “clon” por barrio sin contenido único.</li>
<li>Keyword stuffing en pies de página.</li>
<li>Títulos clickbait que no cumple la página.</li>
</ul>

${ctaBlock({
  title: '¿Quieres arquitectura SEO + diseño alineados?',
  text: 'Planifico URLs, secciones y contenido mínimo viable para posicionar en tu rubro.',
  href: '/blog/aprende-diseno-web',
  label: 'Ver serie de aprendizaje',
})}
`.trim()
}

export function articleProcesoImplementacion({ inline1, inline2 }) {
  return `
<p>Así es como <strong>implemento páginas web</strong> en Nixon Lopez Services: no empiezo por “elegir plantilla”, sino por objetivo de negocio, contenido y sistema de diseño. Este artículo describe el proceso real — el mismo que puedes pedir en una <a href="/cotizacion">cotización</a> — para que sepas qué esperar en cada fase.</p>

<h2>Fase 1: Descubrimiento (1–3 días)</h2>
<ul>
<li>Qué debe lograr el sitio (leads, ventas, reservas).</li>
<li>Rubro, competencia local y referencias visuales.</li>
<li>Contenido disponible: logo, fotos, textos, dominio.</li>
</ul>
${callout('Entregable', ['Brief escrito + mapa de páginas (sitemap) + lista de integraciones (WhatsApp, calendario, pagos).'])}

<h2>Fase 2: Diseño UX/UI</h2>
<p>Defino wireframe de inicio y página clave (servicio o producto). Aprobamos jerarquía antes de pulir pixels. Luego aplico color, tipografía y componentes responsive.</p>
${img(inline1, 'Proceso de diseño web desde boceto hasta prototipo')}

<h2>Fase 3: Desarrollo</h2>
<p>Según alcance:</p>
<ul>
<li><strong>Next.js + Supabase:</strong> sitios rápidos, panel admin, blog, cotizaciones.</li>
<li><strong>WordPress:</strong> cuando el cliente administra mucho contenido con editor clásico.</li>
</ul>
<p>Código componentizado, imágenes optimizadas, meta tags y schema básico.</p>

<h2>Fase 4: Contenido y SEO on-page</h2>
<p>Títulos, descripciones, headings con keywords naturales, enlaces internos y URLs limpias. Configuro Search Console si el cliente lo necesita.</p>

<h2>Fase 5: QA y lanzamiento</h2>
<ol>
<li>Pruebas móvil / desktop.</li>
<li>Formularios y analytics.</li>
<li>SSL, dominio, redirects.</li>
<li>Capacitación breve de administración.</li>
</ol>
${img(inline2, 'Revisión de calidad de sitio web antes de publicar')}

<h2>Fase 6: Post-lanzamiento</h2>
<p>Infraestructura (hosting, correo), mejoras iterativas y blog para tráfico orgánico. No desaparezco después del deploy.</p>

<h2>Dónde entra la IA</h2>
<p>Cursor y Claude aceleran componentes, copy borrador y tests — siempre con revisión humana. La IA no firma contratos ni conoce tu barrio; tú sí.</p>

${ctaBlock({
  title: '¿Listo para empezar con método?',
  text: 'Arma tu cotización online o escríbeme con tu rubro y objetivo.',
})}
`.trim()
}

export function articleDisenoWebConIA({ inline1, inline2 }) {
  return `
<p>La <strong>inteligencia artificial</strong> cambió el ritmo del diseño web: generas variaciones de hero, copy de secciones y hasta código de componentes en minutos. Pero sin criterio terminas con sitios genéricos, inaccesibles o inconsistentes. Este artículo explica un flujo híbrido: IA para velocidad, diseñador/desarrollador para calidad.</p>

<h2>Qué hace bien la IA hoy</h2>
<ul>
<li>Brainstorm de estructuras de landing por rubro.</li>
<li>Borradores de FAQ, metadescripciones y alt text.</li>
<li>Prototipos de CSS/Tailwind a partir de descripciones.</li>
<li>Refactor y accesibilidad básica en código existente.</li>
</ul>
${callout('Límite claro', [
  'La IA <strong>no</strong> sustituye fotos reales de tu negocio, ni legal, ni precios actualizados. Eso sigue siendo tuyo.',
])}
${img(inline1, 'Interfaz de herramienta de IA generando diseño web')}

<h2>Prompts útiles para diseño web</h2>
${callout('Ejemplo de prompt', [
  '“Actúa como diseñador UX. Rubro: clínica dental en Panamá. Objetivo: agendar cita por WhatsApp. Entrega wireframe en texto: hero, servicios (6), testimonios, FAQ (5), CTA. Tono: profesional y calmado. Mobile-first.”',
])}
<p>Pide siempre: jerarquía H2/H3, microcopy de botones y objeciones a resolver.</p>

<h2>Flujo recomendado</h2>
<ol>
<li>IA → outline de páginas y wire en texto.</li>
<li>Humano → valida con negocio real y regulaciones.</li>
<li>IA → variantes visuales o código starter.</li>
<li>Humano → design system, performance, SEO.</li>
<li>IA → iteración de copy A/B.</li>
</ol>

<h2>Riesgos</h2>
<ul>
<li>Contenido inventado (premios falsos, direcciones).</li>
<li>Imágenes con derechos inciertos si usas generadores sin licencia clara.</li>
<li>Código inseguro si no revisas sanitización y dependencias.</li>
</ul>
${img(inline2, 'Colaboración humano e IA en proyecto digital')}

<h2>Herramientas en el ecosistema</h2>
<p>Cursor integra modelos en el IDE; Claude Code trabaja en terminal con tu repo; Figma AI ayuda en exploración visual. Elige según si necesitas más <em>diseño</em> o más <em>implementación</em>.</p>

${ctaBlock({
  title: '¿Quieres un sitio hecho con IA… y criterio profesional?',
  text: 'Combino agentes de código con diseño manual para no publicar “plantilla genérica #847”.',
})}
`.trim()
}

export function articleCursorIDE({ inline1, inline2 }) {
  return `
<p><strong>Cursor</strong> es un entorno de desarrollo (IDE) basado en VS Code con agentes de IA integrados. Para diseño web significa iterar componentes React/Next.js, corregir CSS y documentar decisiones sin salir del editor. Si ya usas VS Code, la curva es corta; lo nuevo es saber pedir cambios con contexto del proyecto.</p>

<h2>¿Por qué Cursor para sitios web?</h2>
<ul>
<li>Conoce archivos del repo (@archivos, reglas AGENTS.md).</li>
<li>Genera y edita componentes con Tailwind acorde a tu design system.</li>
<li>Refactoriza rutas App Router de Next.js con menos errores manuales.</li>
<li>Integra terminal, git y preview local.</li>
</ul>
${img(inline1, 'Editor de código Cursor con proyecto web abierto')}

<h2>Configuración que recomiendo</h2>
<ol>
<li>Reglas del proyecto en <strong>AGENTS.md</strong> o <strong>.cursor/rules</strong>: stack, convenciones, no usar APIs deprecadas.</li>
<li>Indexar el repo para búsqueda semántica.</li>
<li>Modelo según tarea: rápido para CSS; más capaz para arquitectura.</li>
<li>Revisar diff antes de aceptar — la IA inventa imports.</li>
</ol>

${callout('Buena práctica', [
  'Pide cambios <strong>pequeños y verificables</strong>: “Ajusta el hero mobile del BlogIndex” mejor que “hazme todo el sitio”.',
])}

<h2>Cursor en diseño responsive</h2>
<p>Puedes adjuntar captura de Figma o URL de referencia y pedir: “Replica esta sección con Tailwind, dark mode incluido”. Luego ajustas tokens de color manualmente para marca.</p>

<h2>Límites</h2>
<p>Cursor no reemplaza hosting, DNS, ni contratos con clientes. Tampoco garantiza accesibilidad WCAG sin pruebas. Usa Lighthouse y lectores de pantalla en páginas críticas.</p>
${img(inline2, 'Desarrollador usando IDE con asistente de IA')}

<h2>Relación con esta web</h2>
<p>Partes de nixonlopez.com — blog, cotizador, contratos — se construyen y mantienen con este flujo: Next.js, Supabase, agentes en Cursor y revisión humana antes de deploy a Vercel.</p>

${ctaBlock({
  title: '¿Necesitas un desarrollador que use IA con disciplina?',
  text: 'Entrego código mantenible, no demos desechables.',
})}
`.trim()
}

export function articleClaudeCode({ inline1, inline2 }) {
  return `
<p><strong>Claude Code</strong> (y asistentes similares en terminal) trabajan directamente sobre tu repositorio: leen archivos, ejecutan tests, proponen commits. Para diseño web es ideal cuando ya tienes base visual y necesitas escalar páginas, corregir bugs o migrar componentes sin perder consistencia.</p>

<h2>Cursor vs Claude Code: complemento</h2>
<table>
<thead><tr><th scope="col">Herramienta</th><th scope="col">Fortaleza</th></tr></thead>
<tbody>
<tr><td>Cursor</td><td>Edición visual en IDE, mult archivo con UI.</td></tr>
<tr><td>Claude Code</td><td>Automatización en terminal, scripts, refactors largos.</td></tr>
</tbody>
</table>
<p>Muchos equipos usan Cursor para UI diaria y Claude Code para tareas batch (migrar 20 páginas, actualizar dependencias).</p>
${img(inline1, 'Terminal con agente de código trabajando en repositorio')}

<h2>Casos de uso en frontend</h2>
<ul>
<li>Generar variantes de <strong>BlogPostCard</strong> con mismas props.</li>
<li>Añadir dark mode faltante en componentes legacy.</li>
<li>Escribir seeds de contenido (como esta serie de blog).</li>
<li>Documentar design tokens en DESIGN.md.</li>
</ul>

<h2>Seguridad y calidad</h2>
<p>Nunca pegues secretos (.env) en prompts. Exige que el agente ejecute <strong>lint</strong> y <strong>build</strong> antes de dar por terminado. En producción, CI en GitHub/Vercel es la red de seguridad.</p>

${callout('Regla de oro', [
  'Si no entiendes un diff, <strong>no lo merges</strong>. Pide explicación en español línea por línea.',
])}

<h2>IA + diseño web para no técnicos</h2>
<p>Puedes participar sin escribir código: apruebas wireframes, copy y capturas. El agente implementa; tú validas en preview. Así reduces costo sin abdicar del criterio de marca.</p>
${img(inline2, 'Flujo de trabajo con agentes de IA y revisión humana')}

<h2>Próximos pasos de aprendizaje</h2>
<p>Recorre la <a href="/blog/aprende-diseno-web">ruta de diseño web e IA</a>: responsive, tipografía, color, layout y keywords por rubro. Cada artículo suma una pieza del sistema completo.</p>

${ctaBlock({
  title: '¿Quieres tu web construida con este stack?',
  text: 'Next.js, diseño responsive, SEO y flujo moderno con IA supervisada.',
})}
`.trim()
}

const BUILDERS = {
  'design-01': articleQueEsDisenoWeb,
  'design-02': articleDisenoResponsive,
  'design-03': articleTipografiaWeb,
  'design-04': articleColoresWeb,
  'design-05': articleLayoutComposicion,
  'design-06': articleKeywordsPorRubro,
  'design-07': articleProcesoImplementacion,
  'design-08': articleDisenoWebConIA,
  'design-09': articleCursorIDE,
  'design-10': articleClaudeCode,
}

export function buildDesignIaContent(meta, urls) {
  const fn = BUILDERS[meta.key]
  if (!fn) throw new Error(`Unknown article key: ${meta.key}`)
  return fn({ inline1: urls.inline1, inline2: urls.inline2 })
}

export const DESIGN_IA_META = [
  {
    key: 'design-01',
    title: 'Qué es el diseño web: guía completa para negocios',
    slug: 'que-es-el-diseno-web-guia-completa',
    category: 'Diseño Web',
    tags: ['diseño web', 'UX', 'UI', 'negocios', 'Panamá'],
    excerpt:
      'Define diseño web, sus capas (UX, UI, responsive) y cómo impacta confianza, SEO y conversiones en tu negocio.',
    seo_title: 'Qué es el diseño web | Guía para negocios',
    seo_description:
      'Aprende qué es el diseño web, en qué se diferencia del desarrollo y cómo una buena interfaz ayuda a vender más en internet.',
    featured_alt: 'Concepto de diseño web profesional para empresas',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-01T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1586717799252-5c05d1a3ae50?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — UI design',
      inline1: 'Unsplash — wireframe',
      inline2: 'Unsplash — design desk',
    },
  },
  {
    key: 'design-02',
    title: 'Diseño responsive y mobile-first explicado paso a paso',
    slug: 'diseno-web-responsive-mobile-first',
    category: 'Diseño Web',
    tags: ['responsive', 'mobile-first', 'diseño web', 'UX'],
    excerpt:
      'Breakpoints, pruebas en celular y errores comunes: cómo adaptar tu web a móvil, tablet y desktop sin perder conversiones.',
    seo_title: 'Diseño responsive y mobile-first | Guía práctica',
    seo_description:
      'Entiende diseño responsive, mobile-first y breakpoints para que tu página funcione bien en celular y desktop.',
    featured_alt: 'Sitio web responsive en varios dispositivos',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-03T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — mobile devices',
      inline1: 'Unsplash — smartphone',
      inline2: 'Unsplash — mobile browsing',
    },
  },
  {
    key: 'design-03',
    title: 'Tipografía web: cómo elegir fuentes que venden',
    slug: 'tipografia-web-como-elegir-fuentes',
    category: 'Diseño Web',
    tags: ['tipografía', 'fuentes', 'diseño web', 'accesibilidad'],
    excerpt:
      'Jerarquía, pares de fuentes, interlineado y contraste: sistema tipográfico claro para marcas locales.',
    seo_title: 'Tipografía web: elegir fuentes | Guía',
    seo_description:
      'Aprende a elegir tipografía web, crear jerarquía visual y mantener legibilidad en móvil y desktop.',
    featured_alt: 'Tipografía y diseño editorial en pantalla',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-05T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1561214115-f2f902ccb05e?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57be6?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — typography',
      inline1: 'Unsplash — letters',
      inline2: 'Unsplash — abstract type',
    },
  },
  {
    key: 'design-04',
    title: 'Colores en web: paleta, contraste y psicología de marca',
    slug: 'colores-web-paleta-contraste-marca',
    category: 'Diseño Web',
    tags: ['colores', 'branding', 'diseño web', 'accesibilidad'],
    excerpt:
      'Construye una paleta 60-30-10, tokens en CSS y botones legibles sin sacrificar identidad visual.',
    seo_title: 'Colores web: paleta y contraste',
    seo_description:
      'Guía de colores para sitios web: paleta de marca, contraste accesible y errores comunes en UI.',
    featured_alt: 'Paleta de colores para diseño digital',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-07T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1541701494587-46f9745a83a8?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — color swatches',
      inline1: 'Unsplash — gradient UI',
      inline2: 'Unsplash — creative color',
    },
  },
  {
    key: 'design-05',
    title: 'Layout y composición: jerarquía visual en tu sitio',
    slug: 'layout-composicion-jerarquia-web',
    category: 'Diseño Web',
    tags: ['layout', 'composición', 'grid', 'diseño web'],
    excerpt:
      'Grids, espaciado, patrón hero y componentes reutilizables para landings que guían la mirada al CTA.',
    seo_title: 'Layout web: composición y jerarquía',
    seo_description:
      'Aprende layout y composición web: grids, jerarquía visual y estructura de landing pages efectivas.',
    featured_alt: 'Layout de página web con grid',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-09T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — workspace design',
      inline1: 'Unsplash — minimal desk',
      inline2: 'Unsplash — app mockup',
    },
  },
  {
    key: 'design-06',
    title: 'Palabras clave SEO por rubro: restaurantes, clínicas y más',
    slug: 'palabras-clave-seo-por-rubro-negocio',
    category: 'SEO',
    tags: ['SEO', 'palabras clave', 'rubros', 'Panamá', 'diseño web'],
    excerpt:
      'Ejemplos de keywords por industria y cómo traducirlas en secciones y diseño de páginas que Google y usuarios entienden.',
    seo_title: 'Palabras clave por rubro | SEO local',
    seo_description:
      'Tabla de palabras clave por rubro (restaurante, clínica, abogado…) y cómo diseñar páginas alineadas al SEO.',
    featured_alt: 'Estrategia SEO y contenido por industria',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-11T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1432888622747-4eb9ef8ebf71?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — analytics',
      inline1: 'Unsplash — laptop charts',
      inline2: 'Unsplash — dashboard',
    },
  },
  {
    key: 'design-07',
    title: 'Cómo implemento páginas web: proceso real paso a paso',
    slug: 'como-implemento-paginas-web-proceso-nixon-lopez',
    category: 'Desarrollo Web',
    tags: ['proceso', 'desarrollo web', 'Next.js', 'WordPress', 'Panamá'],
    excerpt:
      'De la discovery al lanzamiento: sitemap, diseño, desarrollo, SEO, QA y post-lanzamiento en proyectos reales.',
    seo_title: 'Cómo implemento páginas web | Proceso',
    seo_description:
      'Conoce el proceso de implementación web en Nixon Lopez: discovery, diseño, desarrollo Next.js/WordPress y SEO.',
    featured_alt: 'Flujo de trabajo de desarrollo web profesional',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-13T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1600880292089-90a274218931?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — coding',
      inline1: 'Unsplash — team planning',
      inline2: 'Unsplash — laptop work',
    },
  },
  {
    key: 'design-08',
    title: 'Diseño web con IA: prompts, límites y flujo híbrido',
    slug: 'diseno-web-con-inteligencia-artificial',
    category: 'IA',
    tags: ['IA', 'diseño web', 'prompts', 'productividad'],
    excerpt:
      'Usa IA para wireframes y copy sin perder marca: riesgos, prompts útiles y dónde sigue siendo imprescindible el criterio humano.',
    seo_title: 'Diseño web con IA | Guía práctica',
    seo_description:
      'Aprende a usar inteligencia artificial en diseño web: prompts, flujo híbrido, límites y calidad final.',
    featured_alt: 'Inteligencia artificial aplicada al diseño web',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-15T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — AI abstract',
      inline1: 'Unsplash — AI tech',
      inline2: 'Unsplash — digital brain',
    },
  },
  {
    key: 'design-09',
    title: 'Cursor IDE: desarrollar sitios web con agentes de IA',
    slug: 'cursor-ide-desarrollo-web-con-ia',
    category: 'IA',
    tags: ['Cursor', 'IDE', 'Next.js', 'IA', 'desarrollo web'],
    excerpt:
      'Configura Cursor, reglas de proyecto y buenas prácticas para componentes Tailwind y Next.js con revisión humana.',
    seo_title: 'Cursor IDE para desarrollo web',
    seo_description:
      'Guía de Cursor IDE: agentes de IA, Next.js, Tailwind y flujo de trabajo para diseño web moderno.',
    featured_alt: 'Cursor IDE en proyecto de desarrollo web',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-17T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — code screen',
      inline1: 'Unsplash — developer',
      inline2: 'Unsplash — laptop code',
    },
  },
  {
    key: 'design-10',
    title: 'Claude Code y agentes: pair programming para frontend',
    slug: 'claude-code-agentes-codigo-frontend',
    category: 'IA',
    tags: ['Claude Code', 'agentes', 'frontend', 'IA'],
    excerpt:
      'Cuándo usar Claude Code vs Cursor, seguridad, lint/build y cómo escalar páginas sin romper el design system.',
    seo_title: 'Claude Code para diseño web y frontend',
    seo_description:
      'Aprende a usar Claude Code y agentes de IA en frontend: terminal, refactors, calidad y revisión humana.',
    featured_alt: 'Agente de IA ayudando en código frontend',
    author_name: 'Nixon Lopez',
    published_at: '2026-10-19T14:00:00.000Z',
    images: {
      featured:
        'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1600&q=80',
      inline1:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80',
      inline2:
        'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80',
    },
    imageOrigins: {
      featured: 'Unsplash — terminal',
      inline1: 'Unsplash — server room',
      inline2: 'Unsplash — code close',
    },
  },
]
