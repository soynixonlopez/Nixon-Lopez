import Link from 'next/link'
import { ArrowRight, Code2, GraduationCap, Sparkles } from 'lucide-react'

export function BlogLearnHubBanner() {
  return (
    <div className="mb-10 space-y-4">
      <div className="overflow-hidden rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/5 via-white to-violet-50 p-6 shadow-sm sm:p-8 dark:border-brand/30 dark:from-brand/10 dark:via-slate-950 dark:to-violet-950/30">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <GraduationCap className="h-4 w-4" aria-hidden />
              Academia de diseño web
            </p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              20+ guías: diseño, HTML/CSS/JS, SEO e IA
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Dos rutas ordenadas — fundamentos visuales y código base, más diseño responsive,
              keywords por rubro, Cursor, Claude y el bucle de trabajo con IA.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/blog/aprende-diseno-web"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brand/90"
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              Diseño e IA
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/blog/aprende-html-css-js"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand/40 hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <Code2 className="h-4 w-4" aria-hidden />
              HTML, CSS y JS
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
