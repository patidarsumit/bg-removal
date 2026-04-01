"use client"
import { useState } from "react"
import Dropzone from "@/components/Dropzone"
import { useRouter } from "next/navigation"

interface Result {
  id: number
  filename: string
  processedPath: string | null
  status: string
  saved: boolean
}

export default function UploadPage() {
  const [uploading, setUploading] = useState(false)
  const [results, setResults] = useState<Result[]>([])
  const router = useRouter()

  const handleUpload = async (files: File[], category: string, preview: boolean) => {
    setUploading(true)
    setResults([])
    const form = new FormData()
    files.forEach((f) => form.append("files", f))
    form.append("category", category)
    form.append("previewBeforeSave", String(preview))

    try {
      const res = await fetch("/api/upload", { method: "POST", body: form })
      const data = await res.json()
      setResults(data.images || [])
      if (preview && data.images?.length > 0) {
        const first = data.images[0]
        if (first.status === "pending_review") {
          setTimeout(() => router.push(`/preview/${first.id}`), 1200)
        }
      }
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-noir-900 text-white py-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,169,110,0.5) 40px, rgba(200,169,110,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(200,169,110,0.5) 40px, rgba(200,169,110,0.5) 41px)" }}
        />
        <div className="max-w-3xl mx-auto relative">
          <p className="font-sans text-xs tracking-widest uppercase text-gold-400 mb-3 animate-fade-up stagger-1">
            Product Studio
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-medium mb-4 animate-fade-up stagger-2">
            Background Removal
          </h1>
          <p className="font-body text-lg text-cream-200/70 animate-fade-up stagger-3" style={{ fontFamily: "var(--font-cormorant)" }}>
            Transform product photography with precision AI — isolate any product instantly.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-8 py-12 space-y-10">
        <div className="animate-fade-up stagger-2">
          <Dropzone onUpload={handleUpload} uploading={uploading} />
        </div>

        {/* Processing state */}
        {uploading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 shimmer" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-4 animate-fade-up">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gold-500/20" />
              <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50">
                Processing complete
              </p>
              <div className="flex-1 h-px bg-gold-500/20" />
            </div>
            <div className="space-y-2">
              {results.map((r) => (
                <div key={r.id} className="flex items-center gap-4 p-4 bg-white border border-gold-500/15">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    r.status === "done" || r.status === "pending_review" ? "bg-gold-500" :
                    r.status === "failed" ? "bg-red-400" : "bg-amber-400"
                  }`} />
                  <span className="font-sans text-sm text-noir-700 flex-1 truncate">{r.filename}</span>
                  <span className={`font-sans text-xs tracking-wide uppercase px-2 py-0.5 ${
                    r.status === "done" ? "bg-green-50 text-green-700" :
                    r.status === "pending_review" ? "bg-amber-50 text-amber-700" :
                    r.status === "failed" ? "bg-red-50 text-red-700" : "bg-gray-100 text-gray-600"
                  }`}>
                    {r.status === "pending_review" ? "Awaiting review" :
                     r.status === "done" ? "Saved" :
                     r.status === "failed" ? "Failed" : r.status}
                  </span>
                  {r.processedPath && (
                    <a href={`/preview/${r.id}`} className="font-sans text-xs tracking-widest uppercase text-gold-600 hover:text-gold-700 transition-colors">
                      Preview →
                    </a>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => router.push("/gallery")} className="btn-gold">
                View Gallery
              </button>
              <button onClick={() => setResults([])} className="btn-ghost">
                Upload More
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
