import type { Metadata } from "next"
import "../globals.css"
import { hasLocale } from "next-intl"
import { getMessages } from "next-intl/server"
import { routing } from "@/i18n/routing"
import { SITE_CONFIG, SITE_URL } from "@/configs/site"
import { Providers } from "@/providers/Providers"
import { Navbar } from "@/components/layout/Navbar"
import SmoothScroll from "@/components/layout/SmoothScroll"
import PageTransition from "@/components/layout/PageTransition"
import BackToTop from "@/components/BackToTop"
import TopProgressBar from "@/components/ui/TopProgressBar"
import InitialPreloader from "@/components/shared/InitialPreloader"
import LanguageTransitionOverlay from "@/components/shared/LanguageTransitionOverlay"
import { MusicPlayer } from "@/components/shared/MusicPlayer"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale
  const isId = locale === "id"

  const titleDefault = isId
    ? "Nuril Anwar | Software Engineer — Full-Stack & Applied AI"
    : "Nuril Anwar | Software Engineer — Full-Stack & Applied AI"
  const description = isId
    ? "Portofolio resmi Nuril Anwar (Anwar.dev) — Software Engineer yang berspesialisasi pada pengembangan Full-Stack Web, Mobile, Backend API, dan Applied AI di Surakarta, Indonesia."
    : "Official portfolio of Nuril Anwar (Anwar.dev) — Software Engineer specializing in Full-Stack Web, Mobile Applications, Backend APIs, and Applied AI based in Surakarta, Indonesia."

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: titleDefault,
      template: "%s | Anwar.dev",
    },
    description,
    keywords: [...SITE_CONFIG.keywords],
    authors: [{ name: SITE_CONFIG.author, url: SITE_URL }],
    creator: SITE_CONFIG.author,
    publisher: SITE_CONFIG.name,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        id: "/id",
        "x-default": "/en",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: isId ? "id_ID" : "en_US",
      alternateLocale: isId ? ["en_US"] : ["id_ID"],
      siteName: SITE_CONFIG.name,
      title: titleDefault,
      description,
      url: `${SITE_URL}/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
    },
  }
}

function buildStructuredData(locale: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_CONFIG.author,
        alternateName: "Anwar.dev",
        jobTitle: "Software Engineer — Full-Stack & Applied AI",
        url: SITE_URL,
        email: `mailto:${SITE_CONFIG.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surakarta",
          addressRegion: "Central Java",
          addressCountry: "ID",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Muhammadiyah University of Surakarta",
        },
        sameAs: [
          SITE_CONFIG.socials.github,
          SITE_CONFIG.socials.linkedin,
          SITE_CONFIG.socials.instagram,
        ],
        knowsAbout: [
          "Full-Stack Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "NestJS",
          "FastAPI",
          "Flutter",
          "PostgreSQL",
          "Applied AI",
          "Large Language Models",
          "Retrieval-Augmented Generation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.name,
        inLanguage: locale === "id" ? "id-ID" : "en-US",
        author: { "@id": `${SITE_URL}/#person` },
      },
    ],
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale
  const messages = await getMessages({ locale })

  const jsonLd = JSON.stringify(buildStructuredData(locale)).replace(
    /</g,
    "\\u003c"
  )

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="relative min-h-screen bg-[#F5F4F0] text-[#18181B] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        {/* Grid teknik halus & bersih di latar belakang (Soft Engineering Lab) */}
        <div
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(24,24,27,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
          <TopProgressBar />
          <Providers locale={locale} messages={messages}>
            <InitialPreloader />
            <LanguageTransitionOverlay />
            <MusicPlayer />
            <SmoothScroll>
              <PageTransition>
                <Navbar />
                <div className="pt-17 pb-24 sm:pt-19 lg:pb-28">
                  {children}
                </div>
                <BackToTop />
              </PageTransition>
            </SmoothScroll>
          </Providers>
        </div>
      </body>
    </html>
  )
}
