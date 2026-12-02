"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, ChevronRight, MapPin, Menu, Search, X } from "lucide-react"

interface TopbarProps {
  activePage: string
  setActivePage: (page: string) => void
  onOpenMobileSidebar: () => void
  onBackToIntro?: () => void
}

interface VillageSearchEntry {
  d: string
  kc: string
  kb: string
  cl: number
  lb: string
  inf: number
  eko: number
  kes: number
  pen: number
  lin: number
  dig: number
}

let cachedVillages: VillageSearchEntry[] | null = null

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

  const [query, setQuery] = useState("")
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [villages, setVillages] = useState<VillageSearchEntry[]>(cachedVillages ?? [])
  const [loadingIndex, setLoadingIndex] = useState(false)
  const [selectedVillage, setSelectedVillage] = useState<VillageSearchEntry | null>(null)
  const searchBoxRef = useRef<HTMLDivElement>(null)

  const ensureIndexLoaded = async () => {
    if (cachedVillages) {
      if (villages.length === 0) setVillages(cachedVillages)
      return
    }
    if (loadingIndex) return
    setLoadingIndex(true)
    try {
      const res = await fetch("/data/village-search-index.json")
      if (res.ok) {
        const json = (await res.json()) as VillageSearchEntry[]
        cachedVillages = json
        setVillages(json)
      }
    } catch {
      // ignore network fetch failure
    } finally {
      setLoadingIndex(false)
    }
  }

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  useEffect(() => {
    if (!selectedVillage) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedVillage(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedVillage])

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q || villages.length === 0) return []
    const out: VillageSearchEntry[] = []
    for (const v of villages) {
      if (
        v.d.toLowerCase().includes(q) ||
        v.kc.toLowerCase().includes(q) ||
        v.kb.toLowerCase().includes(q)
      ) {
        out.push(v)
        if (out.length >= 8) break
      }
    }
    return out
  }, [query, villages])

  const dimensionBars = selectedVillage
    ? [
        { label: "Infrastruktur", value: selectedVillage.inf },
        { label: "Ekonomi", value: selectedVillage.eko },
        { label: "Kesehatan", value: selectedVillage.kes },
        { label: "Pendidikan", value: selectedVillage.pen },
        { label: "Lingkungan", value: selectedVillage.lin },
        { label: "Digital", value: selectedVillage.dig },
      ]
    : []

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6">
        {/* Left: Mobile Menu Trigger + Breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka navigasi"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 md:hidden"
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
                SiDesa
              </button>
            ) : (
              <span className="font-semibold text-slate-900">SiDesa</span>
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

        {/* Right: Global Village Quick Search + Quick Module Pills + Live Status */}
        <div className="flex items-center gap-2">
          {/* Quick Search Input */}
          <div
            ref={searchBoxRef}
            className="relative w-36 sm:w-56 md:w-64"
          >
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 focus-within:border-emerald-500 focus-within:bg-white">
              <Search className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <input
                type="text"
                value={query}
                aria-label="Cari desa"
                onFocus={() => {
                  setDropdownOpen(true)
                  void ensureIndexLoaded()
                }}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setDropdownOpen(true)
                  void ensureIndexLoaded()
                }}
                placeholder="Cari desa / kec..."
                className="w-full min-w-0 bg-transparent text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => setQuery("")}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {dropdownOpen && query.trim().length > 0 && (
              <div className="absolute right-0 z-50 mt-1.5 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-80">
                {loadingIndex ? (
                  <p className="px-4 py-3 text-xs text-slate-600">
                    Memuat indeks 8.494 desa...
                  </p>
                ) : matches.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-slate-600">
                    Tidak ditemukan desa yang cocok.
                  </p>
                ) : (
                  <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                    {matches.map((v, idx) => (
                      <button
                        key={`${v.kb}-${v.kc}-${v.d}-${idx}`}
                        type="button"
                        onClick={() => {
                          setSelectedVillage(v)
                          setDropdownOpen(false)
                        }}
                        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-emerald-50"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {v.d}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            Kec. {v.kc} · {v.kb}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                          K{v.cl}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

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

          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Jawa Timur
          </span>
        </div>
      </header>

      {/* Village Quick Profile Modal */}
      {selectedVillage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Profil Desa ${selectedVillage.d}`}
          onClick={() => setSelectedVillage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
                  <h2 className="truncate text-lg font-bold text-slate-900">
                    Desa {selectedVillage.d}
                  </h2>
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Kec. {selectedVillage.kc} · Kab. {selectedVillage.kb}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup profil desa"
                onClick={() => setSelectedVillage(null)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5">
                <span className="font-mono text-[11px] font-bold text-emerald-700">
                  Klaster {selectedVillage.cl}
                </span>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {selectedVillage.lb}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {dimensionBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">
                        {bar.label}
                      </span>
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        {bar.value.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${Math.min(100, Math.max(0, bar.value))}%` }}
                        className="h-full rounded-full bg-emerald-600"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage("data-mentah")
                    setSelectedVillage(null)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <span>Buka Data Mentah</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePage("overview")
                    setSelectedVillage(null)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <span>Lihat Peta Tipologi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
