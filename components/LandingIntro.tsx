"use client"

import type React from "react"
import {
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  Database,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Layers,
  Leaf,
  MapPin,
  TrendingUp,
  Wifi,
} from "lucide-react"

interface LandingIntroProps {
  onEnterDashboard: (targetPage?: string) => void
}

const DIMENSIONS = [
  {
    id: "infrastruktur",
    title: "Infrastruktur",
    desc: "Konektivitas jalan desa, sarana dasar permukiman, elektrifikasi, dan aksesibilitas wilayah.",
    icon: Building2,
    badge: "Sarana & Akses",
  },
  {
    id: "ekonomi",
    title: "Ekonomi",
    desc: "Produktivitas lahan, kelembagaan BUMDes, koperasi, dan kesejahteraan ekonomi warga desa.",
    icon: TrendingUp,
    badge: "UMKM & BUMDes",
  },
  {
    id: "kesehatan",
    title: "Kesehatan",
    desc: "Sebaran puskesmas & posyandu, tenaga medis, kualitas air bersih, dan sanitasi lingkungan.",
    icon: HeartPulse,
    badge: "Layanan Primer",
  },
  {
    id: "pendidikan",
    title: "Pendidikan",
    desc: "Cakupan satuan pendidikan dasar hingga menengah serta literasi sumber daya manusia desa.",
    icon: GraduationCap,
    badge: "SDM & Literasi",
  },
  {
    id: "lingkungan",
    title: "Lingkungan",
    desc: "Kualitas tutupan hijau, konservasi lahan pegunungan, serta ketahanan terhadap bencana.",
    icon: Leaf,
    badge: "Ekologi Desa",
  },
  {
    id: "digital",
    title: "Digital",
    desc: "Jangkauan sinyal seluler, akses internet publik, dan kesiapan digitalisasi tata kelola desa.",
    icon: Wifi,
    badge: "Transformasi SID",
  },
]

const FEATURES = [
  {
    title: "Peta Geospasial Interaktif",
    desc: "Visualisasi sebaran desa di seluruh Jawa Timur lengkap dengan koordinat dan profil klaster per lokasi.",
    icon: MapPin,
  },
  {
    title: "Klasterisasi Machine Learning",
    desc: "Pemodelan K-Means Clustering dan reduksi dimensi PCA untuk memetakan tipologi dan prioritas intervensi.",
    icon: GitBranch,
  },
  {
    title: "Repositori Data Mentah CSV",
    desc: "Eksplorasi dan unduh data indikator desa tingkat kabupaten, kecamatan, hingga desa secara transparan.",
    icon: Database,
  },
  {
    title: "Asisten AI siDesa",
    desc: "Tanya jawab interaktif berbasis Gemini AI yang memahami konteks statistik dan karakteristik tipologi desa.",
    icon: Bot,
  },
]

