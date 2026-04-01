"use client"
import { useEffect, useState, useCallback } from "react"
import ImageCard from "@/components/ImageCard"
import FilterBar from "@/components/FilterBar"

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

interface Filters {
  category: string
  status: string
  search: string
  dateFrom: string
  dateTo: string
}

export default function GalleryPage() {
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<Filters>({
    category: "all", status: "all", search: "", dateFrom: "", dateTo: ""
  })

  const fetchImages = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (filters.category !== "all") params.set("category", filters.category)
    if (filters.status !== "all") params.set("status", filters.status)
    if (filters.search) params.set("search", filters.search)
    if (filters.dateFrom) params.set("dateFrom", filters.dateFrom)
    if (filters.dateTo) params.set("dateTo", filters.dateTo)
    const res = await fetch(`/api/images?${params}`)
    const data = await res.json()
    setImages(data.images || [])
    setLoading(false)
  }, [filters])

  useEffect(() => { fetchImages() }, [fetchImages])

  const handleDelete = (id: number) => setImages((prev) => prev.filter((img) => img.id !== id))
  const handleToggleSave = (id: number, saved: boolean) =>
    setImages((prev) => prev.map((img) => img.id === id ? { ...img, saved } : img))

  const updateFilters = (f: Partial<Filters>) => setFilters((prev) => ({ ...prev, ...f }))

  const savedCount = images.filter((i) => i.saved).length
  const pendingCount = images.filter((i) => !i.saved).length

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-noir-900 text-white py-12 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,169,110,0.5) 40px, rgba(200,169,110,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(200,169,110,0.5) 40px, rgba(200,169,110,0.5) 41px)" }}
        />
        <div className="max-w-7xl mx-auto relative">
          <p className="font-sans text-xs tracking-widest uppercase text-gold-400 mb-2">Product Library</p>
          <div className="flex items-end justify-between">
            <h1 className="font-display text-4xl font-medium">Gallery</h1>
            <div className="flex gap-6 text-right">
              <div>
                <p className="font-display text-2xl text-gold-400">{savedCount}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-cream-200/50">Saved</p>
              </div>
              <div>
                <p className="font-display text-2xl text-cream-200/60">{pendingCount}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-cream-200/50">Pending</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gold-500/15 px-8 py-5 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto">
          <FilterBar filters={filters} onChange={updateFilters} total={images.length} />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-square shimmer" />
                <div className="h-3 shimmer w-3/4" />
                <div className="h-3 shimmer w-1/2" />
              </div>
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-16 h-16 border border-gold-500/20 flex items-center justify-center mx-auto">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold-500/50">
                <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
              </svg>
            </div>
            <p className="font-display text-2xl text-noir-700">No images found</p>
            <p className="font-sans text-sm text-noir-600/50">
              {Object.values(filters).some((v) => v && v !== "all")
                ? "Try adjusting your filters"
                : "Upload product images to get started"}
            </p>
            <a href="/" className="btn-gold inline-block mt-2">Upload Images</a>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {images.map((img, i) => (
              <div key={img.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.04}s`, opacity: 0 }}>
                <ImageCard image={img} onDelete={handleDelete} onToggleSave={handleToggleSave} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
