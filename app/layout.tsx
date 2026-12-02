import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { ChatbotProvider } from "@/context/ChatbotContext"

export const metadata: Metadata = {
  metadataBase: new URL("https://sidesa-jatim.vercel.app"),
  title: "SiDesa — Dashboard Analitik Tipologi Desa Jawa Timur",
  description:
    "Platform analitik geospasial, klasterisasi multidimensional K-Means & PCA, dan asisten AI untuk pemetaan tipologi 8.494 desa di 31 kabupaten/kota Jawa Timur.",
  icons: { icon: "/logo/siDesa2.png" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://sidesa-jatim.vercel.app/",
    siteName: "SiDesa Jawa Timur",
    title: "SiDesa — Dashboard Analitik Tipologi Desa Jawa Timur",
    description:
      "Pemetaan tipologi 8.494 desa Jawa Timur lintas 6 dimensi pembangunan berbasis K-Means Clustering, PCA, peta interaktif Leaflet, dan Asisten AI.",
    images: [
      {
        url: "/images/landing-sidesa-hills.jpg",
        width: 1024,
        height: 682,
        alt: "SiDesa — Pemetaan Tipologi Desa Jawa Timur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SiDesa — Dashboard Analitik Tipologi Desa Jawa Timur",
    description:
      "Platform analitik geospasial dan klasterisasi multidimensional 8.494 desa di Jawa Timur.",
    images: ["/images/landing-sidesa-hills.jpg"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased overflow-hidden">
        <ChatbotProvider>{children}</ChatbotProvider>
      </body>
    </html>
  )
}
