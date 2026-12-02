"use client"

import { useState } from "react"
import {
  BookOpen,
  Building2,
  ChevronRight,
  Database,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Home,
  LayoutDashboard,
  Leaf,
  PanelLeftClose,
  PanelLeftOpen,
  TrendingUp,
  Users,
  Wifi,
  X,
} from "lucide-react"

interface SidebarProps {
  activePage: string
  setActivePage: (page: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  onBackToIntro?: () => void
}

const MENU_GROUPS = [
  {
    id: "tipologi",
    label: "Tipologi Wilayah",
    items: [
      { id: "overview", label: "Tipologi", icon: LayoutDashboard },
      { id: "infrastruktur", label: "Infrastruktur", icon: Building2 },
      { id: "ekonomi", label: "Ekonomi", icon: TrendingUp },
      { id: "kesehatan", label: "Kesehatan", icon: HeartPulse },
      { id: "pendidikan", label: "Pendidikan", icon: GraduationCap },
      { id: "lingkungan", label: "Lingkungan", icon: Leaf },
      { id: "digital", label: "Digital", icon: Wifi },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning",
    items: [{ id: "clustering", label: "Clustering", icon: GitBranch }],
  },
  {
    id: "info",
    label: "Dokumentasi & Data",
    items: [
      { id: "metodologi", label: "Metodologi", icon: BookOpen },
      { id: "data-mentah", label: "Data Mentah", icon: Database },
      { id: "about-us", label: "About Us", icon: Users },
    ],
  },
]

export default function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  setIsOpen,
  onBackToIntro,
}: SidebarProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({})

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <>
      {/* Mobile backdrop when sidebar is open */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/35 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 md:static md:z-20 ${
          isOpen
            ? "w-64 translate-x-0"
            : "-translate-x-full md:w-[72px] md:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
          <button
            type="button"
            onClick={onBackToIntro}
            title="Kembali ke Halaman Awal"
            className={`flex items-center gap-3 text-left transition-opacity hover:opacity-85 ${!isOpen ? "md:mx-auto" : ""}`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 p-1.5">
              <img
                src="/logo/LOGO.png"
                alt="Logo siDesa"
                className="h-full w-full object-contain"
              />
            </div>
            {isOpen && (
              <div className="min-w-0">
                <p className="text-sm font-bold tracking-tight text-slate-900">
                  siDesa
                </p>
                <p className="truncate text-[11px] font-medium text-slate-600">
                  Jawa Timur Analytics
                </p>
              </div>
            )}
          </button>

          {isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup menu"
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 md:flex"
            >
              <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}

          {isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 md:hidden"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>

        {/* Expand button when collapsed on desktop */}
        {!isOpen && (
          <div className="hidden justify-center border-b border-slate-100 py-2.5 md:flex">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Buka menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}

        {/* Navigation Groups */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {onBackToIntro && (
            <button
              type="button"
              title={!isOpen ? "Halaman Awal" : undefined}
              onClick={() => {
                onBackToIntro()
                if (window.innerWidth < 768) setIsOpen(false)
              }}
              className={`group flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 ${
                !isOpen ? "justify-center px-0" : ""
              }`}
            >
              <Home
                className="h-4 w-4 shrink-0 text-emerald-600"
                strokeWidth={1.85}
              />
              {isOpen && <span className="truncate">Halaman Awal</span>}
            </button>
          )}

          {MENU_GROUPS.map((group) => {
            const isCollapsed = collapsedGroups[group.id]
            return (
              <div key={group.id}>
                {isOpen && (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="mb-1.5 flex w-full items-center justify-between px-2.5 text-[11px] font-semibold tracking-wider text-slate-600 uppercase transition-colors hover:text-slate-900"
                  >
                    <span>{group.label}</span>
                    <ChevronRight
                      className={`h-3.5 w-3.5 transition-transform ${
                        !isCollapsed ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                )}

                {(!isOpen || !isCollapsed) && (
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon
                      const isActive = activePage === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          title={!isOpen ? item.label : undefined}
                          onClick={() => {
                            setActivePage(item.id)
                            if (window.innerWidth < 768) setIsOpen(false)
                          }}
                          className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all ${
                            isActive
                              ? "bg-emerald-50 font-semibold text-emerald-700 ring-1 ring-emerald-200/80"
                              : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          } ${!isOpen ? "justify-center px-0" : ""}`}
                        >
                          {isActive && (
                            <span className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-emerald-600" />
                          )}
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive
                                ? "text-emerald-600"
                                : "text-slate-500 group-hover:text-slate-800"
                            }`}
                            strokeWidth={1.85}
                          />
                          {isOpen && <span className="truncate">{item.label}</span>}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Scenic Executive Footer */}
        <div className="shrink-0 border-t border-slate-200 p-3.5">
          {isOpen ? (
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-sm">
              <img
                src="/images/desa-terasering-pagi.jpg"
                alt="Lanskap Desa Jawa"
                className="h-20 w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/20" />
              <div className="absolute inset-x-0 bottom-0 px-3 py-2.5">
                <p className="text-[11px] font-semibold tracking-wide text-emerald-300">
                  Jawa Timur • 8.494 Desa
                </p>
                <p className="text-xs font-semibold text-white">
                  Geospatial &amp; AI Analytics
                </p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <img
                src="/logo/siDesa2.png"
                alt="siDesa"
                className="h-8 w-8 object-contain"
              />
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
