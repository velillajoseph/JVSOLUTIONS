import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Engagements } from './components/Engagements'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Problems } from './components/Problems'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { FAQS, SERVICES, SITE } from './content'
import { useReveal } from './useReveal'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.legalName,
    alternateName: SITE.name,
    slogan: SITE.tagline,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    logo: `${SITE.url}/brand/logo-dark.svg`,
    image: `${SITE.url}/og-image.png`,
    areaServed: { '@type': 'Country', name: 'United States' },
    founder: { '@type': 'Person', name: 'Joseph Velilla' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Technology consulting services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.summary },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
]

export function App() {
  useReveal()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-gold px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Problems />
        <Engagements />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <GlassToaster side="bottom" align="end" aria-label="Notifications" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  )
}
