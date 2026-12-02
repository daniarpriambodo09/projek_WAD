"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  ArrowUpRight,
  Bot,
  Database,
  FileSpreadsheet,
  GitBranch,
  MapPin,
  Sparkles,
} from "lucide-react"

interface LandingIntroProps {
  onEnterDashboard: (targetPage?: string) => void
}

type DimensionGroup = "all" | "fisik" | "sosial" | "ekonomi"
type ArchetypeId = "klaster0" | "klaster2" | "klaster1" | "klaster3"
type PipelineId = "peta" | "clustering" | "csv" | "ai"

interface DimensionShowcaseItem {
  id: string
  index: string
  group: Exclude<DimensionGroup, "all">
  category: string
  title: string
  desc: string
  metricTag: string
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
    metricTag: "Konektivitas · Listrik · Akses",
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
    metricTag: "BUMDes · UMKM · Koperasi",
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
    metricTag: "Faskes · Air Bersih · Sanitasi",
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
    metricTag: "Konservasi · Mitigasi",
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
    metricTag: "BTS · Sinyal 4G · SID",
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
    metricTag: "Sekolah · Partisipasi SDM",
    image: "/images/desa-lereng-sumbing.jpg",
    imageAlt: "Panorama desa lereng gunung Jawa",
  },
]

const ARCHETYPES: {
  id: ArchetypeId
  label: string
  clusterTag: string
  summary: string
  scores: { dim: string; value: number }[]
}[] = [
  {
    id: "klaster0",
    label: "Agraris Berkembang",
    clusterTag: "Klaster 0 · 65,2% (5.542 desa)",
    summary:
      "Desa Agraris Berkembang mendominasi Jawa Timur dengan akses dasar sangat tinggi (91,7), namun rata-rata indeks pendidikan (25,9) dan ekonomi (48,8) masih perlu diperkuat.",
    scores: [
      { dim: "Infrastruktur", value: 91.7 },
      { dim: "Ekonomi", value: 48.8 },
      { dim: "Kesehatan", value: 65.5 },
      { dim: "Pendidikan", value: 25.9 },
      { dim: "Lingkungan", value: 60.3 },
      { dim: "Digital", value: 71.6 },
    ],
  },
  {
    id: "klaster2",
    label: "Industrial Maju",
    clusterTag: "Klaster 2 · 17,0% (1.445 desa)",
    summary:
      "Desa Industrial Maju mencatat skor ekonomi tertinggi (51,9) dan infrastruktur kuat (96,1), sehingga fokus kebijakan diarahkan pada ketahanan lingkungan (55,8).",
    scores: [
      { dim: "Infrastruktur", value: 96.1 },
      { dim: "Ekonomi", value: 51.9 },
      { dim: "Kesehatan", value: 67.2 },
      { dim: "Pendidikan", value: 29.9 },
      { dim: "Lingkungan", value: 55.8 },
      { dim: "Digital", value: 72.1 },
    ],
  },
  {
    id: "klaster1",
    label: "Urban Modern",
    clusterTag: "Klaster 1 · 9,2% (783 desa)",
    summary:
      "Desa Urban Modern unggul di infrastruktur (98,8), pendidikan (44,2), dan kesiapan digital (73,6), menjadi simpul pertumbuhan layanan publik sekitar kawasan perkotaan.",
    scores: [
      { dim: "Infrastruktur", value: 98.8 },
      { dim: "Ekonomi", value: 39.0 },
      { dim: "Kesehatan", value: 67.4 },
      { dim: "Pendidikan", value: 44.2 },
      { dim: "Lingkungan", value: 63.3 },
      { dim: "Digital", value: 73.6 },
    ],
  },
  {
    id: "klaster3",
    label: "Tertinggal Prioritas",
    clusterTag: "Klaster 3 · 8,5% (724 desa)",
    summary:
      "Desa Tertinggal Prioritas memerlukan intervensi afirmatif pada layanan kesehatan (50,6), pendidikan (22,4), dan kelembagaan ekonomi lokal (37,5).",
    scores: [
      { dim: "Infrastruktur", value: 93.1 },
      { dim: "Ekonomi", value: 37.5 },
      { dim: "Kesehatan", value: 50.6 },
      { dim: "Pendidikan", value: 22.4 },
      { dim: "Lingkungan", value: 60.9 },
      { dim: "Digital", value: 71.1 },
    ],
  },
]

