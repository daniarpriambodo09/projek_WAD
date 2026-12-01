import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { ChatbotProvider } from "@/context/ChatbotContext"

export const metadata: Metadata = {
  title: "siDesa — Dashboard Analitik Tipologi Desa Jawa Timur",
  description:
    "Platform analitik geospasial, klasterisasi multidimensional, dan asisten AI untuk pemetaan tipologi desa Jawa Timur.",
  icons: { icon: "/logo/siDesa2.png" },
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
