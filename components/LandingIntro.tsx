"use client"

import type React from "react"
import { useState } from "react"
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Database,
  GitBranch,
  MapPin,
} from "lucide-react"

interface LandingIntroProps {
  onEnterDashboard: (targetPage?: string) => void
}

type DimensionGroup = "all" | "fisik" | "sosial" | "ekonomi"

interface DimensionShowcaseItem {
  id: string
  index: string
  group: Exclude<DimensionGroup, "all">
  category: string
  title: string
  desc: string
  image: string
  imageAlt: string
}

const FILTER_TABS: { id: DimensionGroup; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "fisik", label: "Fisik & Ekologi" },
  { id: "sosial", label: "Sosial & SDM" },
  { id: "ekonomi", label: "Ekonomi & Digital" },
]

const DIMENSIONS: DimensionShowcaseItem[] = [
  {
    id: "infrastruktur",
    index: "01",
    group: "fisik",
    category: "Infrastruktur · Fisik",
    title: "Infrastruktur & Aksesibilitas",
    desc: "Pemetaan kualitas jalan desa, sarana dasar permukiman, jaringan listrik, dan keterhubungan antarwilayah.",
    image: "/images/desa-pemukiman-lereng.jpg",
    imageAlt: "Permukiman desa di lereng pegunungan Jawa Timur",
  },
  {
    id: "ekonomi",
    index: "02",
    group: "ekonomi",
    category: "Ekonomi · Kelembagaan",
    title: "Ekonomi & Produktivitas",
    desc: "Evaluasi produktivitas lahan pertanian, aktivitas UMKM, kelembagaan BUMDes, koperasi, dan kesejahteraan warga.",
    image: "/images/desa-pertanian-bukit.jpg",
    imageAlt: "Pertanian terasering perbukitan pedesaan",
  },
  {
    id: "kesehatan",
    index: "03",
    group: "sosial",
    category: "Kesehatan · Sanitasi",
    title: "Kesehatan & Air Bersih",
    desc: "Sebaran puskesmas dan posyandu, rasio tenaga medis, akses air bersih layak, serta sanitasi lingkungan desa.",
    image: "/images/desa-telaga-gunung.jpg",
    imageAlt: "Lanskap telaga dan sumber air pegunungan",
  },
  {
    id: "lingkungan",
    index: "04",
    group: "fisik",
    category: "Lingkungan · Ekologi",
    title: "Ekologi & Ketahanan Bencana",
    desc: "Tutupan vegetasi hijau, konservasi lahan lereng, pengelolaan lingkungan hidup, dan kesiapsiagaan bencana.",
    image: "/images/desa-terasering-pagi.jpg",
    imageAlt: "Lanskap terasering hijau pada pagi hari",
  },
  {
    id: "digital",
    index: "05",
    group: "ekonomi",
    category: "Digital · Konektivitas",
    title: "Kesiapan Digital & Sinyal",
    desc: "Jangkauan menara BTS, penetrasi internet publik, kualitas sinyal seluler, dan digitalisasi tata kelola desa.",
    image: "/images/desa-kebun-hijau.jpg",
    imageAlt: "Kawasan kebun dan desa terhubung di Jawa Timur",
  },
  {
    id: "pendidikan",
    index: "06",
    group: "sosial",
    category: "Pendidikan · SDM",
    title: "Pendidikan & Literasi Warga",
    desc: "Cakupan satuan pendidikan dasar hingga menengah, angka partisipasi belajar, dan tingkat literasi desa.",
    image: "/images/desa-lereng-sumbing.jpg",
    imageAlt: "Panorama desa lereng gunung Jawa",
  },
]

const ARCHITECTURE_ROWS = [
  {
    num: "01",
    page: "overview",
    title: "Peta Geospasial Interaktif",
    detail:
      "Sebaran titik koordinat 8.494 desa di 38 kabupaten/kota lengkap dengan inspeksi profil tipologi per lokasi.",
    icon: MapPin,
  },
  {
    num: "02",
    page: "clustering",
    title: "Klasterisasi K-Means & PCA",
    detail:
      "Segmentasi klaster multidimensional dan reduksi dimensi untuk membaca prioritas intervensi secara presisi.",
    icon: GitBranch,
  },
  {
    num: "03",
    page: "data-mentah",
    title: "Repositori Data Mentah CSV",
    detail:
      "Pencarian terstruktur, filter lintas klaster, dan ekspor langsung dataset indikator PODES tingkat desa.",
    icon: Database,
  },
  {
    num: "04",
    page: "overview",
    title: "Asisten AI Kontekstual",
    detail:
      "Antarmuka tanya jawab berbasis Gemini yang membaca konteks agregat dan statistik sektoral Jawa Timur.",
    icon: Bot,
  },
]

