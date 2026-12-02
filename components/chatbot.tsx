"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import { MessageSquare, RotateCcw, Send, Sparkles, X } from "lucide-react"
import { useChatbotContext } from "@/context/ChatbotContext"

interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Halo! Saya adalah AI Assistant SiDesa. Tanyakan apa saja tentang data desa, analisis, atau insights yang Anda butuhkan.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Di dalam komponen Chatbot()
  const { pageContext } = useChatbotContext();

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    } else if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: userMessage, timestamp: new Date() }]);
    setLoading(true);

    const isTipologi = pageContext.pageId === "overview";
    const isInfrastruktur = pageContext.pageId === "infrastruktur";
    const isKesehatan = pageContext.pageId === "kesehatan";
    const isPendidikan = pageContext.pageId === "pendidikan";
    const isLingkungan = pageContext.pageId === "lingkungan";
    const isEkonomi = pageContext.pageId === "ekonomi";
    const isDigital = pageContext.pageId === "digital";

    // === BANGUN PROMPT DENGAN KONTEKS ===
    const { pageTitle, filters, visibleDataSummary } = pageContext;

    let contextStr = `Pengguna sedang melihat halaman: "${pageTitle}".\n`;
    if (filters.kabupaten) contextStr += `Kabupaten: ${filters.kabupaten}\n`;
    if (filters.kecamatan) contextStr += `Kecamatan: ${filters.kecamatan}\n`;
    if (filters.desa) contextStr += `Desa: ${filters.desa}\n`;

    if (visibleDataSummary) {
      contextStr += `\nRingkasan data:\n`;
      contextStr += `- Wilayah: ${visibleDataSummary.wilayah}\n`;
      contextStr += `- Jumlah desa: ${visibleDataSummary.jumlah_desa}\n`;

      const domain = isInfrastruktur 
        ? "infrastruktur" 
        : isKesehatan 
        ? "kesehatan" 
        : isPendidikan 
        ? "pendidikan" 
        : "kinerja";

      // === RATA-RATA SKOR ===
      if (visibleDataSummary.rata_rata_skor) {
        const skor = visibleDataSummary.rata_rata_skor;
        if (isInfrastruktur) {
          contextStr += `- Rata-rata skor infrastruktur:\n`;
          contextStr += `  • Listrik: ${skor.listrik?.toFixed(1) || "–"}\n`;
          contextStr += `  • Sanitasi: ${skor.sanitasi?.toFixed(1) || "–"}\n`;
          contextStr += `  • Air: ${skor.air?.toFixed(1) || "–"}\n`;
          contextStr += `  • Transportasi: ${skor.transportasi?.toFixed(1) || "–"}\n`;
        } else if (isKesehatan) {
          contextStr += `- Rata-rata skor kesehatan:\n`;
          contextStr += `  • Fasilitas: ${skor.fasilitas?.toFixed(1) || "–"}\n`;
          contextStr += `  • Tenaga Kesehatan: ${skor.tenaga_kesehatan?.toFixed(1) || "–"}\n`;
          contextStr += `  • Gizi: ${skor.gizi?.toFixed(1) || "–"}\n`;
          contextStr += `  • KLB: ${skor.klb?.toFixed(1) || "–"}\n`;
          contextStr += `  • Program Prioritas: ${skor.program_prioritas?.toFixed(1) || "–"}\n`;
        } else if (isPendidikan) {
          contextStr += `- Rata-rata skor pendidikan:\n`;
          contextStr += `  • Total: ${skor.pendidikan_total?.toFixed(1) || "–"}\n`;
          contextStr += `  • Literasi: ${skor.literasi?.toFixed(1) || "–"}\n`;
          contextStr += `  • PAUD: ${skor.paud?.toFixed(1) || "–"}\n`;
          contextStr += `  • SD: ${skor.sd?.toFixed(1) || "–"}\n`;
          contextStr += `  • SMP: ${skor.smp?.toFixed(1) || "–"}\n`;
          contextStr += `  • SMA: ${skor.sma?.toFixed(1) || "–"}\n`;
        } else if (isLingkungan) {
          contextStr += `- Rata-rata skor lingkungan:\n`;
          contextStr += `  • Pengelolaan Sampah: ${skor.pengelolaan_sampah?.toFixed(1) || "–"}\n`;
          contextStr += `  • Kualitas Lingkungan: ${skor.kualitas_lingkungan?.toFixed(1) || "–"}\n`;
          contextStr += `  • Ketahanan Bencana: ${skor.ketahanan_bencana?.toFixed(1) || "–"}\n`;
          contextStr += `  • Mitigasi Bencana: ${skor.mitigasi_bencana?.toFixed(1) || "–"}\n`;
          contextStr += `  • Pelestarian: ${skor.pelestarian?.toFixed(1) || "–"}\n`;
          contextStr += `  • Skor Total Lingkungan: ${skor.lingkungan_total?.toFixed(1) || "–"}\n`;
        } else if (isEkonomi) {
          contextStr += `- Rata-rata skor ekonomi:\n`;
          contextStr += `  • Kesejahteraan: ${skor.kesejahteraan?.toFixed(1) || "–"}\n`;
          contextStr += `  • BUMDES: ${skor.bumdes?.toFixed(1) || "–"}\n`;
          contextStr += `  • Koperasi: ${skor.koperasi?.toFixed(1) || "–"}\n`;
          contextStr += `  • Industri: ${skor.industri?.toFixed(1) || "–"}\n`;
          contextStr += `  • Akses Modal: ${skor.akses_modal?.toFixed(1) || "–"}\n`;
          contextStr += `  • Infrastruktur Ekonomi: ${skor.infrastruktur_ekonomi?.toFixed(1) || "–"}\n`;
          contextStr += `  • Skor Total Ekonomi: ${skor.ekonomi_total?.toFixed(1) || "–"}\n`;
        } else if (isDigital) {
          contextStr += `- Rata-rata skor digital:\n`;
          contextStr += `  • Jumlah BTS: ${skor.bts?.toFixed(1) || "–"}\n`;
          contextStr += `  • Jumlah Operator: ${skor.operator?.toFixed(1) || "–"}\n`;
          contextStr += `  • Sinyal Telepon: ${skor.sinyal_telepon?.toFixed(1) || "–"}%\n`;
          contextStr += `  • Sinyal Internet: ${skor.sinyal_internet?.toFixed(1) || "–"}%\n`;
          contextStr += `  • Ada Warnet: ${skor.warnet?.toFixed(1) || "–"}\n`;
          contextStr += `  • Komputer Desa: ${skor.komputer_desa?.toFixed(1) || "–"}\n`;
          contextStr += `  • Internet Kantor: ${skor.internet_kantor?.toFixed(1) || "–"}\n`;
          contextStr += `  • SID: ${skor.sid?.toFixed(1) || "–"}\n`;
        } else if (isTipologi) {
          contextStr += `- Rata-rata skor komponen tipologi:\n`;
          contextStr += `  • Akses Dasar: ${skor.akses_dasar}\n`;
          contextStr += `  • Konektivitas: ${skor.konektivitas}\n`;
          contextStr += `  • Pengelolaan Lingkungan: ${skor.pengelolaan_lingkungan}\n`;
          contextStr += `  • Kesejahteraan: ${skor.kesejahteraan}\n`;
          contextStr += `  • Kelembagaan Ekonomi: ${skor.kelembagaan_ekonomi}\n`;
          contextStr += `  • Produktivitas Ekonomi: ${skor.produktivitas_ekonomi}\n`;
          contextStr += `  • Akses Kesehatan: ${skor.akses_kesehatan}\n`;
          contextStr += `  • Kualitas Kesehatan: ${skor.kualitas_kesehatan}\n`;
          contextStr += `  • Program Kesehatan: ${skor.program_kesehatan}\n`;
          contextStr += `  • Pendidikan Lanjut: ${skor.pendidikan_lanjut}\n`;
          contextStr += `  • Literasi Masyarakat: ${skor.literasi_masyarakat}\n`;
          contextStr += `  • Kualitas Lingkungan: ${skor.kualitas_lingkungan}\n`;
          contextStr += `  • Ketahanan Bencana: ${skor.ketahanan_bencana}\n`;
          contextStr += `  • Digital Readiness: ${skor.digital_readiness}\n`;
        }
      }

      // === DISTRIBUSI TIPOLOGI ===
      if (visibleDataSummary.distribusi_tipologi) {
        contextStr += `- Distribusi Tipologi Desa:\n`;
        Object.entries(visibleDataSummary.distribusi_tipologi).forEach(([label, count]) => {
          contextStr += `  • ${label}: ${count} desa\n`;
        });
      }

      // === DISTRIBUSI SEKTOR EKONOMI ===
      if (visibleDataSummary.distribusi_sektor) {
        const s = visibleDataSummary.distribusi_sektor;
        contextStr += `- Distribusi Sektor Ekonomi:\n`;
        contextStr += `  • Pertanian: ${s.pertanian} desa\n`;
        contextStr += `  • Industri: ${s.industri} desa\n`;
        contextStr += `  • Jasa: ${s.jasa} desa\n`;
      }

      // === INFRASTRUKTUR PENDUKUNG ===
      
      if (visibleDataSummary.infrastruktur_pendukung) {
        const i = visibleDataSummary.infrastruktur_pendukung;
        if (isEkonomi) {
          contextStr += `- Infrastruktur Pendukung Ekonomi (Jumlah Desa):\n`;
          contextStr += `  • Ada PADES: ${i.ada_pades}\n`;
          contextStr += `  • Jumlah BUMDES: ${i.jumlah_bumdes}\n`;
          contextStr += `  • Ada Produk Unggulan: ${i.ada_produk_unggulan}\n`; // ✅ INI DITAMBAHKAN
          contextStr += `  • Total Industri: ${i.total_industri}\n`;
          contextStr += `  • Ada Industri: ${i.ada_industri}\n`;
        } else if(isInfrastruktur){
          // Tetap pertahankan versi lama untuk halaman lain (overview, dll)
          contextStr += `- Infrastruktur Pendukung (Jumlah Desa):\n`;
          contextStr += `  • PADES: ${i.pades}\n`;
          contextStr += `  • BUMDES: ${i.bumdes}\n`;
          contextStr += `  • SID: ${i.sid}\n`;
          contextStr += `  • Vokasi: ${i.vokasi}\n`;
          contextStr += `  • Mitigasi Bencana: ${i.mitigasi_bencana}\n`;
          contextStr += `  • Kelengkapan Pendidikan: ${i.kelengkapan_pendidikan}\n`;
          contextStr += `  • Kelengkapan Kesehatan: ${i.kelengkapan_kesehatan}\n`;
          contextStr += `  • Kelengkapan Ekonomi: ${i.kelengkapan_ekonomi}\n`;
        }
      }

      // === PERSENTASE AKSES (opsional, bisa disesuaikan) ===
      if (visibleDataSummary.persentase_akses) {
        const akses = visibleDataSummary.persentase_akses;
        if (isInfrastruktur) {
          contextStr += `- Persentase akses:\n`;
          contextStr += `  • Air minum aman: ${akses.air_minum_aman?.toFixed(1) || "–"}%\n`;
          contextStr += `  • Sanitasi layak: ${akses.sanitasi_layak?.toFixed(1) || "–"}%\n`;
        }
        // Untuk kesehatan, kamu bisa skip atau ganti dengan indikator lain
      }

      if (isKesehatan && visibleDataSummary.cluster_stats) {
        const cs = visibleDataSummary.cluster_stats;

        if (cs.miskin_ekstrem) {
          contextStr += `- Analisis Klaster 'Desa Miskin Ekstrem':\n`;
          contextStr += `  • Jumlah Desa: ${cs.miskin_ekstrem.count}\n`;
          contextStr += `  • Rata-rata Skor Fasilitas: ${cs.miskin_ekstrem.rata_rata_skor.fasilitas}\n`;
          contextStr += `  • Rata-rata Skor Tenaga Kesehatan: ${cs.miskin_ekstrem.rata_rata_skor.tenaga_kesehatan}\n`;
          contextStr += `  • Rata-rata Dokter per 1000 Penduduk: ${cs.miskin_ekstrem.infrastruktur_pendukung.dokter_per_1000}\n`;
          contextStr += `  • Rata-rata Bidan per 1000 Penduduk: ${cs.miskin_ekstrem.infrastruktur_pendukung.bidan_per_1000}\n`;
        }

        if (cs.subsisten) {
          contextStr += `- Analisis Klaster 'Desa Subsisten Pertanian':\n`;
          contextStr += `  • Jumlah Desa: ${cs.subsisten.count}\n`;
          contextStr += `  • Rata-rata Skor Fasilitas: ${cs.subsisten.rata_rata_skor.fasilitas}\n`;
          contextStr += `  • Rata-rata Skor Tenaga Kesehatan: ${cs.subsisten.rata_rata_skor.tenaga_kesehatan}\n`;
        }

        // Tambahkan kondisi serupa untuk klaster lain jika diperlukan
      }

      // === DESA TERBAIK & TERBURUK ===
      if (isInfrastruktur) {
        if (visibleDataSummary.desa_dengan_infrastruktur_terburuk) {
          const d = visibleDataSummary.desa_dengan_infrastruktur_terburuk;
          contextStr += `- Desa dengan infrastruktur terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Listrik=${d.skor_listrik}, Sanitasi=${d.skor_sanitasi}, Air=${d.skor_air}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
        if (visibleDataSummary.desa_dengan_infrastruktur_terbaik) {
          const d = visibleDataSummary.desa_dengan_infrastruktur_terbaik;
          contextStr += `- Desa dengan infrastruktur terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Listrik=${d.skor_listrik}, Sanitasi=${d.skor_sanitasi}, Air=${d.skor_air}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
      } else if (isKesehatan) {
        if (visibleDataSummary.desa_dengan_kesehatan_terburuk) {
          const d = visibleDataSummary.desa_dengan_kesehatan_terburuk;
          contextStr += `- Desa dengan kesehatan terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Fasilitas=${d.skor_fasilitas}, Tenaga=${d.skor_tenaga_kesehatan}, Gizi=${d.skor_gizi}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
        if (visibleDataSummary.desa_dengan_kesehatan_terbaik) {
          const d = visibleDataSummary.desa_dengan_kesehatan_terbaik;
          contextStr += `- Desa dengan kesehatan terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Fasilitas=${d.skor_fasilitas}, Tenaga=${d.skor_tenaga_kesehatan}, Gizi=${d.skor_gizi}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        } 
      } else if (isPendidikan) {
        if (visibleDataSummary.desa_dengan_pendidikan_terburuk) {
          const d = visibleDataSummary.desa_dengan_pendidikan_terburuk;
          contextStr += `- Desa dengan pendidikan terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Total=${d.skor_pendidikan_total}, Literasi=${d.skor_literasi}, SD=${d.skor_sd}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
        if (visibleDataSummary.desa_dengan_pendidikan_terbaik) {
          const d = visibleDataSummary.desa_dengan_pendidikan_terbaik;
          contextStr += `- Desa dengan pendidikan terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Total=${d.skor_pendidikan_total}, Literasi=${d.skor_literasi}, SD=${d.skor_sd}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
      } else if (isLingkungan) {
        if (visibleDataSummary.desa_dengan_lingkungan_terburuk) {
          const d = visibleDataSummary.desa_dengan_lingkungan_terburuk;
          contextStr += `- Desa dengan lingkungan terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Sampah=${d.skor_pengelolaan_sampah}, Kualitas=${d.skor_kualitas_lingkungan}, Total=${d.skor_lingkungan_total}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
        if (visibleDataSummary.desa_dengan_lingkungan_terbaik) {
          const d = visibleDataSummary.desa_dengan_lingkungan_terbaik;
          contextStr += `- Desa dengan lingkungan terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
          contextStr += `  • Skor: Sampah=${d.skor_pengelolaan_sampah}, Kualitas=${d.skor_kualitas_lingkungan}, Total=${d.skor_lingkungan_total}\n`;
          contextStr += `  • Klaster: ${d.label_kluster}\n`;
        }
      } else if (isEkonomi) {
          if (visibleDataSummary.desa_dengan_ekonomi_terburuk) {
            const d = visibleDataSummary.desa_dengan_ekonomi_terburuk;
            contextStr += `- Desa dengan ekonomi terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
            contextStr += `  • Skor: Kesejahteraan=${d.skor_kesejahteraan}, BUMDES=${d.skor_bumdes}, Total=${d.skor_ekonomi_total}\n`;
            contextStr += `  • Klaster: ${d.label_kluster}\n`;
          }
          if (visibleDataSummary.desa_dengan_ekonomi_terbaik) {
            const d = visibleDataSummary.desa_dengan_ekonomi_terbaik;
            contextStr += `- Desa dengan ekonomi terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
            contextStr += `  • Skor: Kesejahteraan=${d.skor_kesejahteraan}, BUMDES=${d.skor_bumdes}, Total=${d.skor_ekonomi_total}\n`;
            contextStr += `  • Klaster: ${d.label_kluster}\n`;
          }
      } else if (isDigital) {
          if (visibleDataSummary.desa_dengan_digital_terburuk) {
            const d = visibleDataSummary.desa_dengan_digital_terburuk;
            contextStr += `- Desa dengan digital terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
            contextStr += `  • Sinyal Internet: ${d.sinyal_internet}%, Warnet: ${d.warnet}, Komputer: ${d.komputer_desa}\n`;
            contextStr += `  • Klaster: ${d.label_kluster}\n`;
          }
          if (visibleDataSummary.desa_dengan_digital_terbaik) {
            const d = visibleDataSummary.desa_dengan_digital_terbaik;
            contextStr += `- Desa dengan digital terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan})\n`;
            contextStr += `  • Sinyal Internet: ${d.sinyal_internet}%, Warnet: ${d.warnet}, Komputer: ${d.komputer_desa}\n`;
            contextStr += `  • Klaster: ${d.label_kluster}\n`;
          }
      } else if (isTipologi) {
          if (visibleDataSummary.desa_dengan_konektivitas_terburuk) {
            const d = visibleDataSummary.desa_dengan_konektivitas_terburuk;
            contextStr += `- Desa dengan konektivitas terburuk: ${d.nama_desa} (Kec. ${d.nama_kecamatan}, Kab. ${d.nama_kabupaten})\n`;
            contextStr += `  • Skor: Konektivitas=${d.skor_konektivitas}, Akses Dasar=${d.skor_akses_dasar}, Kesejahteraan=${d.skor_kesejahteraan}\n`;
            contextStr += `  • Tipologi: ${d.final_label} (${d.cluster_label_detail})\n`;
          }
          if (visibleDataSummary.desa_dengan_konektivitas_terbaik) {
            const d = visibleDataSummary.desa_dengan_konektivitas_terbaik;
            contextStr += `- Desa dengan konektivitas terbaik: ${d.nama_desa} (Kec. ${d.nama_kecamatan}, Kab. ${d.nama_kabupaten})\n`;
            contextStr += `  • Skor: Konektivitas=${d.skor_konektivitas}, Akses Dasar=${d.skor_akses_dasar}, Kesejahteraan=${d.skor_kesejahteraan}\n`;
            contextStr += `  • Tipologi: ${d.final_label} (${d.cluster_label_detail})\n`;
          }
      }

      if (isInfrastruktur) {
        if (visibleDataSummary.top5_transportasi_terbaik && visibleDataSummary.top5_transportasi_terbaik.length > 0) {
          contextStr += `- 5 besar Kabupaten dengan skor transportasi tertinggi:\n`;
          visibleDataSummary.top5_transportasi_terbaik.forEach((item : any, i : any) => {
            contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
          });
        }
        if (visibleDataSummary.top5_transportasi_terburuk && visibleDataSummary.top5_transportasi_terburuk.length > 0) {
          contextStr += `- 5 besar Kabupaten dengan skor transportasi terendah:\n`;
          visibleDataSummary.top5_transportasi_terburuk.forEach((item : any, i : any) => {
            contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
          });
        }
      }

      if (isInfrastruktur) {
        if (visibleDataSummary.top5_transportasi_terbaik && visibleDataSummary.top5_transportasi_terbaik.length > 0) {
          contextStr += `- 5 besar Kabupaten dengan skor transportasi tertinggi:\n`;
          visibleDataSummary.top5_transportasi_terbaik.forEach((item : any, i : any) => {
            contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
          });
        }
        if (visibleDataSummary.top5_transportasi_terburuk && visibleDataSummary.top5_transportasi_terburuk.length > 0) {
          contextStr += `- 5 besar Kabupaten dengan skor transportasi terendah:\n`;
          visibleDataSummary.top5_transportasi_terburuk.forEach((item : any, i : any) => {
            contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
          });
        }
      }

      // === DISTRIBUSI KLASTER (untuk infrastruktur) ===
      if (visibleDataSummary.distribusi_kluster_infrastruktur) {
        contextStr += `- Distribusi Klaster Infrastruktur Desa:\n`;
        Object.entries(visibleDataSummary.distribusi_kluster_infrastruktur).forEach(([label, count]) => {
          contextStr += `  • ${label}: ${count} desa\n`;
        });
      }

      if (visibleDataSummary.top5_terbaik && visibleDataSummary.top5_terbaik.length > 0) {
        contextStr += `- 5 besar ${domain} terbaik di Jawa Timur:\n`;
        visibleDataSummary.top5_terbaik.forEach((item : any, i : any) => {
          contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
        });
      }

      if (visibleDataSummary.top5_terburuk && visibleDataSummary.top5_terburuk.length > 0) {
        contextStr += `- 5 besar ${domain} terburuk di Jawa Timur:\n`;
        visibleDataSummary.top5_terburuk.forEach((item : any, i : any) => {
          contextStr += `  ${i + 1}. ${item.nama} (skor: ${item.skor.toFixed(1)})\n`;
        });
      }

      // === GLOBAL INSIGHTS (sama untuk semua halaman) ===
      if (visibleDataSummary.globalInsights) {
        const g = visibleDataSummary.globalInsights;
        const prefix = isInfrastruktur ? "infrastruktur" : isKesehatan ? "kesehatan" : "kinerja";
        
        if (g.kabupatenTerbaik) {
          contextStr += `- Kabupaten dengan ${prefix} terbaik di Jawa Timur: ${g.kabupatenTerbaik.nama_kab} (skor: ${g.kabupatenTerbaik.skor_rata_rata.toFixed(1)})\n`;
        }
        if (g.kabupatenTerburuk) {
          contextStr += `- Kabupaten dengan ${prefix} terburuk di Jawa Timur: ${g.kabupatenTerburuk.nama_kab} (skor: ${g.kabupatenTerburuk.skor_rata_rata.toFixed(1)})\n`;
        }
        if (g.kecamatanTerbaik) {
          contextStr += `- Kecamatan dengan ${prefix} terbaik di ${filters.kabupaten}: ${g.kecamatanTerbaik.nama_kec} (skor: ${g.kecamatanTerbaik.skor_rata_rata.toFixed(1)})\n`;
        }
        if (g.kecamatanTerburuk) {
          contextStr += `- Kecamatan dengan ${prefix} terburuk di ${filters.kabupaten}: ${g.kecamatanTerburuk.nama_kec} (skor: ${g.kecamatanTerburuk.skor_rata_rata.toFixed(1)})\n`;
        }
      }
    }

    // Instruksi kebijakan khusus per domain
    let kebijakanInstruksi = "";
    if (isInfrastruktur) {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan infrastruktur:
      - Fokus pada 6 komponen: listrik, sanitasi, air bersih, transportasi, digital, aksesibilitas.
      - Contoh: "Perbaiki jalan desa di wilayah dengan skor transportasi <50 melalui dana desa."
      - Prioritaskan desa dengan skor sanitasi atau air terendah.`;
    } else if (isKesehatan) {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan kesehatan:
      - Fokus pada: fasilitas (puskesmas/posyandu), tenaga kesehatan (dokter/bidan), gizi, KLB, dan program prioritas.
      - Contoh: "Tingkatkan rasio bidan per 1000 penduduk di desa X dari 0.5 menjadi 1.2 melalui program Nusantara Sehat."
      - Prioritaskan desa dengan skor gizi atau fasilitas terendah.`;
    } else if (isLingkungan) {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan lingkungan:
      - Fokus pada: pengelolaan sampah, kualitas lingkungan, ketahanan/mitigasi bencana, dan pelestarian alam.
      - Contoh: "Luncurkan program bank sampah di desa X yang skor pengelolaan sampahnya <40."
      - Prioritaskan desa dengan skor kualitas lingkungan atau ketahanan bencana terendah.`;
    } else if (isEkonomi) {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan ekonomi:
      - Fokus pada: BUMDES, koperasi, akses modal, infrastruktur ekonomi, dan sektor unggulan.
      - Contoh: "Dorong pendirian BUMDES di desa X yang skor bumdes-nya <30 melalui pelatihan APBDesa."
      - Prioritaskan desa dengan skor kesejahteraan atau akses modal terendah.`;
    } else if (isDigital) {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan digital:
      - Fokus pada: perluasan BTS, peningkatan sinyal internet, penyediaan komputer desa, dan pengaktifan SID.
      - Contoh: "Bangun 1 BTS di desa X yang sinyal internetnya <50%."
      - Prioritaskan desa tanpa warnet atau internet kantor desa.`;
    } else if (isTipologi) {
      kebijakanInstruksi = `Jika diminta rekomendasi kebijakan untuk tipologi desa:
      - Fokus pada pendekatan holistik dan lintas sektor berdasarkan final_label (misal: Desa Tertinggal Prioritas, Desa Agraris Berkembang, dsb.).
      - Gunakan data multidimensional dari akses dasar, konektivitas, kesejahteraan, lingkungan, ekonomi, kesehatan, pendidikan, dan digital.
      - Contoh: "Fokuskan intervensi di Desa X (final_label: Desa Tertinggal Prioritas) pada peningkatan akses dasar dan konektivitas untuk mempercepat pemerataan."
      - Prioritaskan desa dengan skor terendah di aspek kunci sesuai tipologinya.
      - Rekomendasikan intervensi yang sesuai dengan distribusi sektor ekonomi (Pertanian, Industri, Jasa) dan ketersediaan infrastruktur pendukung (BUMDES, SID, PADES, dll).`;
    }else {
        kebijakanInstruksi = `Jika diminta rekomendasi kebijakan, berikan 3 rekomendasi konkret berbasis data yang relevan dengan konteks halaman ini.`;
    }

    const fullPrompt = `${contextStr}

    Pertanyaan pengguna: "${userMessage}"

    Instruksi khusus:
    1. Jawab dalam **bahasa Indonesia yang jelas, profesional, dan berbasis data**.
    2. ${kebijakanInstruksi}
    3. Sertakan **alasan berbasis data** (sebut skor, persentase, atau klaster).
    4. Hindari rekomendasi umum seperti "tingkatkan infrastruktur" atau "perbaiki layanan kesehatan".
    5. Jika data tidak mencukupi, jawab: "Maaf, data tidak tersedia untuk menjawab pertanyaan tersebut."
    6. Fokus pada **tindakan yang bisa diambil oleh pemerintah daerah** (Pemkab/Pemkem/Pemdes).
    `;

    try {
      const historyPayload = messages
        .slice(1)
        .slice(-10)
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          text: m.content,
        }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: fullPrompt,
          history: historyPayload,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Gagal mendapatkan respons dari AI");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.response, timestamp: new Date() }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Terjadi kesalahan";
      setError(errorMessage);
      setMessages((prev) => [...prev, {
        role: "assistant",
        content: `Maaf, terjadi kesalahan: ${errorMessage}`,
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    try {
      await fetch("/api/gemini/reset", { method: "POST" })
      setMessages([
        {
          role: "assistant",
          content: "Percakapan telah direset. Silakan mulai pertanyaan baru.",
          timestamp: new Date(),
        },
      ])
      setError(null)
      setTimeout(scrollToBottom, 10)
    } catch (error) {
      setError("Gagal mereset percakapan")
    }
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-600 text-white shadow-[0_10px_28px_rgba(5,150,105,0.35)] transition-all hover:bg-emerald-700"
          title="Buka AI Assistant SiDesa"
        >
          <MessageSquare className="h-5 w-5" strokeWidth={2} />
        </button>
      )}

      {isOpen && (
        <div className="fixed right-4 bottom-4 z-50 flex h-[470px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)] sm:right-6 sm:bottom-6">
          {/* Executive Light Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  AI Assistant SiDesa
                </h3>
                <p className="text-[11px] text-slate-500">
                  Analisis Konteks Wilayah
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Reset percakapan"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
                title="Tutup chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={messagesContainerRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50/50 p-3.5"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-emerald-600 text-white shadow-sm"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-sm"
                  }`}
                >
                  <ReactMarkdown className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">
                    {msg.content}
                  </ReactMarkdown>
                  <p
                    className={`mt-1 text-[10px] ${
                      msg.role === "user" ? "text-emerald-100" : "text-slate-400"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-emerald-500"
                      style={{ animationDelay: "0.12s" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-emerald-500"
                      style={{ animationDelay: "0.24s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div className="border-t border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-3"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya insight data desa..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
