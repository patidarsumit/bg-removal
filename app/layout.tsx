import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"

export const metadata: Metadata = {
  title: "L'Oréal Studio — Background Removal",
  description: "Professional product image background removal for L'Oréal",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream-50">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
