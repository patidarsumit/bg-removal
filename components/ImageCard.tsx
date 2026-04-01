"use client"
import { useState } from "react"
import Link from "next/link"

interface Image {
  id: number
  filename: string
  originalPath: string
  processedPath: string | null
  status: string
  saved: boolean
  category: string
  createdAt: string
}

interface Props {
  image: Image
  onDelete: (id: number) => void
  onToggleSave: (id: number, saved: boolean) => void
}

const CATEGORY_COLORS: Record<string, string> = {
  skincare: "bg-blue-50 text-blue-700",
  makeup: "bg-pink-50 text-pink-700",
  haircare: "bg-amber-50 text-amber-700",
  fragrance: "bg-purple-50 text-purple-700",
  other: "bg-gray-100 text-gray-600",
}

export default function ImageCard({ image, onDelete, onToggleSave }: Props) {
  const [hover, setHover] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!confirm("Remove this image from the library?")) return
    setDeleting(true)
    await fetch(`/api/images/${image.id}`, { method: "DELETE" })
    onDelete(image.id)
  }

  const handleToggleSave = async (e: React.MouseEvent) => {
    e.preventDefault()
    await fetch(`/api/images/${image.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saved: !image.saved }),
    })
    onToggleSave(image.id, !image.saved)
  }

  const src = image.processedPath || image.originalPath
  const catColor = CATEGORY_COLORS[image.category] || CATEGORY_COLORS.other

  return (
    <div
      className={`card-hover bg-white border border-gold-500/15 overflow-hidden group ${deleting ? "opacity-0 scale-95 transition-all duration-300" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
        <div className={`absolute inset-0 ${image.processedPath ? "checkered" : "bg-cream-100"}`}>
          <img
            src={src}
            alt={image.filename}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {/* Status badge */}
        {image.status === "pending_review" && (
          <div className="absolute top-2 left-2 bg-amber-500 text-white font-sans text-xs tracking-wide uppercase px-2 py-0.5">
            Review
          </div>
        )}
        {/* Hover actions */}
        <div className={`absolute inset-0 bg-noir-900/60 flex items-center justify-center gap-2 transition-opacity duration-200 ${hover ? "opacity-100" : "opacity-0"}`}>
          {image.processedPath && (
            <Link href={`/preview/${image.id}`}
              aria-label="Compare image"
              title="Compare image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-noir-800 transition-colors hover:bg-gold-500 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M8 3H5a2 2 0 00-2 2v3M16 3h3a2 2 0 012 2v3M8 21H5a2 2 0 01-2-2v-3M16 21h3a2 2 0 002-2v-3"/>
                <path d="M9 12h6"/>
              </svg>
            </Link>
          )}
          <a
            href={src}
            download
            aria-label="Download image"
            title="Download image"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-noir-800 transition-colors hover:bg-gold-500 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M12 3v12"/>
              <path d="M7 10l5 5 5-5"/>
              <path d="M5 21h14"/>
            </svg>
          </a>
          <button
            onClick={handleDelete}
            aria-label="Delete image"
            title="Delete image"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-600 transition-colors hover:bg-red-600 hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M3 6h18"/>
              <path d="M8 6V4h8v2"/>
              <path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6M14 11v6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 border-t border-gold-500/10">
        <div className="flex items-start justify-between gap-2">
          <p className="font-sans text-xs text-noir-700 truncate flex-1" title={image.filename}>
            {image.filename}
          </p>
          <button onClick={handleToggleSave} title={image.saved ? "Saved" : "Not saved"}>
            <svg width="14" height="14" viewBox="0 0 24 24"
              fill={image.saved ? "#c8a96e" : "none"}
              stroke="#c8a96e" strokeWidth="1.5">
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className={`font-sans text-xs px-2 py-0.5 rounded-full capitalize ${catColor}`}>
            {image.category}
          </span>
          <span className="font-sans text-xs text-noir-600/40">
            {new Date(image.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  )
}
