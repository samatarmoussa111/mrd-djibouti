import type { Metadata } from "next"
import { Geist_Mono, Outfit, Noto_Serif } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { OrganizationJsonLd } from "@/components/layout/JsonLd"

const notoSerifHeading = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-heading",
})

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mrd-djibouti.com"),
  title: {
    default: "MRD Djibouti — Mouvement pour le Renouveau Démocratique et le Développement",
    template: "%s — MRD Djibouti",
  },
  description:
    "Le MRD est le principal parti d'opposition djiboutien. Fondé en 1992, il porte un projet démocratique alternatif pour un Djibouti libre, juste et prospère.",
  keywords: ["MRD", "Djibouti", "démocratie", "opposition", "politique", "Daher Ahmed Farah"],
  authors: [{ name: "MRD Djibouti" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.mrd-djibouti.com",
    siteName: "MRD Djibouti",
    title: "MRD Djibouti — Mouvement pour le Renouveau Démocratique et le Développement",
    description:
      "Le MRD est le principal parti d'opposition djiboutien. Fondé en 1992, il porte un projet démocratique alternatif pour un Djibouti libre, juste et prospère.",
    images: [{ url: "/mrd-djibouti-logo.png", width: 512, height: 512, alt: "Logo MRD Djibouti" }],
  },
  twitter: {
    card: "summary",
    site: "@djiboutimrd",
    creator: "@djiboutimrd",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        outfit.variable,
        notoSerifHeading.variable
      )}
    >
      <body>
        <OrganizationJsonLd />
        <ThemeProvider>
          <TooltipProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
