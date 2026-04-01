"use client"
import { useCallback, useState } from "react"

const CATEGORIES = ["skincare", "makeup", "haircare", "fragrance", "other"]

interface Props {
  onUpload: (files: File[], category: string, preview: boolean) => void
  uploading: boolean
}

export default function Dropzone({ onUpload, uploading }: Props) {
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [category, setCategory] = useState("skincare")
  const [previewMode, setPreviewMode] = useState(true)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const dropped = Array.from(e.dataTransfer.files).filter(
      (f) => f.type === "image/png" || f.type === "image/jpeg"
    )
    setFiles((prev) => [...prev, ...dropped])
  }, [])

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || [])
    setFiles((prev) => [...prev, ...selected])
  }

  const removeFile = (i: number) => setFiles((f) => f.filter((_, idx) => idx !== i))

  const handleSubmit = () => {
    if (files.length === 0) return
    onUpload(files, category, previewMode)
    setFiles([])
  }

  return (
    <div className="space-y-6">
      {/* Drop area */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed transition-all duration-300 cursor-pointer group
          ${dragging
            ? "border-gold-500 bg-gold-500/5"
            : "border-gold-500/30 hover:border-gold-500/60 bg-cream-100/50"
          }`}
        style={{ minHeight: 220 }}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input
          id="file-input"
          type="file"
          multiple
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={handleInput}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
          <div className={`w-16 h-16 border border-gold-500/40 flex items-center justify-center transition-transform duration-300 ${dragging ? "scale-110" : "group-hover:scale-105"}`}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold-600">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
          </div>
          <div className="text-center">
            <p className="font-display text-lg text-noir-800">
              {dragging ? "Release to add images" : "Drop product images here"}
            </p>
            <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50 mt-1">
              PNG · JPG · Multiple files supported
            </p>
          </div>
        </div>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          <p className="font-sans text-xs tracking-widest uppercase text-noir-600/50">
            {files.length} file{files.length > 1 ? "s" : ""} selected
          </p>
          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
            {files.map((f, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 bg-cream-100 border border-gold-500/15">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-1 h-6 bg-gold-500 flex-shrink-0" />
                  <span className="font-sans text-xs text-noir-700 truncate">{f.name}</span>
                  <span className="font-sans text-xs text-noir-600/40 flex-shrink-0">
                    {(f.size / 1024).toFixed(0)}kb
                  </span>
                </div>
                <button onClick={(e) => { e.stopPropagation(); removeFile(i) }}
                  className="text-noir-600/30 hover:text-noir-800 transition-colors ml-2 flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Options */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-xs tracking-widest uppercase text-noir-600/60 mb-2">
            Product Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white border border-gold-500/20 px-3 py-2.5 font-sans text-sm text-noir-700 outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-sans text-xs tracking-widest uppercase text-noir-600/60 mb-2">
            Save Mode
          </label>
          <div className="flex border border-gold-500/20 overflow-hidden">
            <button
              onClick={() => setPreviewMode(true)}
              className={`flex-1 py-2.5 font-sans text-xs tracking-wide uppercase transition-all ${
                previewMode ? "bg-noir-900 text-white" : "bg-white text-noir-600 hover:bg-cream-100"
              }`}
            >
              Preview first
            </button>
            <button
              onClick={() => setPreviewMode(false)}
              className={`flex-1 py-2.5 font-sans text-xs tracking-wide uppercase transition-all ${
                !previewMode ? "bg-noir-900 text-white" : "bg-white text-noir-600 hover:bg-cream-100"
              }`}
            >
              Direct save
            </button>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={files.length === 0 || uploading}
        className="btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
      >
        {uploading ? "Processing images..." : `Remove Background${files.length > 0 ? ` · ${files.length} file${files.length > 1 ? "s" : ""}` : ""}`}
      </button>
    </div>
  )
}
