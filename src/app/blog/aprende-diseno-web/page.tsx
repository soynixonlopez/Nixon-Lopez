import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { BlogPostCard } from '@/components/blog/BlogPostCard'
import { SectionLabel } from '@/components/marketing/SectionLabel'
import { getPublishedBlogPosts } from '@/lib/blog'
import { BLOG_LEARN_PATH_MODULES, BLOG_LEARN_PATH_SLUGS } from '@/lib/blog-learn-path'
import { buildPageMetadata } from '@/lib/seo'
import { CheckCircle2 } from 'lucide-react'

export const revalidate = 120

export const metadata: Metadata = buildPageMetadata({
  title: 'Aprende diseño web e IA — guía completa',
  description:
    'Ruta de 10 artículos: diseño web, responsive, tipografía, colores, layout, palabras clave por rubro, Cursor, Claude Code y diseño con IA.',
  path: '/blog/aprende-diseno-web',
})

export default async function BlogLearnDesignPage() {
  const posts = await getPublishedBlogPosts()
  const bySlug = new Map(posts.map((p) => [p.slug, p]))

  const ordered = BLOG_LEARN_PATH_SLUGS.flatMap((slug) => {
    const post = bySlug.get(slug)
    return post ? [post] : []
  })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-[calc(4.5rem+env(safe-area-inset-top,0px))] dark:bg-slate-950">
        <section className="container-padding mx-auto max-w-6xl py-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Diseño Web · IA</SectionLabel>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Cómo diseño e implemento webs profesionales
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              Esta ruta explica mi sistema: fundamentos visuales, SEO por industria, proceso de
              entrega y herramientas de IA para acelerar sin perder calidad ni marca.
            </p>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
              <Link href="/blog" className="font-medium text-brand hover:underline">
                ← Volver al blog
              </Link>
              <Link
                href="/blog/aprende-html-css-js"
                className="font-medium text-slate-600 hover:text-brand dark:text-slate-400"
              >
                Ruta HTML, CSS y JS →
              </Link>
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {BLOG_LEARN_PATH_MODULES.map((mod) => {
              const modPosts = mod.slugs
                .map((slug) => bySlug.get(slug))
                .filter((p): p is NonNullable<typeof p> => Boolean(p))

              return (
                <section key={mod.title}>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{mod.title}</h2>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">{mod.description}</p>
                  <ol className="mt-6 space-y-3">
                    {modPosts.map((post) => {
                      const step =
                        (BLOG_LEARN_PATH_SLUGS as readonly string[]).indexOf(post.slug) + 1
                      return (
                      <li key={post.id}>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group flex gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition hover:border-brand/40 hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand">
                            {step}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-slate-900 group-hover:text-brand dark:text-white">
                              {post.title}
                            </span>
                            <span className="mt-0.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                              {post.excerpt}
                            </span>
                          </span>
                          <CheckCircle2
                            className="mt-1 h-5 w-5 shrink-0 text-slate-300 group-hover:text-brand dark:text-slate-600"
                            aria-hidden
                          />
                        </Link>
                      </li>
                      )
                    })}
                  </ol>
                </section>
              )
            })}
          </div>

          {ordered.length > 0 ? (
            <section className="mt-16">
              <h2 className="text-center text-xl font-bold text-slate-900 dark:text-white">
                Artículos de la serie
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {ordered.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            </section>
          ) : (
            <p className="mt-12 rounded-2xl border border-dashed border-slate-300 px-6 py-10 text-center text-slate-600 dark:border-slate-700 dark:text-slate-400">
              Los artículos de esta ruta se publican desde el script{' '}
              <code className="text-sm">seed-design-ia-blog-posts.mjs</code>. Ejecuta{' '}
              <code className="text-sm">pnpm seed:blog-design-ia</code> con credenciales de
              Supabase.
            </p>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
