"use client"

import type React from "react"

export interface PageHeroBannerProps {
  image: string
  imageAlt?: string
  badge?: string
  title: string
  subtitle: string
  meta?: string[]
  compact?: boolean
  rightSlot?: React.ReactNode
  children?: React.ReactNode
}

export default function PageHeroBanner({
  image,
  imageAlt,
  badge,
  title,
  subtitle,
  meta,
  compact = false,
  rightSlot,
  children,
}: PageHeroBannerProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div
        className={`relative overflow-hidden bg-slate-900 ${
          compact ? "min-h-[136px] sm:min-h-[152px]" : "min-h-[188px] sm:min-h-[212px]"
        }`}
      >
        <img
          src={image}
          alt={imageAlt || title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Editorial slate scrim for crisp typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/78 to-slate-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />

        <div
          className={`relative z-10 flex h-full flex-col justify-between gap-4 sm:flex-row sm:items-end ${
            compact ? "px-5 py-5 sm:px-6 sm:py-5" : "px-5 py-6 sm:px-7 sm:py-7"
          }`}
        >
          <div className="max-w-2xl min-w-0">
            {badge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {badge}
              </span>
            )}

            <h1
              className={`font-bold tracking-tight text-white ${
                compact ? "mt-2 text-xl sm:text-2xl" : "mt-2.5 text-2xl sm:text-3xl"
              }`}
            >
              {title}
            </h1>

            <p className="mt-1.5 text-xs leading-relaxed text-slate-200/95 sm:text-sm">
              {subtitle}
            </p>

            {meta && meta.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {meta.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/25 bg-slate-950/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          {rightSlot && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {rightSlot}
            </div>
          )}
        </div>
      </div>

      {children && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
          {children}
        </div>
      )}
    </div>
  )
}
