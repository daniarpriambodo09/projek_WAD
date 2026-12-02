"use client"

import { ChevronRight, Menu } from "lucide-react"

interface TopbarProps {
  activePage: string
  setActivePage: (page: string) => void
  onOpenMobileSidebar: () => void
  onBackToIntro?: () => void
}

const PAGE_META: Record<string, { group: string; title: string }> = {
  overview: { group: "Tipologi Wilayah", title: "Tipologi Desa" },
  infrastruktur: { group: "Tipologi Wilayah", title: "Infrastruktur" },
  ekonomi: { group: "Tipologi Wilayah", title: "Ekonomi" },
  kesehatan: { group: "Tipologi Wilayah", title: "Kesehatan" },
  pendidikan: { group: "Tipologi Wilayah", title: "Pendidikan" },
  lingkungan: { group: "Tipologi Wilayah", title: "Lingkungan" },
  digital: { group: "Tipologi Wilayah", title: "Digital Readiness" },
  clustering: { group: "Machine Learning", title: "Clustering & PCA" },
  metodologi: { group: "Dokumentasi", title: "Metodologi" },
  "data-mentah": { group: "Dokumentasi", title: "Data Mentah" },
  "about-us": { group: "Dokumentasi", title: "About Us" },
}

export default function Topbar({
  activePage,
  setActivePage,
  onOpenMobileSidebar,
  onBackToIntro,
}: TopbarProps) {
  const meta = PAGE_META[activePage] ?? { group: "Dashboard", title: "Overview" }

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Menu Trigger + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Buka navigasi"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 md:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-1.5 text-xs sm:text-sm"
        >
          {onBackToIntro ? (
            <button
              type="button"
              onClick={onBackToIntro}
              title="Kembali ke Halaman Awal"
              className="font-semibold text-slate-900 transition-colors hover:text-emerald-700"
            >
              siDesa
            </button>
          ) : (
            <span className="font-semibold text-slate-900">siDesa</span>
          )}
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="hidden truncate text-slate-500 sm:inline">
            {meta.group}
          </span>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:inline" />
          <span className="truncate font-semibold text-emerald-700">
            {meta.title}
          </span>
        </nav>
      </div>

      {/* Right: Quick Module Pills + Live Status */}
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 lg:flex">
          {[
            { id: "overview", label: "Overview" },
            { id: "clustering", label: "Clustering" },
            { id: "data-mentah", label: "Data Mentah" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActivePage(tab.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                activePage === tab.id
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Jawa Timur
        </span>
      </div>
    </header>
  )
}