export default function LandingIntro({ onEnterDashboard }: LandingIntroProps) {
  const [activeGroup, setActiveGroup] = useState<DimensionGroup>("all")

  const visibleDimensions =
    activeGroup === "all"
      ? DIMENSIONS
      : DIMENSIONS.filter((item) => item.group === activeGroup)

  return (
    <div className="h-screen w-full overflow-y-auto scroll-smooth bg-[#060607] text-[#FAFAFA] selection:bg-emerald-500/30 selection:text-white">
      {/* Minimal Sticky Obsidian Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.09] bg-[#060607]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111114] p-1.5">
              <img
                src="/logo/LOGO.png"
                alt="Logo siDesa"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#FAFAFA]">
              siDesa
            </span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-zinc-400 uppercase">
              JATIM
            </span>
          </button>

          <nav
            aria-label="Navigasi Halaman Awal"
            className="hidden items-center gap-8 text-sm text-zinc-400 md:flex"
          >
            <a href="#ringkasan" className="transition-colors hover:text-[#FAFAFA]">
              Ringkasan
            </a>
            <a href="#dimensi" className="transition-colors hover:text-[#FAFAFA]">
              Dimensi
            </a>
            <a href="#arsitektur" className="transition-colors hover:text-[#FAFAFA]">
              Arsitektur
            </a>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => onEnterDashboard("data-mentah")}
              className="hidden text-xs font-medium text-zinc-400 transition-colors hover:text-[#FAFAFA] sm:inline-flex"
            >
              Data Mentah
            </button>
            <button
              type="button"
              onClick={() => onEnterDashboard("overview")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#060607] transition-colors hover:bg-zinc-200 sm:text-[13px]"
            >
              <span>Masuk Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Asymmetric Editorial Hero + Framed Landscape Stage */}
      <section
        id="ringkasan"
        className="mx-auto max-w-[1240px] px-5 pt-14 pb-16 sm:px-8 sm:pt-24 sm:pb-24"
      >
        <div className="max-w-[720px]">
          <p className="font-mono text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
            SIDESA · ANALITIK GEOSPASIAL JAWA TIMUR
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] leading-[1.04] text-[#FAFAFA] sm:text-6xl lg:text-[64px]">
            Peta tipologi desa di balik data{" "}
            <span className="text-emerald-400">Jawa Timur.</span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.65] text-zinc-300 sm:text-base">
            Platform pemetaan wilayah dan klasterisasi berbasis{" "}
            <strong className="font-medium text-[#FAFAFA]">
              K-Means &amp; Principal Component Analysis
            </strong>{" "}
            yang mengolah indikator PODES serta statistik BPS lintas enam
            dimensi pembangunan. Dirancang untuk membaca ketimpangan dan
            menentukan prioritas intervensi desa secara terukur.
          </p>

          <p className="mt-4 font-mono text-xs text-zinc-400">
            8.494 desa · 38 kab/kota · 6 dimensi · K-Means &amp; PCA
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onEnterDashboard("overview")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#060607] transition-colors hover:bg-zinc-200"
            >
              <span>Buka Dashboard</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onEnterDashboard("metodologi")}
              className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-[#111114] py-2 pr-5 pl-2.5 text-left transition-colors hover:border-white/25"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#060607] text-emerald-400">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-medium text-[#FAFAFA]">
                  Metodologi &amp; Pipeline
                </span>
                <span className="block font-mono text-[11px] text-zinc-400">
                  6 tahap · K-Means &amp; PCA
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Full-Width Framed Landscape Showcase Stage */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#111114] sm:mt-16">
          <div className="relative aspect-[16/10] w-full sm:aspect-[21/9]">
            <img
              src="/images/landing-sidesa-hills.jpg"
              alt="Lanskap perbukitan berkabut pedesaan Jawa Timur"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/20 to-transparent"
            />
          </div>

          <div className="grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 bg-[#0A0A0C] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: "8.494", label: "Desa Terpetakan" },
              { value: "38", label: "Kabupaten & Kota" },
              { value: "6", label: "Dimensi Analisis" },
              { value: "K-Means + PCA", label: "Pemodelan Klaster" },
            ].map((item) => (
              <div key={item.label} className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="font-mono text-xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Borderless Filter Strip + Frameless 3-Column Dimension Showcase */}
      <section
        id="dimensi"
        className="border-t border-white/[0.09] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
                ENAM DIMENSI TIPOLOGI
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
                Telusuri profil desa lintas sektor.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter dimensi tipologi"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeGroup === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                      isActive
                        ? "bg-white text-[#060607]"
                        : "text-zinc-400 hover:text-[#FAFAFA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDimensions.map((dim) => (
              <button
                key={dim.id}
                type="button"
                onClick={() => onEnterDashboard(dim.id)}
                className="group flex flex-col text-left focus:outline-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
                  <img
                    src={dim.image}
                    alt={dim.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-[#060607]/15 to-transparent"
                  />
                  <span className="absolute bottom-3 left-3.5 font-mono text-[11px] tracking-[0.08em] text-zinc-200 uppercase">
                    {dim.index} · {dim.id}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-semibold tracking-tight text-[#FAFAFA] transition-colors group-hover:text-emerald-400">
                    {dim.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                </div>

                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {dim.category}
                </p>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {dim.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Hairline-Divided Architecture Ledger */}
      <section
        id="arsitektur"
        className="border-t border-white/[0.09] py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
              ARSITEKTUR ANALITIK
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#FAFAFA] sm:text-4xl">
              Dibangun untuk ketajaman membaca data wilayah.
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm leading-[1.65] text-zinc-300 sm:text-[15px]">
              Setiap modul di dalam dashboard menghubungkan data mentah PODES,
              model klasterisasi pembelajaran mesin, dan visualisasi peta
              dalam satu alur kerja yang ringan.
            </p>
          </div>

          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] lg:col-span-7">
            {ARCHITECTURE_ROWS.map((row) => {
              const Icon = row.icon
              return (
                <button
                  key={row.num}
                  type="button"
                  onClick={() => onEnterDashboard(row.page)}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-white/[0.02] sm:px-3"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-zinc-400">
                      {row.num}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-emerald-400" />
                        <h3 className="text-base font-semibold text-[#FAFAFA] transition-colors group-hover:text-emerald-400">
                          {row.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA]" />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA */}
      <section className="border-t border-white/[0.09] px-5 py-24 text-center sm:px-8 sm:py-32">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
            MULAI EKSPLORASI
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] leading-[1.08] text-[#FAFAFA] sm:text-5xl">
            Baca peta desa dengan{" "}
            <span className="text-emerald-400">presisi.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
            Filter ribuan desa berdasarkan kabupaten hingga kecamatan, bandingkan
            radar klaster, atau konsultasikan tren wilayah ke Asisten AI siDesa.
          </p>

          <div className="mt-9 flex justify-center">
            <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-[#111114] p-1.5 pl-5">
              <span className="font-mono text-xs text-zinc-300">
                8.494 desa siap dianalisis
              </span>
              <button
                type="button"
                onClick={() => onEnterDashboard("overview")}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#060607] transition-colors hover:bg-zinc-200 sm:text-sm"
              >
                <span>Masuk ke Dashboard</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Footer + Giant Watermark */}
      <footer className="overflow-hidden border-t border-white/[0.09] pt-14 pb-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#111114] p-1">
                <img
                  src="/logo/LOGO.png"
                  alt="Logo siDesa"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-sm font-semibold text-[#FAFAFA]">
                siDesa
              </span>
            </div>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-zinc-400">
              Sistem Informasi Tipologi Desa Jawa Timur — D4 Sains Data Terapan,
              Politeknik Elektronika Negeri Surabaya.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.1em] text-zinc-400 uppercase">
              TIPOLOGI
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {[
                { id: "infrastruktur", label: "Infrastruktur" },
                { id: "ekonomi", label: "Ekonomi" },
                { id: "kesehatan", label: "Kesehatan" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onEnterDashboard(link.id)}
                    className="transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.1em] text-zinc-400 uppercase">
              ANALITIK
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {[
                { id: "overview", label: "Peta Tipologi" },
                { id: "clustering", label: "Clustering & PCA" },
                { id: "data-mentah", label: "Data Mentah" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onEnterDashboard(link.id)}
                    className="transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.1em] text-zinc-400 uppercase">
              DOKUMENTASI
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {[
                { id: "metodologi", label: "Metodologi Pipeline" },
                { id: "about-us", label: "Tentang Tim" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onEnterDashboard(link.id)}
                    className="transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Edge-to-Edge Low-Contrast Decorative Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-14 max-w-[1240px] px-5 select-none sm:px-8"
        >
          <p className="text-[clamp(4.5rem,18vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.06em] text-white/[0.035]">
            siDesa
          </p>
        </div>

        <div className="mx-auto mt-6 flex max-w-[1240px] flex-col justify-between gap-2 border-t border-white/[0.09] px-5 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8">
          <p>&copy; 2026 siDesa Jawa Timur Analytics.</p>
          <p className="font-mono text-[11px] tracking-[0.06em] uppercase">
            PODES &amp; BPS · JAWA TIMUR
          </p>
        </div>
      </footer>
    </div>
  )
}
