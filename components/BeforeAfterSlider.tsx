"use client"
import { useRef, useState, useCallback } from "react"

interface Props {
  before: string
  after: string
}

export default function BeforeAfterSlider({ before, after }: Props) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
    setPos(pct)
  }, [])

  const onMouseDown = (e: React.MouseEvent) => {
    dragging.current = true
    updatePos(e.clientX)
    const onMove = (ev: MouseEvent) => { if (dragging.current) updatePos(ev.clientX) }
    const onUp = () => { dragging.current = false }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp, { once: true })
  }

  const onTouchMove = (e: React.TouchEvent) => updatePos(e.touches[0].clientX)

  return (
    <div
      ref={containerRef}
      className="before-after-slider w-full rounded-none select-none"
      style={{ aspectRatio: "1 / 1", background: "#f0ebe4" }}
      onMouseDown={onMouseDown}
      onTouchMove={onTouchMove}
      onTouchStart={(e) => updatePos(e.touches[0].clientX)}
    >
      {/* After (background) */}
      <div className="absolute inset-0 checkered">
        <img src={after} alt="Processed" className="w-full h-full object-contain" />
      </div>
      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Original" className="w-full h-full object-contain" style={{ width: `${10000/pos}%`, maxWidth: "none" }} />
      </div>
      {/* Divider */}
      <div className="divider" style={{ left: `${pos}%` }}>
        <div className="handle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="2">
            <path d="M8 9l-3 3 3 3M16 9l3 3-3 3"/>
          </svg>
        </div>
      </div>
      {/* Labels */}
      <div className="absolute top-3 left-3 bg-noir-900/70 text-white font-sans text-xs tracking-widest uppercase px-2 py-1 pointer-events-none">Before</div>
      <div className="absolute top-3 right-3 bg-gold-500/90 text-white font-sans text-xs tracking-widest uppercase px-2 py-1 pointer-events-none">After</div>
    </div>
  )
}
