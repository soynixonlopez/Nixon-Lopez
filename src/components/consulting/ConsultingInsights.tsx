'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/consulting/motion'
import type { BlogPostRow } from '@/lib/blog'

type Props = { posts: BlogPostRow[] }

export function ConsultingInsights({ posts }: Props) {
  if (!posts.length) return null

  return (
    <section id="insights" className="bg-ivory py-24 text-ink sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral-dark">
              Insights
            </p>
            <h2 className="font-serif mt-4 text-3xl leading-tight sm:text-4xl">
              Pensar el futuro también es parte del trabajo.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-mineral-dark hover:text-ink"
          >
            Ver publicaciones
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col"
              >
                {post.featured_image_url ? (
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden border border-ink/10 bg-ink/5">
                    <Image
                      src={post.featured_image_url}
                      alt={post.featured_image_alt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : null}
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mineral-dark">
                  {post.category}
                </p>
                <h3 className="font-serif mt-2 text-xl leading-snug group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-mineral-dark">
                  {post.excerpt}
                </p>
                <span className="mt-4 text-sm font-semibold text-ink group-hover:underline">
                  Leer artículo
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}