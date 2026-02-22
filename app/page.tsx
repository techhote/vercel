import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "iMakePDFSite - Create PDF Websites Easily",
  description:
    "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
  openGraph: {
    title: "iMakePDFSite - Create PDF Websites Easily",
    description:
      "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
    type: "website",
    url: "https://imakepdfsite.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "iMakePDFSite - Create PDF Websites Easily",
    description:
      "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
  },
  alternates: {
    canonical: "https://imakepdfsite.com",
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  )
}
