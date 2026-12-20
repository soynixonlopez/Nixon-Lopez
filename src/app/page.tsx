import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HashScroll from '@/components/HashScroll'
import ScrollToTop from '@/components/ScrollToTop'
import { ConsultingHero } from '@/components/consulting/ConsultingHero'
import { ConsultingPhilosophy } from '@/components/consulting/ConsultingPhilosophy'
import { ConsultingExpertise } from '@/components/consulting/ConsultingExpertise'
import { ConsultingWork } from '@/components/consulting/ConsultingWork'
import { ConsultingVentures } from '@/components/consulting/ConsultingVentures'
import { ConsultingAbout } from '@/components/consulting/ConsultingAbout'
import { ConsultingInsights } from '@/components/consulting/ConsultingInsights'
import { ConsultingFinalCta } from '@/components/consulting/ConsultingFinalCta'
import { buildPageMetadata } from '@/lib/seo'
import { getPublishedBlogPosts } from '@/lib/blog'
import { FEATURED_CASE_STUDIES } from '@/lib/case-studies'

export const revalidate = 120

export const metadata: Metadata = buildPageMetadata({
  title: 'Nixon López | Consultor en inteligencia artificial aplicada a empresas',
  description:
    'Consultoría en IA, automatización inteligente y soluciones a medida. Agenda una sesión estratégica gratuita de 15 minutos con Nixon López en Panamá.',
  path: '/',
  absoluteTitle: true,
  keywords: [
    'consultor inteligencia artificial',
    'consultoría IA empresas',
    'automatización inteligente Panamá',
    'Nixon López',
    'transformación digital',
  ],
})

export default async function Home() {
  const posts = (await getPublishedBlogPosts()).slice(0, 3)

  return (
    <>
      <Header />
      <HashScroll />
      <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-ink text-ivory">
        <ConsultingHero />
        <ConsultingPhilosophy />
        <ConsultingExpertise />
        <ConsultingWork cases={FEATURED_CASE_STUDIES} />
        <ConsultingVentures />
        <ConsultingAbout />
        <ConsultingInsights posts={posts} />
        <ConsultingFinalCta />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}