"use client"

const CATEGORIES = ["all", "skincare", "makeup", "haircare", "fragrance", "other"]

interface Filters {
  category: string
  status: string
  search: string
  dateFrom: string
  dateTo: string
}

interface Props {
  filters: Filters
  onChange: (f: Partial<Filters>) => void
  total: number
}

export default function FilterBar({ filters, onChange, total }: Props) {
  return (
    <div className="space-y-4">
      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c}
            onClick={() => onChange({ category: c })}
            className={`font-sans text-xs tracking-widest uppercase px-4 py-1.5 border transition-all duration-200 ${
              filters.category === c
                ? "bg-noir-900 text-white border-noir-900"
                : "bg-white text-noir-600 border-gold-500/20 hover:border-gold-500"
            }`}
          >
            {c === "all" ? "All Products" : c}
          </button>
        ))}
      </div>

      {/* Second row — search + status + dates */}
      <div className="flex flex-wrap gap-3 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-noir-600/30" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search by filename..."
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            className="w-full bg-white border border-gold-500/20 pl-8 pr-3 py-2 font-sans text-sm text-noir-700 outline-none focus:border-gold-500 transition-colors placeholder:text-noir-600/30"
          />
        </div>

        {/* Status */}
        <select
          value={filters.status}
          onChange={(e) => onChange({ status: e.target.value })}
          className="bg-white border border-gold-500/20 px-3 py-2 font-sans text-sm text-noir-700 outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer min-w-32"
        >
          <option value="all">All status</option>
          <option value="saved">Saved</option>
          <option value="pending">Pending</option>
        </select>

        {/* Dates */}
        <input type="date" value={filters.dateFrom}
          onChange={(e) => onChange({ dateFrom: e.target.value })}
          className="bg-white border border-gold-500/20 px-3 py-2 font-sans text-sm text-noir-700 outline-none focus:border-gold-500 transition-colors"
        />
        <span className="font-sans text-xs text-noir-600/40">to</span>
        <input type="date" value={filters.dateTo}
          onChange={(e) => onChange({ dateTo: e.target.value })}
          className="bg-white border border-gold-500/20 px-3 py-2 font-sans text-sm text-noir-700 outline-none focus:border-gold-500 transition-colors"
        />

        {/* Count */}
        <span className="font-sans text-xs text-noir-600/50 ml-auto">
          {total} image{total !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  )
}
