"use client"

import {
  CheckCircle2,
  Cpu,
  Database,
  Search,
  Sliders,
  Sparkles,
} from "lucide-react"
import PageHeroBanner from "@/components/PageHeroBanner"

export default function Metodologi() {
  const metodologi = [
    {
      title: "Data Collection",
      desc: "Pengumpulan data multidimensional desa dari survei BPS dan API terstruktur.",
      icon: Database,
    },
    {
      title: "Data Cleaning",
      desc: "Pembersihan, standardisasi tipe data, dan validasi integritas atribut wilayah.",
      icon: Sparkles,
    },
    {
      title: "Exploratory Data Analysis",
      desc: "Analisis distribusi indikator ekonomi, infrastruktur, kesehatan, pendidikan, dan digital.",
      icon: Search,
    },
    {
      title: "Feature Engineering",
      desc: "Konstruksi skor komposit dan normalisasi fitur untuk meningkatkan akurasi pemetaan.",
      icon: Sliders,
    },
    {
      title: "Model Development",
      desc: "Penerapan K-Means Clustering dan PCA untuk merumuskan tipologi desa Jawa Timur.",
      icon: Cpu,
    },
    {
      title: "Validation & Testing",
      desc: "Evaluasi kualitas klaster serta integrasi visualisasi interaktif dan asisten AI.",
      icon: CheckCircle2,
    },
  ]

  const stackGroups = [
    {
      title: "Frontend",
      items: ["React.js / Next.js", "Tailwind CSS", "Recharts & Leaflet", "React Markdown"],
    },
    {
      title: "Backend",
      items: ["Node.js / Express", "Google Gemini API", "Supabase PostgreSQL", "REST API"],
    },
    {
      title: "Machine Learning",
      items: ["K-Means Clustering", "Principal Component Analysis", "Scikit-learn"],
    },
    {
      title: "Data Processing",
      items: ["CSV Data Pipeline", "Data Normalization", "Feature Engineering", "Pandas / NumPy"],
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeroBanner
        image="/images/desa-pertanian-bukit.jpg"
        imageAlt="Pertanian terasering perbukitan pedesaan Jawa"
        badge="Pipeline Data & Pemodelan"
        title="Metodologi Analitik"
        subtitle="Alur rekayasa data spasial, normalisasi indikator PODES, dan pemodelan klaster tipologi desa berbasis AI."
        meta={["6 Tahap Pipeline", "K-Means & Validasi Klaster"]}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {metodologi.map((step, idx) => {
          const Icon = step.icon
          return (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-300"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {step.desc}
              </p>
            </div>
          )
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Tech Stack</h2>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <h3 className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                {group.title}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Workflow Analitik</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            "Data diambil dari sumber resmi BPS dan PODES",
            "Data dibersihkan, dinormalisasi, dan divalidasi",
            "Analisis eksplorasi dilakukan per sektor wilayah",
            "Pengembangan model Clustering dan reduksi dimensi PCA",
            "Dashboard divisualisasikan dengan Recharts & peta Leaflet",
            "AI Chatbot terintegrasi untuk tanya jawab berbasis konteks",
          ].map((text, index) => (
            <div
              key={index}
              className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-mono text-xs font-bold text-white">
                {index + 1}
              </div>
              <p className="text-sm font-medium text-slate-700">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
