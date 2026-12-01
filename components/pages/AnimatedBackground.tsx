"use client"

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-civic-grid"
    >
      <div
        className="absolute -top-24 right-0 h-[420px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(5, 150, 105, 0.07) 0%, rgba(2, 132, 199, 0.03) 55%, transparent 75%)",
        }}
      />
    </div>
  )
}
