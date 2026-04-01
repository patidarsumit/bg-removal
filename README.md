# L'Oréal Studio — Background Removal POC

A professional product image background removal tool built with Next.js 14, @imgly/background-removal-node, Prisma, and SQLite.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up the database
```bash
npx prisma db push
```

### 3. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features

- **Multi-file upload** — drag & drop PNG and JPG files
- **AI background removal** — runs fully locally via @imgly (no API keys)
- **Preview before save** — toggle per upload; drag slider to compare before/after
- **Direct save mode** — skip preview, save straight to gallery
- **Gallery** — browse all processed images in a responsive grid
- **Filters** — by category, status (saved/pending), date range, filename search
- **Download** — individual processed PNGs with transparent background
- **Delete** — remove images from library and disk

## Product Categories
Skincare · Makeup · Haircare · Fragrance · Other

## Project Structure
```
app/
  page.tsx                  # Upload page
  gallery/page.tsx          # Gallery with filters
  preview/[id]/page.tsx     # Before/after comparison + save/discard
  api/upload/route.ts       # File upload + background removal
  api/images/route.ts       # List + filter images
  api/images/[id]/route.ts  # Patch (save/discard) + delete
  api/settings/route.ts     # App settings
components/
  Navbar.tsx
  Dropzone.tsx
  BeforeAfterSlider.tsx
  ImageCard.tsx
  FilterBar.tsx
lib/
  db.ts                     # Prisma client singleton
  removeBackground.ts       # @imgly wrapper
prisma/
  schema.prisma             # SQLite schema
public/
  uploads/                  # Original images
  processed/                # Transparent PNGs
```
