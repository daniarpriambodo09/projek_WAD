"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/dashboard"
import Chatbot from "@/components/chatbot"

export default function Home() {
  const [activePage, setActivePage] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)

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

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Dashboard
          activePage={activePage}
          setActivePage={setActivePage}
          onOpenMobileSidebar={() => setSidebarOpen(true)}
        />
        {shouldShowChatbot && <Chatbot />}
      </div>
    </div>
  )
}
