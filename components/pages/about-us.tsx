"use client"

import type React from "react"
import { ExternalLink, GitBranch, Globe, Mail, MapPin, MessageCircle } from "lucide-react"
import PageHeroBanner from "@/components/PageHeroBanner"

interface ContactItem {
  icon: React.ElementType
  title: string
  details: { text: string; href?: string }[]
}

interface TeamMember {
  name: string
  role: string
  email: string
}

export default function AboutUs() {
  const whatsappNumber = "6285806940713"
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Halo%20SiDesa,%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda.`

  const contactDetails: ContactItem[] = [
    {
      icon: Mail,
      title: "Email Tim",
      details: [
        {
          text: "naufalaqil@ds.student.pens.ac.id",
          href: "mailto:naufalaqil@ds.student.pens.ac.id",
        },
        {
          text: "daniarpriambodo11@ds.student.pens.ac.id",
          href: "mailto:daniarpriambodo11@ds.student.pens.ac.id",
        },
      ],
    },
    {
      icon: GitBranch,
      title: "Repositori Proyek",
      details: [
        {
          text: "github.com/daniarpriambodo09/projek_WAD",
          href: "https://github.com/daniarpriambodo09/projek_WAD",
        },
      ],
    },
    {
      icon: MapPin,
      title: "Alamat Kampus",
      details: [
        { text: "Politeknik Elektronika Negeri Surabaya (PENS)" },
        { text: "Jl. Raya ITS, Keputih, Sukolilo, Surabaya" },
      ],
    },
    {
      icon: Globe,
      title: "Platform Live",
      details: [
        {
          text: "sidesa-jatim.vercel.app",
          href: "https://sidesa-jatim.vercel.app",
        },
      ],
    },
  ]

  const teamMembers: TeamMember[] = [
    {
      name: "Rizky Diska Pratama",
      role: "Front End",
      email: "rizkydiskapratama@ds.student.pens.ac.id",
    },
    {
      name: "Daniar Priambodo",
      role: "Pemodelan Machine Learning",
      email: "daniarpriambodo11@ds.student.pens.ac.id",
    },
    {
      name: "Naufal Aqil",
      role: "Back End",
      email: "naufalaqil@ds.student.pens.ac.id",
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeroBanner
        image="/images/desa-pemukiman-lereng.jpg"
        imageAlt="Permukiman pedesaan lereng pegunungan Jawa"
        badge="Profil Platform"
        title="Tentang Kami"
        subtitle="Dashboard Analitik SiDesa — Sistem Informasi Tipologi Desa Berbasis Kecerdasan Artifisial untuk Perencanaan Wilayah Jawa Timur."
        meta={["Sains Data Terapan • PENS", "8.494 Desa Terpetakan"]}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">
          Tentang Dashboard SiDesa
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            Dashboard Analitik SiDesa adalah platform analisis data komprehensif yang
            dirancang untuk mendukung pengambilan keputusan pembangunan di tingkat desa.
            Dengan teknologi Artificial Intelligence dan Machine Learning, platform ini
            menyajikan pemetaan mendalam mengenai infrastruktur, ekonomi, kesehatan,
            pendidikan, lingkungan, dan kesiapan digital di wilayah Jawa Timur.
          </p>
          <p>
            Seluruh indikator terintegrasi dalam visualisasi spasial dan klasterisasi
            multidimensional sehingga pemerintah daerah dapat merumuskan intervensi
            berbasis data secara tepat sasaran.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-base font-semibold text-slate-900">
            Hubungi Kami
          </h2>
          <div className="space-y-4">
            {contactDetails.map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    {item.details.map((detail, idx) =>
                      detail.href ? (
                        <a
                          key={idx}
                          href={detail.href}
                          target={detail.href.startsWith("http") ? "_blank" : undefined}
                          rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mt-0.5 flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline"
                        >
                          <span>{detail.text}</span>
                          {detail.href.startsWith("http") && (
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          )}
                        </a>
                      ) : (
                        <p key={idx} className="text-sm text-slate-600">
                          {detail.text}
                        </p>
                      )
                    )}
                  </div>
                </div>
              )
            })}

            <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">WhatsApp</h3>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Hubungi via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-base font-semibold text-slate-900">
            Jam Operasional
          </h2>
          <div className="space-y-4 text-sm">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <h3 className="font-semibold text-slate-900">Hari Kerja</h3>
              <p className="mt-0.5 text-slate-600">Senin - Jumat: 08:00 - 17:00 WIB</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <h3 className="font-semibold text-slate-900">Hari Sabtu</h3>
              <p className="mt-0.5 text-slate-600">08:00 - 12:00 WIB</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <h3 className="font-semibold text-slate-900">
                Minggu &amp; Libur Nasional
              </h3>
              <p className="mt-0.5 text-slate-600">Tutup</p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="font-semibold text-slate-900">Dukungan Teknis</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Untuk pertanyaan teknis atau laporan bug, hubungi tim melalui email,
                telepon, atau WhatsApp selama jam operasional.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-base font-semibold text-slate-900">Tim Kami</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {teamMembers.map((member, index) => {
            const initials = member.name
              .split(" ")
              .slice(0, 2)
              .map((n) => n[0])
              .join("")
            return (
              <div
                key={index}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald-700">
                    {member.role}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {member.email}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