const PIPELINE_STEPS: {
  id: PipelineId
  num: string
  page: string
  title: string
  detail: string
  ctaLabel: string
  icon: React.ElementType
}[] = [
  {
    id: "peta",
    num: "01",
    page: "overview",
    title: "Peta Geospasial Interaktif",
    detail:
      "Sebaran titik koordinat 8.494 desa di 31 kabupaten/kota lengkap dengan inspeksi profil tipologi per lokasi.",
    ctaLabel: "Buka Peta Tipologi",
    icon: MapPin,
  },
  {
    id: "clustering",
    num: "02",
    page: "clustering",
    title: "Klasterisasi K-Means & PCA",
    detail:
      "Segmentasi klaster multidimensional dan reduksi dimensi untuk membaca prioritas intervensi secara presisi.",
    ctaLabel: "Buka Analisis Clustering",
    icon: GitBranch,
  },
  {
    id: "csv",
    num: "03",
    page: "data-mentah",
    title: "Repositori Data Mentah CSV",
    detail:
      "Pencarian terstruktur, filter lintas klaster, dan ekspor langsung dataset indikator PODES tingkat desa.",
    ctaLabel: "Jelajahi Data Mentah",
    icon: Database,
  },
  {
    id: "ai",
    num: "04",
    page: "overview",
    title: "Asisten AI Kontekstual",
    detail:
      "Antarmuka tanya jawab berbasis Gemini yang membaca konteks agregat dan statistik sektoral Jawa Timur.",
    ctaLabel: "Coba di Dashboard",
    icon: Bot,
  },
]

function useInViewReveal(rootRef: React.RefObject<HTMLDivElement | null>) {
  const targetRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = targetRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { root: rootRef.current, threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootRef])

  return { targetRef, visible }
}

function useCountUp(target: number, active: boolean, durationMs = 1100): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target)
      return
    }

    let rafId = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, active, durationMs])

  return value
}

