"use client"

import Overview from "./pages/overview"
import Infrastruktur from "./pages/infrastruktur"
import Ekonomi from "./pages/ekonomi"
import Kesehatan from "./pages/kesehatan"
import Pendidikan from "./pages/pendidikan"
import Lingkungan from "./pages/lingkungan"
import Clustering from "./pages/clustering"
import Digital from "./pages/digital"
import DataMentah from "./pages/data-mentah"
import Metodologi from "./pages/metodologi"
import AboutUs from "./pages/about-us"
import AnimatedBackground from "./pages/AnimatedBackground"
import PageHeroBanner from "./PageHeroBanner"
import Topbar from "./topbar"

const MODULE_BANNERS: Record<
  string,
  { image: string; badge: string; title: string; subtitle: string; meta: string[] }
> = {
  infrastruktur: {
    image: "/images/desa-pemukiman-lereng.jpg",
    badge: "Dimensi Infrastruktur",
    title: "Infrastruktur & Aksesibilitas Desa",
    subtitle:
      "Pemetaan konektivitas jalan desa, sarana dasar permukiman, listrik, serta aksesibilitas antarwilayah.",
    meta: ["8.494 Desa Jawa Timur", "Skor Akses Dasar & Konektivitas"],
  },
  ekonomi: {
    image: "/images/desa-pertanian-bukit.jpg",
    badge: "Dimensi Ekonomi",
    title: "Ekonomi & Produktivitas Pedesaan",
    subtitle:
      "Evaluasi produktivitas lahan terasering, kelembagaan BUMDes, koperasi, dan kesejahteraan ekonomi warga.",
    meta: ["Basis Agrikultur & UMKM", "Analisis Klaster Ekonomi"],
  },
  kesehatan: {
    image: "/images/desa-telaga-gunung.jpg",
    badge: "Dimensi Kesehatan",
    title: "Kesehatan Masyarakat & Sanitasi",
    subtitle:
      "Sebaran fasilitas layanan kesehatan primer, ketersediaan tenaga medis, air bersih, dan sanitasi lingkungan.",
    meta: ["Akses Puskesmas & Posyandu", "Indeks Kualitas Kesehatan"],
  },
  pendidikan: {
    image: "/images/desa-pemukiman-lereng.jpg",
    badge: "Dimensi Pendidikan",
    title: "Pendidikan & Literasi Masyarakat",
    subtitle:
      "Cakupan lembaga pendidikan dasar hingga menengah serta indeks literasi dan keterampilan sumber daya manusia desa.",
    meta: ["Sebaran Satuan Pendidikan", "Literasi & Partisipasi Belajar"],
  },
  lingkungan: {
    image: "/images/desa-terasering-pagi.jpg",
    badge: "Dimensi Ekologi",
    title: "Ekologi & Ketahanan Lingkungan",
    subtitle:
      "Kualitas tutupan hijau, konservasi lahan pegunungan, pengelolaan lingkungan hidup, dan kesiapsiagaan bencana.",
    meta: ["Konservasi Terasering & Hutan", "Indeks Ketahanan Bencana"],
  },
  digital: {
    image: "/images/desa-kebun-hijau.jpg",
    badge: "Transformasi Digital",
    title: "Kesiapan Digital & Konektivitas",
    subtitle:
      "Jangkauan sinyal seluler, akses internet publik, dan digitalisasi tata kelola administrasi pemerintahan desa.",
    meta: ["Konektivitas Jaringan Desa", "Digital Readiness Index"],
  },
  clustering: {
    image: "/images/desa-lereng-sumbing.jpg",
    badge: "Pemodelan Klaster",
    title: "Klasterisasi Tipologi Wilayah",
    subtitle:
      "Segmentasi klaster desa berbasis pembelajaran mesin untuk perumusan intervensi kebijakan pembangunan yang presisi.",
    meta: ["Klaster Multidimensional", "Jawa Timur • 38 Kab/Kota"],
  },
  "data-mentah": {
    image: "/images/desa-kebun-hijau.jpg",
    badge: "Repositori Indikator",
    title: "Data Mentah Indikator Desa",
    subtitle:
      "Eksplorasi menyeluruh dataset mentah seluruh dimensi tipologi tingkat desa, kecamatan, dan kabupaten.",
    meta: ["8.494 Baris Data Desa", "Filter & Pencarian Interaktif"],
  },
}

interface DashboardProps {
  activePage: string
  setActivePage: (page: string) => void
  onOpenMobileSidebar: () => void
  onBackToIntro?: () => void
}

export default function Dashboard({
  activePage,
  setActivePage,
  onOpenMobileSidebar,
  onBackToIntro,
}: DashboardProps) {
  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <Overview />
      case "infrastruktur":
        return <Infrastruktur />
      case "ekonomi":
        return <Ekonomi />
      case "kesehatan":
        return <Kesehatan />
      case "pendidikan":
        return <Pendidikan />
      case "lingkungan":
        return <Lingkungan />
      case "clustering":
        return <Clustering />
      case "digital":
        return <Digital />
      case "data-mentah":
        return <DataMentah />
      case "metodologi":
        return <Metodologi />
      case "about-us":
        return <AboutUs />
      default:
        return <Overview />
    }
  }

  const moduleBanner = MODULE_BANNERS[activePage]

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-slate-50">
      <AnimatedBackground />

      <Topbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenMobileSidebar={onOpenMobileSidebar}
        onBackToIntro={onBackToIntro}
      />

      <main className="relative z-10 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {moduleBanner && (
            <PageHeroBanner
              compact
              image={moduleBanner.image}
              badge={moduleBanner.badge}
              title={moduleBanner.title}
              subtitle={moduleBanner.subtitle}
              meta={moduleBanner.meta}
            />
          )}
          {renderPage()}
        </div>
      </main>
    </div>
  )
}
