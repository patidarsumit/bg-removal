"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const path = usePathname()
  const links = [
    { href: "/", label: "Upload" },
    { href: "/gallery", label: "Gallery" },
  ]
  return (
    <nav className="border-b border-gold-500/20 bg-cream-50/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-noir-900 flex items-center justify-center">
            <span className="text-gold-500 font-display text-sm font-semibold">L</span>
          </div>
          <div>
            <span className="font-display text-sm font-medium tracking-widest uppercase text-noir-800">
              L'Oréal
            </span>
            <span className="text-gold-500 mx-2 text-xs">·</span>
            <span className="font-sans text-xs tracking-widest uppercase text-noir-600 opacity-60">
              Studio
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                path === l.href
                  ? "text-gold-600 border-b border-gold-500 pb-0.5"
                  : "text-noir-600 hover:text-gold-600"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