export default function LandingIntro({ onEnterDashboard }: LandingIntroProps) {
  const [activeGroup, setActiveGroup] = useState<DimensionGroup>("all")
  const [activeArchetype, setActiveArchetype] = useState<ArchetypeId>("klaster0")
  const [activePipeline, setActivePipeline] = useState<PipelineId>("peta")

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const heroBgRef = useRef<HTMLImageElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const heroMotionRef = useRef({ scale: 1.02, tx: 0, ty: 0 })

  const tentangReveal = useInViewReveal(scrollContainerRef)
  const dimensiReveal = useInViewReveal(scrollContainerRef)
  const pipelineReveal = useInViewReveal(scrollContainerRef)
  const footerReveal = useInViewReveal(scrollContainerRef)

  const countDesa = useCountUp(8494, tentangReveal.visible, 1250)
  const countKab = useCountUp(31, tentangReveal.visible, 950)
  const countDim = useCountUp(6, tentangReveal.visible, 800)

  const visibleDimensions =
    activeGroup === "all"
      ? DIMENSIONS
      : DIMENSIONS.filter((item) => item.group === activeGroup)

  const currentArchetype =
    ARCHETYPES.find((a) => a.id === activeArchetype) ?? ARCHETYPES[0]
  const currentPipeline =
    PIPELINE_STEPS.find((p) => p.id === activePipeline) ?? PIPELINE_STEPS[0]

  const applyHeroTransform = () => {
    const heroImg = heroBgRef.current
    if (!heroImg) return
    const { scale, tx, ty } = heroMotionRef.current
    heroImg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`
  }

  const handleScroll = () => {
    const scroller = scrollContainerRef.current
    if (!scroller) return
    const vh = scroller.clientHeight || 800
    const heroProgress = Math.min(1, Math.max(0, scroller.scrollTop / vh))
    heroMotionRef.current.scale = 1.02 + heroProgress * 0.07
    applyHeroTransform()

    if (progressBarRef.current) {
      const maxScroll = scroller.scrollHeight - scroller.clientHeight
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / maxScroll)) : 0
      progressBarRef.current.style.transform = `scaleX(${ratio})`
    }
  }

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = (e.clientX / rect.width - 0.5) * 2
    const ny = (e.clientY / rect.height - 0.5) * 2
    heroMotionRef.current.tx = -nx * 10
    heroMotionRef.current.ty = -ny * 7
    applyHeroTransform()
  }

  const handleHeroMouseLeave = () => {
    heroMotionRef.current.tx = 0
    heroMotionRef.current.ty = 0
    applyHeroTransform()
  }

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className="h-screen w-full overflow-y-auto scroll-smooth bg-[#F6F4EF] text-[#141A17] selection:bg-[#1F4D3A] selection:text-[#F6F4EF]"
    >
      {/* Top Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full origin-left bg-[#34D399] transition-transform duration-75 ease-out"
        />
      </div>

      {/* Section 1: Full-Bleed Architectural Hero ("House" Aesthetic + Choreographed Motion) */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0E1511]"
      >
        <img
          ref={heroBgRef}
          src="/images/landing-sidesa-hills.jpg"
          alt="Lanskap perbukitan berkabut dan lembah hijau pedesaan Jawa Timur"
          style={{ transform: "translate3d(0px, 0px, 0) scale(1.02)" }}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-out will-change-transform"
        />

        {/* Delicate Drifting Atmospheric Mist Layer */}
        <div
          aria-hidden="true"
          className="animate-mist-drift pointer-events-none absolute -inset-12 bg-[radial-gradient(ellipse_at_68%_32%,rgba(244,241,234,0.18)_0%,rgba(200,211,204,0.06)_42%,transparent_72%)] blur-2xl will-change-transform"
        />

        {/* Directional Atmospheric Scrims */}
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
        <header className="animate-hero-fade-down relative z-20 mx-auto flex w-full max-w-[1320px] items-center justify-between px-6 py-6 sm:px-10">
          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="flex items-center gap-2.5 text-left text-[#F8F7F4] transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 p-1.5 backdrop-blur-sm">
              <img
                src="/logo/LOGO.png"
                alt="Logo SiDesa"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-[15px] font-medium tracking-tight text-[#F8F7F4]">
              SiDesa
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
            className="inline-flex h-9 shrink-0 items-center rounded-full bg-[#F4F1EA] px-5 text-xs font-semibold text-[#141A17] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            Masuk Dashboard
          </button>
        </header>

        {/* Left-Third Asymmetric Choreographed Copy Column */}
        <div className="relative z-20 mx-auto my-auto w-full max-w-[1320px] px-6 py-12 sm:px-10">
          <div className="max-w-[560px]">
            <span
              style={{ animationDelay: "120ms" }}
              className="animate-hero-mask-up inline-flex items-center rounded-full border border-white/20 bg-[#121C18]/65 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F4F1EA] uppercase backdrop-blur-md"
            >
              JAWA TIMUR · 8.494 DESA
            </span>

            <h1 className="mt-5 text-4xl font-medium tracking-[-0.025em] leading-[1.08] text-white sm:text-5xl lg:text-[60px]">
              <span
                style={{ animationDelay: "220ms" }}
                className="animate-hero-mask-up block"
              >
                Tipologi Desa Jawa Timur,
              </span>
              <span
                style={{ animationDelay: "340ms" }}
                className="animate-hero-mask-up block"
              >
                Dalam Satu Peta.
              </span>
            </h1>

            <p
              style={{ animationDelay: "460ms" }}
              className="animate-hero-mask-up mt-5 max-w-[44ch] text-sm leading-[1.62] text-[#F4F1EA]/90 sm:text-[15px]"
            >
              Telusuri delapan ribu desa dari lereng hingga pesisir—dipetakan
              melalui enam dimensi pembangunan, klasterisasi K-Means, dan
              analitik spasial.
            </p>

            <div
              style={{ animationDelay: "560ms" }}
              className="animate-hero-mask-up mt-8 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => onEnterDashboard("overview")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] px-6 py-3 text-sm font-semibold text-[#141A17] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Masuk ke Dashboard</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

        {/* Centered Bottom Animated Scroll Cue */}
        <div className="relative z-20 flex flex-col items-center gap-2 pb-6">
          <a
            href="#tentang"
            className="text-[10px] font-medium tracking-[0.22em] text-[#F4F1EA]/85 uppercase transition-colors hover:text-white"
          >
            GULIR UNTUK MEMULAI
          </a>
          <span
            aria-hidden="true"
            className="relative h-7 w-px overflow-hidden bg-white/25"
          >
            <span className="animate-scroll-drop absolute inset-x-0 top-0 h-3 w-full bg-[#34D399]" />
          </span>
        </div>
      </section>

      {/* Section 2: Editorial Overview + Tactile Typology Bento Preview (#F6F4EF) */}
      <section id="tentang" className="py-20 sm:py-28">
        <div
          ref={tentangReveal.targetRef}
          className={`mx-auto max-w-[1320px] px-6 transition-all duration-700 ease-out sm:px-10 ${
            tentangReveal.visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Narrative & Count-Up 2x2 Tabular Stats */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#4A554F] uppercase">
                TENTANG SIDESA
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] leading-[1.14] text-[#141A17] sm:text-4xl">
                Membaca karakter desa sebelum merumuskan kebijakan.
              </h2>

              <div className="mt-5 space-y-4 text-[15px] leading-[1.68] text-[#3A443F]">
                <p>
                  Setiap wilayah pedesaan memiliki tantangan geografis, daya
                  dukung ekonomi, serta akses layanan dasar yang berbeda.{" "}
                  <strong className="font-semibold text-[#141A17]">
                    SiDesa
                  </strong>{" "}
                  menyatukan data survei PODES dan statistik BPS ke dalam satu
                  kanvas analitik yang jernih.
                </p>
                <p>
                  Bandingkan profil antarklaster secara interaktif pada panel
                  simulasi, lalu telusuri setiap desa pada peta geospasial di
                  dalam dashboard.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-2 divide-y divide-[#141A17]/12 border-y border-[#141A17]/12">
                {[
                  {
                    value: countDesa.toLocaleString("id-ID"),
                    label: "Desa Terpetakan",
                  },
                  {
                    value: countKab.toString(),
                    label: "Kabupaten & Kota",
                  },
                  {
                    value: countDim.toString(),
                    label: "Dimensi Pembangunan",
                  },
                  { value: "K-Means", label: "Clustering + PCA" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`py-4 ${
                      i % 2 === 1
                        ? "border-l border-[#141A17]/12 pl-5"
                        : "pr-4"
                    }`}
                  >
                    <p className="font-mono text-2xl font-medium tracking-tight text-[#141A17] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#4A554F]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Tactile Architectural Bento Preview */}
            <div className="rounded-3xl border border-[#141A17]/10 bg-[#EAE6DC]/75 p-3 sm:p-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                {/* Dark Moss Anchor Metric Tile */}
                <div className="flex flex-col justify-between rounded-2xl bg-[#122019] p-5 text-[#F4F1EA] sm:col-span-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#C8D3CC] uppercase">
                      DISTRIBUSI KLASTER JAWA TIMUR
                    </p>
                    <p className="mt-2 font-mono text-4xl font-medium tracking-tight text-white tabular-nums">
                      {countDesa.toLocaleString("id-ID")}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C8D3CC]">
                      Desa dikelompokkan ke dalam 4 tipologi utama
                    </p>
                  </div>

                  {/* Animated 4-Segment Real Cluster Bar */}
                  <div className="mt-6">
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{
                          width: tentangReveal.visible ? "65.2%" : "0%",
                        }}
                        className="h-full bg-[#34D399] transition-[width] duration-1000 ease-out"
                      />
                      <div
                        style={{
                          width: tentangReveal.visible ? "17.0%" : "0%",
                          transitionDelay: "120ms",
                        }}
                        className="h-full bg-[#D99B52] transition-[width] duration-1000 ease-out"
                      />
                      <div
                        style={{
                          width: tentangReveal.visible ? "9.2%" : "0%",
                          transitionDelay: "240ms",
                        }}
                        className="h-full bg-[#60A5FA] transition-[width] duration-1000 ease-out"
                      />
                      <div
                        style={{
                          width: tentangReveal.visible ? "8.5%" : "0%",
                          transitionDelay: "360ms",
                        }}
                        className="h-full bg-[#FB7185] transition-[width] duration-1000 ease-out"
                      />
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] text-[#C8D3CC]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                        K0 · 65,2%
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#D99B52]" />
                        K2 · 17,0%
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                        K1 · 9,2%
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#FB7185]" />
                        K3 · 8,5%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Rural Photograph Tile */}
                <div className="group relative min-h-[185px] overflow-hidden rounded-2xl border border-[#141A17]/10 bg-[#122019] sm:col-span-6">
                  <img
                    src="/images/desa-terasering-pagi.jpg"
                    alt="Terasering pedesaan Jawa Timur pada pagi hari"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1511]/85 via-[#0E1511]/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#C8D3CC] uppercase">
                      7°15&apos;S · 112°45&apos;E
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      Provinsi Jawa Timur
                    </p>
                  </div>
                </div>

                {/* Interactive Archetype Profile Simulator */}
                <div className="rounded-2xl border border-[#141A17]/10 bg-white p-5 sm:col-span-12">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141A17]/10 pb-3.5">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#4A554F] uppercase">
                        SIMULASI PROFIL TIPOLOGI
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[#141A17]">
                        Bandingkan Indeks 6 Dimensi per Klaster
                      </h3>
                    </div>

                    <span className="rounded-full bg-[#F6F4EF] px-3 py-1 font-mono text-[11px] font-medium text-[#1F4D3A]">
                      {currentArchetype.clusterTag}
                    </span>
                  </div>

                  {/* Interactive Tabs */}
                  <div
                    role="tablist"
                    aria-label="Pilih arketipe tipologi desa"
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {ARCHETYPES.map((arch) => {
                      const isActive = activeArchetype === arch.id
                      return (
                        <button
                          key={arch.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveArchetype(arch.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-[#141A17] text-[#F6F4EF]"
                              : "bg-[#F6F4EF] text-[#3A443F] hover:bg-[#E6E2D8] hover:text-[#141A17]"
                          }`}
                        >
                          {arch.label}
                        </button>
                      )
                    })}
                  </div>

                  {/* 6 Animated Dimension Score Bars */}
                  <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {currentArchetype.scores.map((item) => (
                      <div key={item.dim}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#141A17]">
                            {item.dim}
                          </span>
                          <span className="font-mono font-semibold text-[#1F4D3A] tabular-nums">
                            {item.value}/100
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8DF]">
                          <div
                            style={{ width: `${item.value}%` }}
                            className="h-full rounded-full bg-[#1F4D3A] transition-[width] duration-500 ease-out"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p
                    key={activeArchetype}
                    className="animate-panel-reveal mt-4 border-t border-[#141A17]/10 pt-3.5 text-xs leading-relaxed text-[#3A443F] sm:text-sm"
                  >
                    {currentArchetype.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Asymmetric Editorial Magazine Grid (#dimensi) */}
      <section
        id="dimensi"
        className="border-t border-[#141A17]/10 py-20 sm:py-24"
      >
        <div
          ref={dimensiReveal.targetRef}
          className={`mx-auto max-w-[1320px] px-6 transition-all duration-700 ease-out sm:px-10 ${
            dimensiReveal.visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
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
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:text-[13px] ${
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

          <div
            className={`mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 ${
              activeGroup === "all" ? "lg:grid-cols-3" : "lg:grid-cols-2"
            }`}
          >
            {visibleDimensions.map((dim, idx) => {
              const isWide =
                activeGroup === "all" && (idx === 0 || idx === 3 || idx === 4)
              return (
                <button
                  key={`${activeGroup}-${dim.id}`}
                  type="button"
                  onClick={() => onEnterDashboard(dim.id)}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className={`animate-panel-reveal group flex flex-col text-left focus:outline-none ${
                    isWide ? "lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl border border-[#141A17]/10 bg-[#E6E2D8] ${
                      activeGroup === "all"
                        ? "h-[220px] sm:h-[235px] lg:h-[270px]"
                        : "h-[220px] sm:h-[250px] lg:h-[300px]"
                    }`}
                  >
                    <img
                      src={dim.image}
                      alt={dim.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E1511]/85 via-[#0E1511]/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <span className="font-mono text-[11px] tracking-[0.1em] text-[#F4F1EA] uppercase">
                        {dim.index} · {dim.id}
                      </span>
                      <span className="rounded-full bg-[#0E1511]/85 px-2.5 py-1 font-mono text-[10px] text-[#F4F1EA] backdrop-blur-sm">
                        {dim.metricTag}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#141A17] transition-colors group-hover:text-[#1F4D3A]">
                      {dim.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#4A554F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1F4D3A]" />
                  </div>

                  <span className="mt-1.5 block h-px w-0 bg-[#1F4D3A] transition-all duration-300 group-hover:w-full" />

                  <p className="mt-2 font-mono text-xs text-[#4A554F]">
                    {dim.category}
                  </p>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#3A443F]">
                    {dim.desc}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Deep Forest Interactive Pipeline Explorer (#metodologi) */}
      <section
        id="metodologi"
        className="border-y border-white/10 bg-[#101914] py-20 text-[#F4F1EA] sm:py-28"
      >
        <div
          ref={pipelineReveal.targetRef}
          className={`mx-auto max-w-[1320px] px-6 transition-all duration-700 ease-out sm:px-10 ${
            pipelineReveal.visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Selectable Pipeline Rows */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8D3CC] uppercase">
                ARSITEKTUR &amp; METODOLOGI
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] leading-[1.14] text-white sm:text-4xl">
                Dari data mentah PODES hingga keputusan spasial.
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-[#C8D3CC] sm:text-[15px]">
                Pilih salah satu tahap pipeline di bawah ini untuk melihat
                pratinjau antarmuka analitiknya sebelum masuk ke dashboard.
              </p>

              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {PIPELINE_STEPS.map((step) => {
                  const Icon = step.icon
                  const isActive = activePipeline === step.id
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActivePipeline(step.id)}
                      className={`flex w-full items-start gap-4 px-4 py-4 text-left transition-all duration-200 ${
                        isActive
                          ? "border-l-2 border-[#F4F1EA] bg-white/[0.06]"
                          : "border-l-2 border-transparent hover:bg-white/[0.03]"
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-xs text-[#C8D3CC]">
                        {step.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0 text-[#34D399]" />
                          <span className="text-sm font-semibold text-white sm:text-base">
                            {step.title}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#C8D3CC] sm:text-sm">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right Dynamic Visual Preview Stage */}
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#16231C] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#121D17] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[#34D399]">
                    {currentPipeline.num}
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {currentPipeline.title}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#C8D3CC]">
                  PRATINJAU MODUL
                </span>
              </div>

              {/* Dynamic Animated Preview Canvas */}
              <div key={activePipeline} className="animate-panel-reveal p-5 sm:p-6">
                {activePipeline === "peta" && (
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0E1511] p-5">
                    <img
                      src="/images/desa-lereng-sumbing.jpg"
                      alt="Pratinjau geospasial Jawa Timur"
                      className="absolute inset-0 h-full w-full object-cover opacity-20"
                    />
                    <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-12">
                      <div className="rounded-xl border border-white/12 bg-[#0E1511]/85 p-4 backdrop-blur-md sm:col-span-7">
                        <p className="font-mono text-[10px] tracking-[0.12em] text-[#C8D3CC] uppercase">
                          SEBARAN KOORDINAT JATIM
                        </p>
                        <svg
                          viewBox="0 0 260 120"
                          className="mt-3 h-32 w-full"
                          aria-hidden="true"
                        >
                          <path
                            d="M18,78 C55,65 82,42 128,46 C172,50 202,34 244,58 L235,96 C188,92 135,102 82,95 Z"
                            fill="rgba(52, 211, 153, 0.1)"
                            stroke="rgba(52, 211, 153, 0.4)"
                            strokeWidth="1.2"
                          />
                          {/* Expanding pulse ripples on primary cluster hubs */}
                          <circle
                            cx="118"
                            cy="68"
                            r="6"
                            fill="none"
                            stroke="#34D399"
                            strokeWidth="1.2"
                            className="animate-map-ripple"
                          />
                          <circle
                            cx="206"
                            cy="62"
                            r="6"
                            fill="none"
                            stroke="#D99B52"
                            strokeWidth="1.2"
                            style={{ animationDelay: "900ms" }}
                            className="animate-map-ripple"
                          />
                          <circle cx="52" cy="76" r="4" fill="#34D399" />
                          <circle cx="88" cy="64" r="4.5" fill="#D99B52" />
                          <circle cx="118" cy="68" r="5" fill="#34D399" />
                          <circle cx="152" cy="58" r="4" fill="#34D399" />
                          <circle cx="176" cy="72" r="4.5" fill="#94A3B8" />
                          <circle cx="206" cy="62" r="4" fill="#D99B52" />
                          <circle cx="134" cy="82" r="4" fill="#D99B52" />
                        </svg>
                      </div>

                      <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#0E1511]/90 p-4 backdrop-blur-md sm:col-span-5">
                        <div>
                          <span className="font-mono text-[10px] text-[#34D399]">
                            INSPEKSI DESA
                          </span>
                          <p className="mt-1 text-sm font-semibold text-white">
                            Kec. Sukapura · Probolinggo
                          </p>
                          <p className="mt-1 text-xs text-[#C8D3CC]">
                            Klaster 1 · Agrikultur Pegunungan
                          </p>
                        </div>
                        <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 font-mono text-[11px] text-[#F4F1EA]">
                          <div className="flex justify-between">
                            <span>Ekologi</span>
                            <span className="text-[#34D399]">87,4</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Infrastruktur</span>
                            <span>71,2</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activePipeline === "clustering" && (
                  <div className="rounded-xl border border-white/10 bg-[#0E1511] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-[#C8D3CC] uppercase">
                        PROYEKSI PCA · K-MEANS (K = 4)
                      </p>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-[#F4F1EA]">
                        8.494 titik terpetakan
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 360 150"
                      className="mt-4 h-40 w-full"
                      aria-hidden="true"
                    >
                      <line
                        x1="32"
                        y1="126"
                        x2="340"
                        y2="126"
                        stroke="rgba(255,255,255,0.2)"
                      />
                      <line
                        x1="32"
                        y1="16"
                        x2="32"
                        y2="126"
                        stroke="rgba(255,255,255,0.2)"
                      />
                      {[
                        [245, 36],
                        [262, 48],
                        [278, 32],
                        [292, 52],
                        [255, 58],
                        [270, 42],
                        [305, 44],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={`k0-${idx}`}
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#34D399"
                          style={{ animationDelay: `${idx * 45}ms` }}
                          className="animate-dot-pop"
                        />
                      ))}
                      {[
                        [156, 68],
                        [172, 78],
                        [188, 62],
                        [142, 82],
                        [196, 84],
                        [166, 92],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={`k1-${idx}`}
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#D99B52"
                          style={{ animationDelay: `${180 + idx * 45}ms` }}
                          className="animate-dot-pop"
                        />
                      ))}
                      {[
                        [68, 96],
                        [84, 108],
                        [98, 92],
                        [76, 114],
                        [110, 105],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={`k2-${idx}`}
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#94A3B8"
                          style={{ animationDelay: `${340 + idx * 45}ms` }}
                          className="animate-dot-pop"
                        />
                      ))}
                    </svg>
                  </div>
                )}

                {activePipeline === "csv" && (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0E1511]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#C8D3CC]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileSpreadsheet className="h-3.5 w-3.5 text-[#34D399]" />
                        cluster_tipologi_fix.csv
                      </span>
                      <span>8.494 baris</span>
                    </div>
                    <div className="divide-y divide-white/10 text-xs">
                      {[
                        {
                          desa: "Desa Mojoagung",
                          kab: "Kab. Jombang",
                          klaster: "Klaster 0",
                          skor: "86,4",
                        },
                        {
                          desa: "Desa Ngadas",
                          kab: "Kab. Malang",
                          klaster: "Klaster 1",
                          skor: "72,1",
                        },
                        {
                          desa: "Desa Prigi",
                          kab: "Kab. Trenggalek",
                          klaster: "Klaster 1",
                          skor: "69,8",
                        },
                      ].map((row, idx) => (
                        <div
                          key={row.desa}
                          style={{ animationDelay: `${idx * 70}ms` }}
                          className="animate-panel-reveal flex items-center justify-between px-4 py-3 text-[#F4F1EA]"
                        >
                          <div>
                            <p className="font-medium text-white">{row.desa}</p>
                            <p className="text-[11px] text-[#C8D3CC]">
                              {row.kab}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 font-mono text-[11px]">
                            <span className="rounded bg-white/10 px-2 py-0.5 text-[#C8D3CC]">
                              {row.klaster}
                            </span>
                            <span className="font-semibold text-[#34D399]">
                              {row.skor}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activePipeline === "ai" && (
                  <div className="space-y-3 rounded-xl border border-white/10 bg-[#0E1511] p-5 text-xs sm:text-sm">
                    <div className="animate-panel-reveal ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-2.5 text-[#F4F1EA]">
                      Kabupaten mana yang memiliki klaster prioritas infrastruktur tertinggi?
                    </div>
                    <div
                      style={{ animationDelay: "120ms" }}
                      className="animate-panel-reveal max-w-[90%] rounded-2xl rounded-bl-sm border border-[#34D399]/30 bg-[#122019] px-4 py-3 text-[#F4F1EA]"
                    >
                      <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#34D399] uppercase">
                        <Sparkles className="h-3 w-3" />
                        ASISTEN AI SIDESA
                      </p>
                      <p className="mt-1.5 leading-relaxed text-[#C8D3CC]">
                        Berdasarkan klaster tipologi, wilayah pegunungan selatan
                        dan kepulauan menunjukkan porsi Klaster 2 terbesar pada
                        dimensi konektivitas jalan serta menara BTS.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Contextual Footer Action Inside Stage */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#121D17] px-5 py-4">
                <p className="max-w-md text-xs text-[#C8D3CC]">
                  {currentPipeline.detail}
                </p>
                <button
                  type="button"
                  onClick={() => onEnterDashboard(currentPipeline.page)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F4F1EA] px-4 py-2 text-xs font-semibold text-[#141A17] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>{currentPipeline.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Cinematic Full-Bleed Pre-Footer CTA & Architectural Footer */}
      <footer className="overflow-hidden bg-[#0B110E] text-[#F4F1EA]">
        <div className="relative overflow-hidden py-24 sm:py-32">
          <img
            src="/images/desa-lereng-sumbing.jpg"
            alt="Panorama pegunungan desa Jawa Timur"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0B110E]/90 via-[#0E1813]/75 to-[#0B110E]/95"
          />

          <div
            ref={footerReveal.targetRef}
            className={`relative z-10 mx-auto max-w-[1320px] px-6 text-center transition-all duration-700 ease-out sm:px-10 ${
              footerReveal.visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8D3CC] uppercase">
              MULAI EKSPLORASI
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl">
              Masuki peta lengkap desa Jawa Timur.
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-[#F4F1EA]/90 sm:text-base">
              Filter kabupaten hingga tingkat kecamatan, inspeksi skor antar
              klaster, dan ajukan pertanyaan langsung kepada Asisten AI SiDesa.
            </p>
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => onEnterDashboard("overview")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] px-7 py-3.5 text-sm font-semibold text-[#141A17] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Buka Dashboard SiDesa</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-14 pb-8">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/10 p-1">
                  <img
                    src="/logo/LOGO.png"
                    alt="Logo SiDesa"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="text-sm font-medium text-white">SiDesa</span>
              </div>
              <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[#C8D3CC]">
                Sistem Informasi Tipologi Desa Jawa Timur — D4 Sains Data
                Terapan, Politeknik Elektronika Negeri Surabaya.
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#C8D3CC] uppercase">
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
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#C8D3CC] uppercase">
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
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#C8D3CC] uppercase">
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
              SiDesa
            </p>
          </div>

          <div className="mx-auto mt-6 flex max-w-[1320px] flex-col justify-between gap-2 border-t border-white/10 px-6 pt-6 text-xs text-[#C8D3CC] sm:flex-row sm:items-center sm:px-10">
            <p>&copy; 2026 SiDesa Jawa Timur Analytics.</p>
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase">
              PODES &amp; BPS · JAWA TIMUR
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
