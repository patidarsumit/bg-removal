import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { processImage } from "@/lib/removeBackground"
import * as fs from "fs"
import * as path from "path"

export const runtime = "nodejs"
export const maxDuration = 60

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const files = formData.getAll("files") as File[]
    const category = (formData.get("category") as string) || "uncategorized"
    const previewBeforeSave = formData.get("previewBeforeSave") === "true"

    if (!files || files.length === 0)
      return NextResponse.json({ error: "No files provided" }, { status: 400 })

    const uploadDir = path.join(process.cwd(), "public", "uploads")
    const processedDir = path.join(process.cwd(), "public", "processed")
    fs.mkdirSync(uploadDir, { recursive: true })
    fs.mkdirSync(processedDir, { recursive: true })

    const results = []

    for (const file of files) {
      const ext = path.extname(file.name) || ".png"
      const base = `${Date.now()}-${Math.random().toString(36).slice(2)}`
      const filename = `${base}${ext}`
      const originalPath = path.join(uploadDir, filename)
      const processedFilename = `${base}-processed.png`
      const processedPath = path.join(processedDir, processedFilename)

      const buffer = Buffer.from(await file.arrayBuffer())
      fs.writeFileSync(originalPath, buffer)

      const record = await prisma.image.create({
        data: {
          filename: file.name,
          originalPath: `/uploads/${filename}`,
          status: "processing",
          category,
          saved: false,
        },
      })

      try {
        await processImage(originalPath, processedPath)
        const updated = await prisma.image.update({
          where: { id: record.id },
          data: {
            processedPath: `/processed/${processedFilename}`,
            status: previewBeforeSave ? "pending_review" : "done",
            saved: !previewBeforeSave,
            processedAt: new Date(),
          },
        })
        results.push(updated)
      } catch (err) {
        console.error(`Background removal failed for ${file.name}:`, err)
        await prisma.image.update({
          where: { id: record.id },
          data: { status: "failed" },
        })
        results.push({ ...record, status: "failed" })
      }
    }

    return NextResponse.json({ images: results })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
