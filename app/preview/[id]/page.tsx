"use client"
import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import BeforeAfterSlider from "@/components/BeforeAfterSlider"

interface Image {
  id: number
  filename: string
  originalPath: string
  processedPath: string | null
  status: string
  saved: boolean
  category: string
}

export default function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [image, setImage] = useState<Image | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/images?all=true`)
      .then((r) => r.json())
      .then((d) => {
        const found = d.images?.find((img: Image) => img.id === parseInt(id))
        setImage(found || null)
        setLoading(false)
      })
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    await fetch(`/api/images/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saved: true, status: "done" }),
    })
    router.push("/gallery")
  }

  const handleDiscard = async () => {
    await fetch(`/api/images/${id}`, { method: "DELETE" })
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="space-y-3 w-80">
          <div className="h-64 shimmer" />
          <div className="h-4 shimmer w-3/4" />
          <div className="h-4 shimmer w-1/2" />
        </div>
      </div>
    )
  }

  if (!image) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="font-display text-2xl text-noir-800">Image not found</p>
          <button onClick={() => router.push("/")} className="btn-gold">Back to Upload</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <div className="border-b border-gold-500/15 bg-white px-8 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50 mb-1">Preview</p>
            <h1 className="font-display text-xl text-noir-800">{image.filename}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleDiscard} className="btn-ghost">
              Discard
            </button>
            <button onClick={handleSave} disabled={saving} className="btn-gold disabled:opacity-50">
              {saving ? "Saving..." : "Save to Gallery"}
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-5xl mx-auto px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Slider */}
          <div className="space-y-3">
            <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50">
              Drag to compare
            </p>
            {image.processedPath ? (
              <BeforeAfterSlider before={image.originalPath} after={image.processedPath} />
            ) : (
              <div className="aspect-square bg-cream-100 flex items-center justify-center">
                <p className="font-sans text-sm text-noir-600/50">Processing failed</p>
              </div>
            )}
          </div>

          {/* Details + downloads */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-noir-800">Image Details</h2>
              <div className="space-y-3">
                {[
                  { label: "Filename", value: image.filename },
                  { label: "Category", value: image.category },
                  { label: "Status", value: image.processedPath ? "Background removed" : "Processing failed" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 border-b border-gold-500/10">
                    <span className="font-sans text-xs tracking-widest uppercase text-noir-600/50">{row.label}</span>
                    <span className="font-sans text-sm text-noir-700 capitalize">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Downloads */}
            {image.processedPath && (
              <div className="space-y-3">
                <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50">Downloads</p>
                <div className="space-y-2">
                  <a href={image.processedPath} download
                    className="flex items-center justify-between p-3 border border-gold-500/20 bg-white hover:border-gold-500 transition-colors group">
                    <span className="font-sans text-sm text-noir-700">Processed PNG (transparent)</span>
                    <svg className="text-gold-500 group-hover:translate-x-1 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                    </svg>
                  </a>
                  <a href={image.originalPath} download
                    className="flex items-center justify-between p-3 border border-gold-500/20 bg-white hover:border-gold-500 transition-colors group">
                    <span className="font-sans text-sm text-noir-700">Original image</span>
                    <svg className="text-gold-500 group-hover:translate-x-1 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                    </svg>
                  </a>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-gold-500/10 space-y-3">
              <p className="font-body text-sm text-noir-600/70 italic" style={{ fontFamily: "var(--font-cormorant)" }}>
                Review the result before saving to your product library. You can discard and re-upload if needed.
              </p>
              <div className="flex gap-3">
                <button onClick={handleDiscard} className="btn-ghost flex-1">Discard</button>
                <button onClick={handleSave} disabled={saving} className="btn-gold flex-1 disabled:opacity-50">
                  {saving ? "Saving..." : "Save to Gallery"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
