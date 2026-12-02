"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/dashboard"
import Chatbot from "@/components/chatbot"
import LandingIntro from "@/components/LandingIntro"

export default function Home() {
  const [showLanding, setShowLanding] = useState(true)
  const [activePage, setActivePage] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleEnterDashboard = (targetPage = "overview") => {
    setActivePage(targetPage)
    setShowLanding(false)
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
    return <LandingIntro onEnterDashboard={handleEnterDashboard} />
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        onBackToIntro={() => setShowLanding(true)}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Dashboard
          activePage={activePage}
          setActivePage={setActivePage}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
          onBackToIntro={() => setShowLanding(true)}
        />
        {shouldShowChatbot && <Chatbot />}
      </div>
    </div>
  )
}
