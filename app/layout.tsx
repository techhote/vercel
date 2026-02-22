import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://imakepdfsite.com"),
  title: {
    default: "iMakePDFSite - Create PDF Websites Easily",
    template: "%s | iMakePDFSite",
  },
  description:
    "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
  generator: "Next.js",
  applicationName: "iMakePDFSite",
  keywords: ["PDF", "website", "converter", "PDF to website", "share PDF"],
  authors: [{ name: "iMakePDFSite" }],
  creator: "iMakePDFSite",
  publisher: "iMakePDFSite",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://imakepdfsite.com",
    siteName: "iMakePDFSite",
    title: "iMakePDFSite - Create PDF Websites Easily",
    description:
      "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
  },
  twitter: {
    card: "summary_large_image",
    title: "iMakePDFSite - Create PDF Websites Easily",
    description:
      "Transform your PDFs into beautiful, shareable websites. Easy to use, fast, and professional PDF to website converter.",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
