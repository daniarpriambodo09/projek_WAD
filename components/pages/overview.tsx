// siDesa/components/pages/overview.tsx
"use client"
import { useEffect, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { Camera, Home, MapPin, SlidersHorizontal, Wallet, Wifi, X } from "lucide-react"
import PageHeroBanner from "@/components/PageHeroBanner"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useChatbotContext } from "@/context/ChatbotContext"
import { supabase } from "@/lib/supabaseClient";

interface ClusterTipologiData {
  IDDESA: string
  NAMA_KAB: string
  NAMA_KEC: string
  NAMA_DESA: string
  Latitude: number
  Longitude: number
  skor_akses_dasar: number
  skor_konektivitas: number
  skor_pengelolaan_lingkungan: number
  skor_kesejahteraan: number
  skor_kelembagaan_ekonomi: number
  skor_produktivitas_ekonomi: number
  skor_akses_kesehatan: number
  skor_kualitas_kesehatan: number
  skor_program_kesehatan: number
  skor_pendidikan_lanjut: number
  skor_literasi_masyarakat: number
  skor_kualitas_lingkungan: number
  skor_ketahanan_bencana: number
  skor_digital_readiness: number
  skor_status_wilayah: number
  skor_karakteristik_khusus: number
  sektor_pertanian: number
  sektor_industri: number
  sektor_jasa: number
  status_perkotaan: number
  ada_pades: number
  ada_bumdes: number
  ada_sid: number
  kelengkapan_pendidikan: number
  ada_vokasi: number
  ada_mitigasi_bencana: number
  kelengkapan_kesehatan: number
  kelengkapan_ekonomi: number
  cluster: number
  total_penduduk: number
  total_kk: number
  cluster_label: string
  cluster_label_detail: string
  final_label: string
}

const wrapText = (text: string, maxCharsPerLine = 18) => {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  words.forEach((word) => {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (candidate.length > maxCharsPerLine) {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = candidate;
    }
  });
  if (currentLine) lines.push(currentLine);
  return lines;
};

// Label kustom untuk PieChart (kontras tinggi pada latar putih)
const renderCustomLabel = (props: any) => {
  const { cx, cy, midAngle, outerRadius, percent, name } = props
  const RADIAN = Math.PI / 180
  const offset = 22
  const radius = outerRadius + offset
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  const lines = wrapText(String(name), 22)
  const anchor = x > cx ? "start" : "end"
  return (
    <text
      x={x}
      y={y}
      fill="#0f172a"
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={11}
      fontWeight="600"
    >
      {lines.map((line: string, i: number) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : "1.05em"}>
          {line}
        </tspan>
      ))}
      <tspan x={x} dy="1.1em" fontWeight="700" fill="#059669">
        {`${(percent * 100).toFixed(0)}%`}
      </tspan>
    </text>
  )
}

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 sm:h-80 md:h-96">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-slate-200 border-t-emerald-600" />
        <p className="text-sm font-medium text-slate-600">Memuat peta geospasial...</p>
      </div>
    </div>
  ),
})

// Palet warna restrained Civic Emerald + Sky + Indigo
const COLORS = ["#059669", "#0284C7", "#4F46E5", "#D97706", "#0D9488", "#64748B"]

const ITEMS_PER_PAGE = 10

