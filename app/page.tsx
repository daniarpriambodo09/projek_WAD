"use client"

import { useCallback, useEffect, useState } from "react"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/dashboard"
import Chatbot from "@/components/chatbot"
import LandingIntro from "@/components/LandingIntro"

const VALID_PAGES = new Set([
  "overview",
  "infrastruktur",
  "ekonomi",
  "kesehatan",
  "pendidikan",
  "lingkungan",
  "digital",
  "clustering",
  "metodologi",
  "data-mentah",
  "about-us",
])

export default function Home() {
  const [showLanding, setShowLanding] = useState(true)
  const [activePage, setActivePage] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const syncFromUrl = useCallback(() => {
    if (typeof window === "undefined") return
    const params = new URLSearchParams(window.location.search)
    const view = params.get("view")
    const page = params.get("page")
    if (view === "dashboard" || (page && VALID_PAGES.has(page))) {
      setShowLanding(false)
      setActivePage(page && VALID_PAGES.has(page) ? page : "overview")
    } else {
      setShowLanding(true)
    }
  }, [])

  useEffect(() => {
    syncFromUrl()
    window.addEventListener("popstate", syncFromUrl)
    return () => window.removeEventListener("popstate", syncFromUrl)
  }, [syncFromUrl])

  const enterDashboard = (targetPage = "overview") => {
    const safePage = VALID_PAGES.has(targetPage) ? targetPage : "overview"
    setActivePage(safePage)
    setShowLanding(false)
    if (typeof window !== "undefined") {
      window.history.pushState(
        null,
        "",
        `/?view=dashboard&page=${encodeURIComponent(safePage)}`
      )
    }
  }

  const navigatePage = (nextPage: string) => {
    const safePage = VALID_PAGES.has(nextPage) ? nextPage : "overview"
    setActivePage(safePage)
    if (typeof window !== "undefined") {
      window.history.pushState(
        null,
        "",
        `/?view=dashboard&page=${encodeURIComponent(safePage)}`
      )
    }
  }

  const backToIntro = () => {
    setShowLanding(true)
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/")
    }
  }

  const showChatbotOnPages = [
    "overview",
    "ekonomi",
    "lingkungan",
    "infrastruktur",
    "kesehatan",
    "digital",
    "pendidikan",
  ]

  const shouldShowChatbot = showChatbotOnPages.includes(activePage)

  if (showLanding) {
    return <LandingIntro onEnterDashboard={enterDashboard} />
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        setActivePage={navigatePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        onBackToIntro={backToIntro}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Dashboard
          activePage={activePage}
          setActivePage={navigatePage}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          onBackToIntro={backToIntro}
        />
        {shouldShowChatbot && <Chatbot />}
      </div>
    </div>
  )
}
