"use client"

import type React from "react"
import { useRef, useState } from "react"
import {
  ArrowUpRight,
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
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const heroBgRef = useRef<HTMLImageElement>(null)

  const visibleDimensions =
    activeGroup === "all"
      ? DIMENSIONS
      : DIMENSIONS.filter((item) => item.group === activeGroup)

  const handleScroll = () => {
    const scroller = scrollContainerRef.current
    const heroImg = heroBgRef.current
    if (!scroller || !heroImg) return
    const vh = scroller.clientHeight || 800
    const progress = Math.min(1, Math.max(0, scroller.scrollTop / vh))
    heroImg.style.transform = `scale(${1 + progress * 0.06})`
  }

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className="h-screen w-full overflow-y-auto scroll-smooth bg-[#F6F4EF] text-[#141A17] selection:bg-[#1F4D3A] selection:text-[#F6F4EF]"
    >
      {/* Section 1: Full-Bleed Architectural Hero ("House" Aesthetic) */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0E1511]">
        <img
          ref={heroBgRef}
          src="/images/landing-sidesa-hills.jpg"
          alt="Lanskap perbukitan berkabut dan lembah hijau pedesaan Jawa Timur"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-150 ease-out will-change-transform"
        />

        {/* Directional Atmospheric Scrims (sharp typography on left/top, open valley on right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C1410]/70 via-[#0C1410]/18 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C1410]/85 via-[#0C1410]/52 to-[#0C1410]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1511]/80 via-transparent to-transparent"
        />

        {/* 3-Zone Transparent Floating Overlay Navbar */}
        <header className="relative z-20 mx-auto flex w-full max-w-[1320px] items-center justify-between px-6 py-6 sm:px-10">
          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="flex items-center gap-2.5 text-left text-[#F8F7F4] transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 p-1.5 backdrop-blur-sm">
              <img
                src="/logo/LOGO.png"
                alt="Logo siDesa"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-[15px] font-medium tracking-tight text-[#F8F7F4]">
              siDesa
            </span>
          </button>

          <nav
            aria-label="Navigasi Halaman Awal"
            className="hidden items-center gap-8 md:flex"
          >
            <a
              href="#tentang"
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F7F4]/85 uppercase transition-colors hover:text-white"
            >
              Tentang
            </a>
            <a
              href="#dimensi"
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F7F4]/85 uppercase transition-colors hover:text-white"
            >
              Dimensi
            </a>
            <a
              href="#metodologi"
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F7F4]/85 uppercase transition-colors hover:text-white"
            >
              Metodologi
            </a>
            <button
              type="button"
              onClick={() => onEnterDashboard("data-mentah")}
              className="text-[11px] font-medium tracking-[0.16em] text-[#F8F7F4]/85 uppercase transition-colors hover:text-white"
            >
              Data
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="inline-flex h-9 shrink-0 items-center rounded-full bg-[#F4F1EA] px-5 text-xs font-semibold text-[#141A17] transition-colors hover:bg-white"
          >
            Masuk Dashboard
          </button>
        </header>

        {/* Left-Third Asymmetric Editorial Copy Column */}
        <div className="relative z-20 mx-auto my-auto w-full max-w-[1320px] px-6 py-12 sm:px-10">
          <div className="max-w-[560px]">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-[#121C18]/65 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F4F1EA] uppercase backdrop-blur-md">
              JAWA TIMUR · 8.494 DESA
            </span>

            <h1 className="mt-5 text-4xl font-medium tracking-[-0.025em] leading-[1.08] text-white sm:text-5xl lg:text-[60px]">
              Tipologi Desa Jawa Timur,
              <br />
              Dalam Satu Peta.
            </h1>

            <p className="mt-5 max-w-[44ch] text-sm leading-[1.62] text-[#F4F1EA]/90 sm:text-[15px]">
              Telusuri delapan ribu desa dari lereng hingga pesisir—dipetakan
              melalui enam dimensi pembangunan, klasterisasi K-Means, dan
              analitik spasial.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onEnterDashboard("overview")}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] px-6 py-3 text-sm font-semibold text-[#141A17] transition-colors hover:bg-white"
              >
                <span>Masuk ke Dashboard</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onEnterDashboard("metodologi")}
                className="text-xs font-medium tracking-[0.12em] text-[#F4F1EA]/90 uppercase underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Pelajari Metodologi
              </button>
            </div>
          </div>
        </div>

        {/* Centered Bottom Scroll Cue */}
        <div className="relative z-20 flex justify-center pb-7">
          <a
            href="#tentang"
            className="text-[10px] font-medium tracking-[0.22em] text-[#F4F1EA]/85 uppercase transition-colors hover:text-white"
          >
            GULIR UNTUK MEMULAI
          </a>
        </div>
      </section>

      {/* Section 2: Editorial Overview & Hairline Tabular Metrics (Warm Limestone #F6F4EF) */}
      <section id="tentang" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#4A554F] uppercase">
                TENTANG SIDESA
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] leading-[1.15] text-[#141A17] sm:text-4xl">
                Membaca karakter desa sebelum merumuskan kebijakan.
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.7] text-[#3A443F] lg:col-span-7">
              <p>
                Setiap wilayah pedesaan memiliki tantangan geografis, daya dukung
                ekonomi, serta akses layanan dasar yang berbeda.{" "}
                <strong className="font-semibold text-[#141A17]">siDesa</strong>{" "}
                menyatukan data survei PODES dan statistik BPS ke dalam satu
                kanvas analitik yang jernih.
              </p>
              <p>
                Dengan menggabungkan pemodelan klaster K-Means, reduksi dimensi
                PCA, dan peta interaktif tingkat kabupaten hingga desa,
                pengambil keputusan dapat melihat prioritas pembangunan lintas
                wilayah tanpa kehilangan konteks lapangan.
              </p>
            </div>
          </div>

          {/* 4 Hairline-Divided Tabular Figures */}
          <div className="mt-14 grid grid-cols-2 divide-y divide-[#141A17]/12 border-y border-[#141A17]/12 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: "8.494", label: "Desa Terpetakan" },
              { value: "38", label: "Kabupaten & Kota" },
              { value: "6", label: "Dimensi Tipologi" },
              { value: "K-Means + PCA", label: "Pemodelan Klaster" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-6 sm:px-6">
                <p className="font-mono text-2xl font-medium tracking-tight text-[#141A17] tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#4A554F]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Borderless Filter Strip + Frameless 3-Column Rural Showcase (#F6F4EF) */}
      <section
        id="dimensi"
        className="border-t border-[#141A17]/10 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#4A554F] uppercase">
                ENAM DIMENSI TIPOLOGI
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] text-[#141A17] sm:text-4xl">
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
                        ? "bg-[#141A17] text-[#F6F4EF]"
                        : "text-[#4A554F] hover:text-[#141A17]"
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
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#141A17]/10 bg-[#E6E2D8]">
                  <img
                    src={dim.image}
                    alt={dim.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1511]/80 via-[#0E1511]/15 to-transparent"
                  />
                  <span className="absolute bottom-3.5 left-4 font-mono text-[11px] tracking-[0.1em] text-[#F4F1EA] uppercase">
                    {dim.index} · {dim.id}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-semibold tracking-tight text-[#141A17] transition-colors group-hover:text-[#1F4D3A]">
                    {dim.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#4A554F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1F4D3A]" />
                </div>

                <p className="mt-1 font-mono text-xs text-[#4A554F]">
                  {dim.category}
                </p>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3A443F]">
                  {dim.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Elevated Warm White Architectural Ledger */}
      <section
        id="metodologi"
        className="border-y border-[#141A17]/10 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#4A554F] uppercase">
              ARSITEKTUR &amp; METODOLOGI
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] leading-[1.15] text-[#141A17] sm:text-4xl">
              Dari data mentah PODES hingga keputusan spasial.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.68] text-[#3A443F]">
              Seluruh modul di dalam dashboard terhubung dalam alur terstruktur:
              normalisasi data desa, ekstraksi klaster pembelajaran mesin,
              visualisasi peta Leaflet, dan asisten berbasis AI.
            </p>
            <button
              type="button"
              onClick={() => onEnterDashboard("metodologi")}
              className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-[#141A17]/15 bg-[#F6F4EF] px-5 py-2.5 text-xs font-semibold text-[#141A17] transition-colors hover:bg-[#ECE8DF]"
            >
              <span>Buka Halaman Metodologi</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#141A17]/10 border-y border-[#141A17]/10 lg:col-span-7">
            {ARCHITECTURE_ROWS.map((row) => {
              const Icon = row.icon
              return (
                <button
                  key={row.num}
                  type="button"
                  onClick={() => onEnterDashboard(row.page)}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-[#F6F4EF]/70 sm:px-3"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs text-[#4A554F]">
                      {row.num}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#1F4D3A]" />
                        <h3 className="text-base font-semibold text-[#141A17] transition-colors group-hover:text-[#1F4D3A]">
                          {row.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#3A443F]">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#4A554F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141A17]" />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Deep Moss-Forest Pre-Footer CTA & Architectural Footer */}
      <footer className="overflow-hidden bg-[#0E1511] text-[#F4F1EA]">
        <div className="mx-auto max-w-[1320px] px-6 py-24 text-center sm:px-10 sm:py-28">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#B8C2BC] uppercase">
            MULAI EKSPLORASI
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl">
            Masuki peta lengkap desa Jawa Timur.
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-[#B8C2BC] sm:text-base">
            Filter kabupaten hingga tingkat kecamatan, inspeksi skor antar
            klaster, dan ajukan pertanyaan langsung kepada Asisten AI siDesa.
          </p>
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => onEnterDashboard("overview")}
              className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] px-7 py-3.5 text-sm font-semibold text-[#141A17] transition-colors hover:bg-white"
            >
              <span>Buka Dashboard siDesa</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-14 pb-8">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/10 p-1">
                  <img
                    src="/logo/LOGO.png"
                    alt="Logo siDesa"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="text-sm font-medium text-white">siDesa</span>
              </div>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[#B8C2BC]">
                Sistem Informasi Tipologi Desa Jawa Timur — D4 Sains Data
                Terapan, Politeknik Elektronika Negeri Surabaya.
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#B8C2BC] uppercase">
                TIPOLOGI
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F1EA]">
                {[
                  { id: "infrastruktur", label: "Infrastruktur" },
                  { id: "ekonomi", label: "Ekonomi" },
                  { id: "kesehatan", label: "Kesehatan" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onEnterDashboard(link.id)}
                      className="transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#B8C2BC] uppercase">
                ANALITIK
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F1EA]">
                {[
                  { id: "overview", label: "Peta Tipologi" },
                  { id: "clustering", label: "Clustering & PCA" },
                  { id: "data-mentah", label: "Data Mentah" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onEnterDashboard(link.id)}
                      className="transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#B8C2BC] uppercase">
                DOKUMENTASI
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F1EA]">
                {[
                  { id: "metodologi", label: "Metodologi Pipeline" },
                  { id: "about-us", label: "Tentang Tim" },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onEnterDashboard(link.id)}
                      className="transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto mt-14 max-w-[1320px] px-6 select-none sm:px-10"
          >
            <p className="text-[clamp(4.5rem,18vw,13.5rem)] leading-[0.82] font-semibold tracking-[-0.055em] text-white/[0.04]">
              siDesa
            </p>
          </div>

          <div className="mx-auto mt-6 flex max-w-[1320px] flex-col justify-between gap-2 border-t border-white/10 px-6 pt-6 text-xs text-[#B8C2BC] sm:flex-row sm:items-center sm:px-10">
            <p>&copy; 2026 siDesa Jawa Timur Analytics.</p>
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase">
              PODES &amp; BPS · JAWA TIMUR
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