export default function LandingIntro({ onEnterDashboard }: LandingIntroProps) {
  return (
    <div className="h-screen w-full overflow-y-auto scroll-smooth bg-slate-50 text-slate-900">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-1.5">
              <img
                src="/logo/LOGO.png"
                alt="Logo siDesa"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-tight text-slate-900">
                siDesa
              </p>
              <p className="truncate text-[11px] font-medium text-slate-600">
                Jawa Timur Analytics
              </p>
            </div>
          </div>

          <nav
            aria-label="Navigasi Halaman Awal"
            className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex"
          >
            <a href="#tentang" className="transition-colors hover:text-emerald-700">
              Tentang
            </a>
            <a href="#dimensi" className="transition-colors hover:text-emerald-700">
              Dimensi
            </a>
            <a href="#fitur" className="transition-colors hover:text-emerald-700">
              Fitur Utama
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:px-4 sm:text-sm"
          >
            <span>Masuk Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Full-Viewport Hero Section */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-slate-950 py-14 sm:py-20">
        <img
          src="/images/landing-sidesa-hills.jpg"
          alt="Lanskap perbukitan berkabut dan pepohonan hijau pedesaan"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Strong Multi-Layer Dark Emerald Scrim for >7:1 Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#04120C]/85 via-[#061A12]/72 to-[#04120C]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,18,12,0.58)_0%,rgba(4,18,12,0.18)_70%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Sistem Informasi Tipologi Desa • Provinsi Jawa Timur
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              siDesa
            </h1>
            <p className="mt-2 text-xl font-bold leading-snug text-emerald-200 sm:text-2xl lg:text-3xl">
              Pemetaan &amp; Analisis Tipologi Pembangunan Desa Jawa Timur
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
              Platform analitik geospasial dan Machine Learning (<strong className="font-semibold text-white">K-Means Clustering &amp; PCA</strong>) yang memetakan{" "}
              <strong className="font-semibold text-white">8.494 desa di 38 Kabupaten/Kota Jawa Timur</strong>{" "}
              lintas 6 dimensi pembangunan untuk mendukung perumusan kebijakan dan intervensi wilayah berbasis data.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onEnterDashboard("overview")}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-500 sm:text-base"
              >
                <span>Masuk ke Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onEnterDashboard("metodologi")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-slate-950/75 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-slate-900/90 sm:text-base"
              >
                <BookOpen className="h-4 w-4 text-emerald-300" />
                <span>Pelajari Metodologi</span>
              </button>
            </div>
          </div>

          {/* 4 Stat Highlights */}
          <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
            {[
              { value: "8.494", label: "Desa Terpetakan" },
              { value: "38", label: "Kabupaten & Kota" },
              { value: "6", label: "Dimensi Analisis" },
              { value: "AI & GIS", label: "Clustering & Asisten AI" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-md sm:p-5"
              >
                <p className="font-mono text-2xl font-extrabold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-200 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Layers className="h-3.5 w-3.5" />
                Tentang Platform
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Mengapa siDesa Dibangun?
              </h2>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base lg:col-span-7">
              <p>
                Setiap desa memiliki karakteristik geografis, ekonomi, sosial, dan ketahanan lingkungan yang berbeda.{" "}
                <strong className="font-semibold text-slate-900">siDesa</strong> mengintegrasikan data PODES dan BPS ke dalam klaster tipologi agar ketimpangan antarwilayah mudah dibaca secara visual.
              </p>
              <p>
                Dari peta interaktif hingga analisis klaster per sektor, pemangku kebijakan dapat langsung menelusuri desa mana yang membutuhkan prioritas intervensi di bidang tertentu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Clickable Dimensions */}
      <section id="dimensi" className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                6 Dimensi Tipologi Pembangunan
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Pilih salah satu dimensi di bawah ini untuk langsung membuka dashboard analitiknya.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnterDashboard("overview")}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <span>Lihat Ringkasan Tipologi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIMENSIONS.map((dim) => {
              const Icon = dim.icon
              return (
                <button
                  key={dim.id}
                  type="button"
                  onClick={() => onEnterDashboard(dim.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {dim.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                      {dim.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {dim.desc}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <span>Buka Dashboard {dim.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="fitur" className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Fitur Analitik Utama
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Dirancang agar eksplorasi data ribuan desa tetap cepat, akurat, dan mudah dipahami.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feat) => {
              const Icon = feat.icon
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {feat.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA & Footer */}
      <section className="bg-[#062117] py-12 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Siap Menjelajahi Tipologi Desa Jawa Timur?
            </h2>
            <p className="mt-1 text-sm text-emerald-100">
              Masuk ke dashboard interaktif untuk memfilter wilayah, melihat klaster ML, dan bertanya ke Asisten AI.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEnterDashboard("overview")}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition-colors hover:bg-emerald-400"
          >
            <span>Buka Dashboard Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-6xl border-t border-white/15 px-4 pt-6 text-center text-xs text-slate-200 sm:px-6 lg:px-8">
          siDesa — D4 Sains Data Terapan, Politeknik Elektronika Negeri Surabaya (PENS)
        </div>
      </section>
    </div>
  )
}
