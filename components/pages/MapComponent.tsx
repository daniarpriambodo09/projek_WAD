// src/app/(your-path)/MapComponent.tsx
"use client"

import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  useMap,
} from "react-leaflet"
import "leaflet/dist/leaflet.css"
import type { LatLngTuple, LatLngBoundsExpression } from "leaflet"
import L from "leaflet"
import { RotateCcw } from "lucide-react"
import { useEffect } from "react"

// Fix icon
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  })
}

// Warna berdasarkan cluster dengan palet Civic Emerald + Sky + Indigo yang harmonis
export const CLUSTER_COLORS: Record<number, string> = {
  0: "#059669",
  1: "#0284C7",
  2: "#4F46E5",
  3: "#D97706",
  4: "#E11D48",
  5: "#0D9488",
}

const getClusterColor = (cluster: number | undefined): string => {
  return cluster !== undefined && CLUSTER_COLORS[cluster]
    ? CLUSTER_COLORS[cluster]
    : "#64748B"
}

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: "custom-cluster-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2.5px solid #ffffff;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.28);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      ">
        <span style="width:6px;height:6px;border-radius:50%;background:#ffffff;opacity:0.9;"></span>
      </div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  })
}

function FitBounds({ markers }: { markers: MapMarker[] }) {
  const map = useMap()
  useEffect(() => {
    if (!map || markers.length === 0) return
    const bounds = L.latLngBounds(markers.map(m => m.position))
    if (markers.length === 1) {
      map.setView(markers[0].position, 12)
    } else {
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [markers, map])
  return null
}

function ResetViewButton({
  markers,
  defaultCenter,
  defaultZoom,
}: {
  markers: MapMarker[]
  defaultCenter: LatLngTuple
  defaultZoom: number
}) {
  const map = useMap()

  const handleReset = () => {
    if (markers.length > 1) {
      const bounds = L.latLngBounds(markers.map((m) => m.position))
      map.fitBounds(bounds, { padding: [50, 50] })
    } else if (markers.length === 1) {
      map.setView(markers[0].position, 12)
    } else {
      map.setView(defaultCenter, defaultZoom)
    }
  }

  return (
    <button
      type="button"
      onClick={handleReset}
      aria-label="Reset tampilan peta"
      title="Reset tampilan peta"
      className="absolute top-3 right-3 z-[998] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-700"
    >
      <RotateCcw className="h-3.5 w-3.5" />
      <span>Reset Peta</span>
    </button>
  )
}

export interface MapMarker {
  name: string
  position: LatLngTuple
  cluster?: number
  label?: string
  // Sisanya bebas — bisa berisi field apa saja
  [key: string]: any
}

interface MapComponentProps {
  markers: MapMarker[]
  center?: LatLngTuple
  zoom?: number
  bounds?: LatLngBoundsExpression
  renderTooltip?: (marker: MapMarker) => React.ReactNode
}

export default function MapComponent({
  markers,
  center = [-7.5, 112.5],
  zoom = 8,
  bounds = [
    [-8.8, 111.0],
    [-6.5, 114.8],
  ],
  renderTooltip,
}: MapComponentProps) {
  if (typeof window === "undefined") return null

  const uniqueClusters = Array.from(
    new Set(
      markers
        .filter(m => m.cluster !== undefined && m.label !== undefined)
        .map(m => `${m.cluster}-${m.label}`)
    )
  ).map(str => {
    const [clusterStr, label] = str.split('-', 2)
    return { cluster: Number(clusterStr), label }
  })

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={center}
        zoom={zoom}
        minZoom={7}
        maxBounds={bounds}
        maxBoundsViscosity={1.0}
        zoomControl={true}
        style={{ height: "100%", width: "100%" }}
        className="rounded-lg"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <FitBounds markers={markers} />
        <ResetViewButton
          markers={markers}
          defaultCenter={center}
          defaultZoom={zoom}
        />
        {markers.map((marker, idx) => (
          <Marker
            key={`${marker.name}-${idx}`}
            position={marker.position}
            icon={createCustomIcon(getClusterColor(marker.cluster))}
          >
            <Tooltip direction="top" offset={[0, -10]}>
              {renderTooltip ? renderTooltip(marker) : marker.name}
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {/* LEGEND */}
      {uniqueClusters.length > 0 && (
        <div
          className="absolute top-3 left-3 z-[998] max-w-[260px] rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-md"
          style={{ fontSize: "12px", lineHeight: "1.5" }}
        >
          <div className="mb-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
            Klaster Tipologi
          </div>
          <div className="space-y-1.5">
            {uniqueClusters
              .sort((a, b) => a.cluster - b.cluster)
              .map(({ cluster, label }) => {
                const color = CLUSTER_COLORS[cluster] || "#64748B"
                return (
                  <div key={cluster} className="flex items-center gap-2">
                    <div
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="font-medium text-slate-700">{label}</span>
                  </div>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}