export default function OverviewPage() {
  const [data, setData] = useState<ClusterTipologiData[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedKab, setSelectedKab] = useState<string>("")
  const [selectedKec, setSelectedKec] = useState<string>("")
  const [selectedDesa, setSelectedDesa] = useState<string>("")
  const [kecamatanOptions, setKecamatanOptions] = useState<string[]>([])
  const [desaOptions, setDesaOptions] = useState<string[]>([])
  const [activePhoto, setActivePhoto] = useState<{
    src: string
    title: string
    region: string
    caption: string
  } | null>(null)
  const { setPageContext } = useChatbotContext()

  useEffect(() => {
    if (!activePhoto) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activePhoto])

  const ruralGallery = [
    {
      src: "/images/desa-terasering-pagi.jpg",
      title: "Terasering & Agrikultur Pagi",
      region: "Zona Pegunungan Jawa",
      caption:
        "Lanskap pertanian terasering produktif yang mencerminkan ketahanan pangan dan tata kelola lahan desa berkelanjutan.",
    },
    {
      src: "/images/desa-telaga-gunung.jpg",
      title: "Desa Dataran Tinggi & Telaga",
      region: "Kawasan Wisata & Sumber Air",
      caption:
        "Permukiman tepian telaga dataran tinggi dengan potensi ekowisata, konservasi air, dan konektivitas wilayah.",
    },
    {
      src: "/images/desa-pemukiman-lereng.jpg",
      title: "Permukiman Lereng Terpadu",
      region: "Tipologi Desa Maju",
      caption:
        "Pola permukiman terstruktur di lereng pegunungan dengan dukungan infrastruktur jalan desa dan akses layanan dasar.",
    },
  ]
  
  const safeToFixed = (value: number | null, decimals = 1): string => {
    if (value === null || value === undefined || isNaN(value)) return "N/A"
    return Number(value).toFixed(decimals)
  }

  const isValidCoord = (lat: number, lng: number) => {
    return (
      lat !== 0 &&
      lng !== 0 &&
      !isNaN(lat) &&
      !isNaN(lng) &&
      lat >= -11 &&
      lat <= -6 &&
      lng >= 110 &&
      lng <= 115
    )
  }

  useEffect(() => {
    if (!selectedKab) {
      setKecamatanOptions([])
      setDesaOptions([])
      setSelectedKec("")
      setSelectedDesa("")
      return
    }
    const kecList = [...new Set(data.filter(d => d.NAMA_KAB === selectedKab).map(d => d.NAMA_KEC))].sort()
    setKecamatanOptions(kecList)
    setSelectedKec("")
    setSelectedDesa("")
  }, [selectedKab, data])

  useEffect(() => {
    if (!selectedKec || !selectedKab) {
      setDesaOptions([])
      setSelectedDesa("")
      return
    }
    const desaList = [...new Set(data.filter(d => d.NAMA_KEC === selectedKec && d.NAMA_KAB === selectedKab).map(d => d.NAMA_DESA))].sort()
    setDesaOptions(desaList)
    setSelectedDesa("")
  }, [selectedKec, selectedKab, data])

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from('cluster_tipologi')
        .select('*');
      if (error) {
        console.error('Error fetching data:', error);
        setData([]);
      } else {
        setData(data);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const activeData = useMemo(() => {
    if (!data.length) return []
    let filtered = data
    if (selectedKab) filtered = filtered.filter(item => item.NAMA_KAB === selectedKab)
    if (selectedKec) filtered = filtered.filter(item => item.NAMA_KEC === selectedKec)
    if (selectedDesa) filtered = filtered.filter(item => item.NAMA_DESA === selectedDesa)
    return filtered
  }, [data, selectedKab, selectedKec, selectedDesa])

  const tableData = useMemo(() => {
    if (!data.length) return []
    let result = data
    if (selectedKab) result = result.filter(item => item.NAMA_KAB === selectedKab)
    if (selectedKec) result = result.filter(item => item.NAMA_KEC === selectedKec)
    if (searchTerm) {
      const s = searchTerm.toLowerCase()
      result = result.filter(
        item =>
          item.NAMA_DESA?.toLowerCase().includes(s) ||
          item.NAMA_KEC?.toLowerCase().includes(s) ||
          item.NAMA_KAB?.toLowerCase().includes(s) ||
          item.final_label?.toLowerCase().includes(s)
      )
    }
    return result
  }, [data, selectedKab, selectedKec, searchTerm])

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedData = useMemo(() => tableData.slice(startIndex, endIndex), [tableData, startIndex, endIndex])
  const tableTotalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE)

  const mapMarkers = useMemo(() => {
    if (!data.length) return [];

    if (!selectedKab) {
      const kabupatenMap = new Map();
      data.forEach(item => {
        if (isValidCoord(item.Latitude, item.Longitude) && !kabupatenMap.has(item.NAMA_KAB)) {
          kabupatenMap.set(item.NAMA_KAB, {
            lat: item.Latitude,
            lng: item.Longitude,
            name: item.NAMA_KAB,
            cluster: item.cluster,
            label: item.final_label,
            total_penduduk: item.total_penduduk,
            skor_akses_dasar : item.skor_akses_dasar,
            skor_kualitas_lingkungan : item.skor_kualitas_lingkungan,
            total_kk: item.total_kk,
            cluster_label: item.cluster_label
          });
        }
      });
      return Array.from(kabupatenMap.values()).map(m => ({
        name: m.name,
        position: [m.lat, m.lng] as [number, number],
        kabupaten: m.name,
        kecamatan: "",
        cluster: m.cluster,
        label: m.label,
        total_penduduk: m.total_penduduk,
        skor_akses_dasar : m.skor_akses_dasar,
        skor_kualitas_lingkungan : m.skor_kualitas_lingkungan,
        total_kk: m.total_kk,
        cluster_label: m.cluster_label,
      }));
    }

    if (selectedKab && !selectedKec) {
      const kecamatanMap = new Map();
      data
        .filter(d => d.NAMA_KAB === selectedKab)
        .forEach(item => {
          if (isValidCoord(item.Latitude, item.Longitude)) {
            const key = `${item.NAMA_KAB}-${item.NAMA_KEC}`;
            if (!kecamatanMap.has(key)) {
              kecamatanMap.set(key, {
                lat: item.Latitude,
                lng: item.Longitude,
                name: item.NAMA_KEC,
                kabupaten: item.NAMA_KAB,
                cluster: item.cluster,
                label: item.final_label,
                total_penduduk: item.total_penduduk,
                total_kk: item.total_kk,
                skor_akses_dasar : item.skor_akses_dasar,
                skor_kualitas_lingkungan : item.skor_kualitas_lingkungan,
                cluster_label: item.cluster_label
              });
            }
          }
        });
      return Array.from(kecamatanMap.values()).map(m => ({
        name: m.name,
        position: [m.lat, m.lng] as [number, number],
        kabupaten: m.kabupaten,
        kecamatan: m.name,
        cluster: m.cluster,
        label: m.label,
        total_penduduk: m.total_penduduk,
        total_kk: m.total_kk,
        skor_akses_dasar : m.skor_akses_dasar,
        skor_kualitas_lingkungan : m.skor_kualitas_lingkungan,
        cluster_label: m.cluster_label,
      }));
    }

    if (selectedKab && selectedKec) {
      return data
        .filter(
          d =>
            d.NAMA_KAB === selectedKab &&
            d.NAMA_KEC === selectedKec &&
            isValidCoord(d.Latitude, d.Longitude)
        )
        .map(m => ({
          name: m.NAMA_DESA,
          position: [m.Latitude, m.Longitude] as [number, number],
          kabupaten: m.NAMA_KAB,
          kecamatan: m.NAMA_KEC,
          cluster: m.cluster,
          label: m.final_label,
          total_penduduk: m.total_penduduk,
          total_kk: m.total_kk,
          cluster_label: m.cluster_label,
          skor_akses_dasar : m.skor_akses_dasar,
          skor_kualitas_lingkungan : m.skor_kualitas_lingkungan,
          skor_produktivitas: m.skor_produktivitas_ekonomi,
          skor_kesejahteraan: m.skor_kesejahteraan,
        }));
    }

    return [];
  }, [data, selectedKab, selectedKec]);

  const chartData = useMemo(() => {
    if (!data.length) return { aksesDasar: [], kesejahteraan: [], label: "Data" }
    if (selectedKab && selectedKec) {
      const desaData = data.filter(d => d.NAMA_KAB === selectedKab && d.NAMA_KEC === selectedKec)
      return {
        aksesDasar: desaData.map(d => ({ name: d.NAMA_DESA, "Akses Dasar": Number(d.skor_akses_dasar?.toFixed(1) || 0) })),
        kesejahteraan: desaData.map(d => ({ name: d.NAMA_DESA, "Kesejahteraan": Number(d.skor_kesejahteraan?.toFixed(1) || 0) })),
        label: "Desa"
      }
    } else if (selectedKab) {
      const kecAkses = data.filter(d => d.NAMA_KAB === selectedKab).reduce((acc, item) => {
        const key = item.NAMA_KEC
        if (!acc[key]) acc[key] = { total: 0, count: 0 }
        acc[key].total += item.skor_akses_dasar || 0
        acc[key].count += 1
        return acc
      }, {} as Record<string, { total: number; count: number }>)
      const kecKesej = data.filter(d => d.NAMA_KAB === selectedKab).reduce((acc, item) => {
        const key = item.NAMA_KEC
        if (!acc[key]) acc[key] = { total: 0, count: 0 }
        acc[key].total += item.skor_kesejahteraan || 0
        acc[key].count += 1
        return acc
      }, {} as Record<string, { total: number; count: number }>)
      return {
        aksesDasar: Object.entries(kecAkses).map(([name, val]) => ({ name, "Akses Dasar": Number((val.total / val.count).toFixed(1)) })),
        kesejahteraan: Object.entries(kecKesej).map(([name, val]) => ({ name, "Kesejahteraan": Number((val.total / val.count).toFixed(1)) })),
        label: "Kecamatan"
      }
    } else {
      const kabAkses = data.reduce((acc, item) => {
        const key = item.NAMA_KAB
        if (!acc[key]) acc[key] = { total: 0, count: 0 }
        acc[key].total += item.skor_akses_dasar || 0
        acc[key].count += 1
        return acc
      }, {} as Record<string, { total: number; count: number }>)
      const kabKesej = data.reduce((acc, item) => {
        const key = item.NAMA_KAB
        if (!acc[key]) acc[key] = { total: 0, count: 0 }
        acc[key].total += item.skor_kesejahteraan || 0
        acc[key].count += 1
        return acc
      }, {} as Record<string, { total: number; count: number }>)
      return {
        aksesDasar: Object.entries(kabAkses).map(([name, val]) => ({ name, "Akses Dasar": Number((val.total / val.count).toFixed(1)) })),
        kesejahteraan: Object.entries(kabKesej).map(([name, val]) => ({ name, "Kesejahteraan": Number((val.total / val.count).toFixed(1)) })),
        label: "Kabupaten"
      }
    }
  }, [data, selectedKab, selectedKec])

  const komponenChartData = useMemo(() => {
    if (!activeData.length) return []
    const avg = (key: keyof ClusterTipologiData) => {
      const valid = activeData.filter(d => d[key] != null && !isNaN(d[key] as number))
      if (valid.length === 0) return 0
      return Number((valid.reduce((sum, d) => sum + (d[key] as number), 0) / valid.length).toFixed(1))
    }
    return [
      { name: "Akses Dasar", avg: avg("skor_akses_dasar") },
      { name: "Konektivitas", avg: avg("skor_konektivitas") },
      { name: "Lingkungan", avg: avg("skor_kualitas_lingkungan") },
      { name: "Kesejahteraan", avg: avg("skor_kesejahteraan") },
      { name: "Kesehatan", avg: avg("skor_akses_kesehatan") },
      { name: "Digital", avg: avg("skor_digital_readiness") },
    ]
  }, [activeData])

  const sektorChartData = useMemo(() => {
    if (!activeData.length) return []
    return [
      { name: "Pertanian", count: activeData.filter(d => d.sektor_pertanian === 1).length },
      { name: "Industri", count: activeData.filter(d => d.sektor_industri === 1).length },
      { name: "Jasa", count: activeData.filter(d => d.sektor_jasa === 1).length },
    ]
  }, [activeData])

  const infraProgramChartData = useMemo(() => {
    if (!activeData.length) return []
    return [
      { name: "PADES", value: activeData.filter(d => d.ada_pades === 1).length },
      { name: "BUMDES", value: activeData.filter(d => d.ada_bumdes === 1).length },
      { name: "SID", value: activeData.filter(d => d.ada_sid === 1).length },
      { name: "Vokasi", value: activeData.filter(d => d.ada_vokasi === 1).length },
      { name: "Mitigasi", value: activeData.filter(d => d.ada_mitigasi_bencana === 1).length },
      { name: "Kel. Pendidikan", value: activeData.filter(d => d.kelengkapan_pendidikan > 0).length },
    ]
  }, [activeData])

  const clusterDistribution = useMemo(() => {
    if (!activeData.length) return []
    return activeData.reduce(
      (acc, item) => {
        const existing = acc.find(x => x.name === item.final_label)
        if (existing) existing.value += 1
        else acc.push({ name: item.final_label, value: 1 })
        return acc
      },
      [] as Array<{ name: string; value: number }>
    )
  }, [activeData])

  const stats = useMemo(() => {
    if (!activeData.length) {
      return {
        totalDesa: 0,
        avgAksesDasar: "0.0",
        avgKesejahteraan: "0.0",
        avgDigital: "0.0",
      }
    }
    const total = activeData.length
    const avgAkses = activeData.reduce((sum, d) => sum + (d.skor_akses_dasar || 0), 0) / total
    const avgKesej = activeData.reduce((sum, d) => sum + (d.skor_kesejahteraan || 0), 0) / total
    const avgDigital = activeData.reduce((sum, d) => sum + (d.skor_digital_readiness || 0), 0) / total
    return {
      totalDesa: total,
      avgAksesDasar: safeToFixed(avgAkses),
      avgKesejahteraan: safeToFixed(avgKesej),
      avgDigital: safeToFixed(avgDigital),
    }
  }, [activeData])

  const visibleDataSummary = useMemo(() => {
    if (!activeData.length) return null;

    const totalDesa = activeData.length;

    // --- Fungsi Pembantu ---
    const avg = (key: keyof ClusterTipologiData) => {
      const valid = activeData.filter(d => d[key] != null && !isNaN(d[key] as number));
      if (valid.length === 0) return 0;
      const sum = valid.reduce((acc, d) => acc + (d[key] as number), 0);
      return Number((sum / valid.length).toFixed(1));
    };

    const countIf = (condition: (item: ClusterTipologiData) => boolean) => {
      return activeData.filter(condition).length;
    };

    // --- Wilayah ---
    let wilayah = "Provinsi Jawa Timur";
    if (selectedKab && !selectedKec) wilayah = `Kabupaten ${selectedKab}`;
    else if (selectedKab && selectedKec) wilayah = `Kecamatan ${selectedKec}, Kabupaten ${selectedKab}`;

    // --- Rata-rata Skor Berdasarkan Komponen ---
    const rata_rata_skor = {
      akses_dasar: avg("skor_akses_dasar"),
      konektivitas: avg("skor_konektivitas"),
      pengelolaan_lingkungan: avg("skor_pengelolaan_lingkungan"),
      kesejahteraan: avg("skor_kesejahteraan"),
      kelembagaan_ekonomi: avg("skor_kelembagaan_ekonomi"),
      produktivitas_ekonomi: avg("skor_produktivitas_ekonomi"),
      akses_kesehatan: avg("skor_akses_kesehatan"),
      kualitas_kesehatan: avg("skor_kualitas_kesehatan"),
      program_kesehatan: avg("skor_program_kesehatan"),
      pendidikan_lanjut: avg("skor_pendidikan_lanjut"),
      literasi_masyarakat: avg("skor_literasi_masyarakat"),
      kualitas_lingkungan: avg("skor_kualitas_lingkungan"),
      ketahanan_bencana: avg("skor_ketahanan_bencana"),
      digital_readiness: avg("skor_digital_readiness"),
      status_wilayah: avg("skor_status_wilayah"), // Misal rata-rata numerik jika relevan
      karakteristik_khusus: avg("skor_karakteristik_khusus"), // Misal rata-rata numerik jika relevan
    };

    // --- Distribusi Tipologi/Final Label ---
    const distribusiTipologi = activeData.reduce((acc, d) => {
      acc[d.final_label] = (acc[d.final_label] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // --- Distribusi Sektor ---
    const distribusiSektor = {
      pertanian: countIf(d => d.sektor_pertanian === 1),
      industri: countIf(d => d.sektor_industri === 1),
      jasa: countIf(d => d.sektor_jasa === 1),
    };

    // --- Infrastruktur Pendukung ---
    const infrastrukturPendukung = {
      pades: countIf(d => d.ada_pades === 1),
      bumdes: countIf(d => d.ada_bumdes === 1),
      sid: countIf(d => d.ada_sid === 1),
      vokasi: countIf(d => d.ada_vokasi === 1),
      mitigasi_bencana: countIf(d => d.ada_mitigasi_bencana === 1),
      kelengkapan_pendidikan: countIf(d => d.kelengkapan_pendidikan > 0),
      kelengkapan_kesehatan: countIf(d => d.kelengkapan_kesehatan > 0),
      kelengkapan_ekonomi: countIf(d => d.kelengkapan_ekonomi > 0),
    };

    // --- Desa Terbaik & Terburuk berdasarkan Konektivitas (atau bisa diganti skor lain) ---
    let desaTerburuk: ClusterTipologiData | null = null;
    let desaTerbaik: ClusterTipologiData | null = null;
    let skorMin = Infinity;
    let skorMax = -Infinity;

    if (selectedKab && selectedKec) {
      activeData.forEach(des => {
        const skor = des.skor_konektivitas; // Gunakan skor_konektivitas sebagai contoh
        if (skor < skorMin) {
          skorMin = skor;
          desaTerburuk = des;
        }
        if (skor > skorMax) {
          skorMax = skor;
          desaTerbaik = des;
        }
      });
    } else if (selectedKab) {
      // Cari dari semua desa di kabupaten
      activeData.forEach(des => {
        const skor = des.skor_konektivitas;
        if (skor < skorMin) {
          skorMin = skor;
          desaTerburuk = des;
        }
        if (skor > skorMax) {
          skorMax = skor;
          desaTerbaik = des;
        }
      });
    } else {
      // Cari dari seluruh Jawa Timur
      activeData.forEach(des => {
        const skor = des.skor_konektivitas;
        if (skor < skorMin) {
          skorMin = skor;
          desaTerburuk = des;
        }
        if (skor > skorMax) {
          skorMax = skor;
          desaTerbaik = des;
        }
      });
    }

    // --- Ranking Kabupaten (Contoh berdasarkan skor_kesejahteraan) ---
    const byKab = data.reduce((acc, d) => {
      const key = d.NAMA_KAB;
      if (!acc[key]) {
        acc[key] = { nama: key, total: 0, count: 0 };
      }
      acc[key].total += d.skor_kesejahteraan || 0; // Gunakan skor_kesejahteraan sebagai contoh
      acc[key].count += 1;
      return acc;
    }, {} as Record<string, { nama: string; total: number; count: number }>);

    const listKab = Object.values(byKab).map(k => ({
      nama: k.nama,
      skor: Number((k.total / k.count).toFixed(1)),
    }));
    const sortedKab = [...listKab].sort((a, b) => b.skor - a.skor);

    const top5Terbaik = sortedKab.slice(0, 5);
    const top5Terburuk = sortedKab.slice(-5).reverse();

    return {
      wilayah,
      jumlah_desa: totalDesa,
      rata_rata_skor,
      distribusi_tipologi: distribusiTipologi,
      distribusi_sektor: distribusiSektor,
      infrastruktur_pendukung: infrastrukturPendukung,
      // Ganti nama untuk konteks tipologi
      desa_dengan_konektivitas_terburuk: desaTerburuk ? {
        nama_desa: (desaTerburuk as ClusterTipologiData).NAMA_DESA,
        nama_kecamatan: (desaTerburuk as ClusterTipologiData).NAMA_KEC,
        nama_kabupaten: (desaTerburuk as ClusterTipologiData).NAMA_KAB,
        skor_konektivitas: (desaTerburuk as ClusterTipologiData).skor_konektivitas,
        skor_akses_dasar: (desaTerburuk as ClusterTipologiData).skor_akses_dasar,
        skor_kesejahteraan: (desaTerburuk as ClusterTipologiData).skor_kesejahteraan,
        final_label: (desaTerburuk as ClusterTipologiData).final_label,
        cluster_label: (desaTerburuk as ClusterTipologiData).cluster_label,
        cluster_label_detail: (desaTerburuk as ClusterTipologiData).cluster_label_detail,
      } : null,
      desa_dengan_konektivitas_terbaik: desaTerbaik ? {
        nama_desa: (desaTerbaik as ClusterTipologiData).NAMA_DESA,
        nama_kecamatan: (desaTerbaik as ClusterTipologiData).NAMA_KEC,
        nama_kabupaten: (desaTerbaik as ClusterTipologiData).NAMA_KAB,
        skor_konektivitas: (desaTerbaik as ClusterTipologiData).skor_konektivitas,
        skor_akses_dasar: (desaTerbaik as ClusterTipologiData).skor_akses_dasar,
        skor_kesejahteraan: (desaTerbaik as ClusterTipologiData).skor_kesejahteraan,
        final_label: (desaTerbaik as ClusterTipologiData).final_label,
        cluster_label: (desaTerbaik as ClusterTipologiData).cluster_label,
        cluster_label_detail: (desaTerbaik as ClusterTipologiData).cluster_label_detail,
      } : null,
      top5Terbaik,
      top5Terburuk,
      globalInsights: null, // Tetap null atau sesuaikan
    };
  }, [activeData, data, selectedKab, selectedKec]); // Tambahkan dependency jika diperlukan

  useEffect(() => {
    if (visibleDataSummary) {
      setPageContext({
        pageId: "overview",
        pageTitle: "Dashboard Overview Desa",
        filters: {
          kabupaten: selectedKab || undefined,
          kecamatan: selectedKec || undefined,
          desa: selectedDesa || undefined,
        },
        visibleDataSummary,
      })
    }
  }, [visibleDataSummary, selectedKab, selectedKec, selectedDesa, setPageContext])

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-[3px] border-slate-200 border-t-emerald-600" />
          <p className="text-sm font-semibold text-slate-700">
            Memuat data tipologi desa...
          </p>
        </div>
      </div>
    )
  }

  const tooltipStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "12px",
    color: "#0f172a",
    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
  }

  const kpiCards = [
    {
      label: "Total Desa Terpetakan",
      value: stats.totalDesa,
      sub: selectedKab ? `Wilayah ${selectedKab}` : "Seluruh Jawa Timur",
      icon: MapPin,
      accent: "bg-emerald-50 text-emerald-600 ring-emerald-200/70",
      bar: "bg-emerald-500",
    },
    {
      label: "Rata-rata Akses Dasar",
      value: stats.avgAksesDasar,
      sub: "Skor infrastruktur & utilitas",
      icon: Home,
      accent: "bg-sky-50 text-sky-600 ring-sky-200/70",
      bar: "bg-sky-500",
    },
    {
      label: "Rata-rata Kesejahteraan",
      value: stats.avgKesejahteraan,
      sub: "Indeks kesejahteraan sosial",
      icon: Wallet,
      accent: "bg-indigo-50 text-indigo-600 ring-indigo-200/70",
      bar: "bg-indigo-500",
    },
    {
      label: "Rata-rata Digital Ready",
      value: stats.avgDigital,
      sub: "Kesiapan konektivitas & SID",
      icon: Wifi,
      accent: "bg-amber-50 text-amber-600 ring-amber-200/70",
      bar: "bg-amber-500",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Editorial Hero Banner + Filter Bar */}
      <PageHeroBanner
        image="/images/desa-lereng-sumbing.jpg"
        imageAlt="Panorama desa lereng pegunungan Jawa"
        badge="Analitik Geospasial & Tipologi"
        title="Dashboard Tipologi Desa"
        subtitle="Pemetaan profil desa Jawa Timur berbasis klaster multidimensional — infrastruktur, ekonomi, layanan dasar, dan ekologi."
        meta={[
          `${stats.totalDesa.toLocaleString("id-ID")} Desa Terpetakan`,
          selectedKab || "Seluruh Kabupaten Jawa Timur",
          ...(selectedKec ? [`Kec. ${selectedKec}`] : []),
          ...(selectedDesa ? [`Desa ${selectedDesa}`] : []),
        ]}
        rightSlot={
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              showFilters
                ? "border-emerald-300 bg-emerald-500 text-white shadow-sm"
                : "border-white/25 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Wilayah</span>
          </button>
        }
      >
        {showFilters && (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Kabupaten
                </label>
                <select
                  value={selectedKab}
                  onChange={(e) => setSelectedKab(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
                >
                  <option value="">Semua Kabupaten</option>
                  {[...new Set(data.map((d) => d.NAMA_KAB))].sort().map((kab) => (
                    <option key={kab} value={kab}>
                      {kab}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Kecamatan
                </label>
                <select
                  value={selectedKec}
                  onChange={(e) => setSelectedKec(e.target.value)}
                  disabled={!selectedKab}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Semua Kecamatan</option>
                  {kecamatanOptions.map((kec) => (
                    <option key={kec} value={kec}>
                      {kec}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Desa
                </label>
                <select
                  value={selectedDesa}
                  onChange={(e) => setSelectedDesa(e.target.value)}
                  disabled={!selectedKec}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Semua Desa</option>
                  {desaOptions.map((desa) => (
                    <option key={desa} value={desa}>
                      {desa}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(selectedKab || selectedKec || selectedDesa) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedKab("")
                  setSelectedKec("")
                  setSelectedDesa("")
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <X className="h-3.5 w-3.5" />
                Reset Filter
              </button>
            )}
          </div>
        )}
      </PageHeroBanner>

      {/* 4 Crisp Executive KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${stat.accent}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${stat.bar}`} />
                <p className="truncate text-xs text-slate-500">{stat.sub}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Lanskap & Tipologi Pedesaan Jawa — Visual Showcase */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Lanskap &amp; Tipologi Pedesaan Jawa
            </h2>
            <p className="text-xs text-slate-500">
              Dokumentasi visual karakteristik ekologi, agrikultur, dan permukiman desa di Pulau Jawa
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <Camera className="h-3.5 w-3.5" />
            Klik foto untuk memperbesar
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ruralGallery.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-left shadow-sm transition-all duration-200 hover:border-emerald-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 backdrop-blur-sm">
                  {photo.region}
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-white">
                  {photo.title}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-200/90">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Geospatial Map Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Sebaran Geospasial Desa
            </h2>
            <p className="text-xs text-slate-500">
              Arahkan kursor pada titik koordinat untuk melihat profil tipologi
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-700 tabular-nums">
            {mapMarkers.length} lokasi
          </span>
        </div>

        <div className="h-64 sm:h-80 md:h-96">
          <MapComponent
            markers={mapMarkers}
            renderTooltip={(marker) => (
              <div className="max-w-xs space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 text-slate-900 shadow-xl">
                <div className="text-sm font-bold text-slate-900">
                  {marker.name}
                </div>

                <div className="space-y-0.5 text-xs text-slate-500">
                  {marker.kecamatan && <div>Kec. {marker.kecamatan}</div>}
                  {marker.kabupaten && <div>Kab. {marker.kabupaten}</div>}
                </div>

                {marker.label && (
                  <div className="inline-block rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    {marker.label}
                  </div>
                )}

                {(marker.skor_akses_dasar !== undefined ||
                  marker.skor_kualitas_lingkungan !== undefined) && (
                  <div className="space-y-1 border-t border-slate-100 pt-2 text-xs">
                    {marker.skor_akses_dasar !== undefined && (
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Akses Dasar</span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {Number(marker.skor_akses_dasar).toFixed(1)}
                        </span>
                      </div>
                    )}
                    {marker.skor_kualitas_lingkungan !== undefined && (
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Kualitas Lingkungan</span>
                        <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                          {Number(marker.skor_kualitas_lingkungan).toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          />
        </div>
      </div>

      {/* Recharts Analytics Grid */}
      <div className="space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Rata-rata Skor Akses Dasar per {chartData.label}
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={chartData.aksesDasar}
                  margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={10}
                    interval={0}
                  />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#059669", fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Bar dataKey="Akses Dasar" fill="#059669" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Rata-rata Skor Kesejahteraan per {chartData.label}
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart
                  data={chartData.kesejahteraan}
                  margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={10}
                    interval={0}
                  />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#0284c7", fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Line
                    type="monotone"
                    dataKey="Kesejahteraan"
                    stroke="#0284c7"
                    strokeWidth={3}
                    dot={{ r: 3.5, fill: "#0284c7", strokeWidth: 2, stroke: "#ffffff" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Skor Komponen per {chartData.label}
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={komponenChartData}
                  margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    angle={-35}
                    textAnchor="end"
                    height={75}
                    fontSize={11}
                    interval={0}
                  />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#4f46e5", fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Bar dataKey="avg" fill="#4F46E5" name="Rata-rata" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Sektor Dominan per {chartData.label}
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={sektorChartData}
                  margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#0d9488", fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Bar dataKey="count" fill="#0D9488" name="Jumlah Desa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Infrastruktur &amp; Program
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={infraProgramChartData}
                  margin={{ top: 8, right: 12, left: -12, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    angle={-35}
                    textAnchor="end"
                    height={75}
                    fontSize={11}
                    interval={0}
                  />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#059669", fontWeight: 600 }} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Bar dataKey="value" fill="#059669" name="Jumlah Desa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Distribusi Kluster Tipologi
              </h2>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart margin={{ bottom: 10 }}>
                  <Pie
                    data={clusterDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomLabel}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {clusterDistribution.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "#059669", fontWeight: 600 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Rural Landscape Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white backdrop-blur-sm transition-colors hover:bg-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="max-h-[70vh] overflow-hidden bg-slate-900">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="h-full max-h-[70vh] w-full object-cover"
              />
            </div>
            <div className="border-t border-slate-200 bg-white px-5 py-4">
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                {activePhoto.region}
              </span>
              <h3 className="mt-1.5 text-base font-bold text-slate-900">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}