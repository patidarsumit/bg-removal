import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import * as fs from "fs"
import * as path from "path"

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: routeId } = await params
  const id = parseInt(routeId)
  const body = await req.json()
  const image = await prisma.image.update({
    where: { id },
    data: {
      saved: body.saved !== undefined ? body.saved : undefined,
      status: body.status || undefined,
    },
  })
  return NextResponse.json({ image })
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: routeId } = await params
  const id = parseInt(routeId)
  const image = await prisma.image.findUnique({ where: { id } })
  if (!image) return NextResponse.json({ error: "Not found" }, { status: 404 })

  try {
    if (image.originalPath) {
      const p = path.join(process.cwd(), "public", image.originalPath)
      if (fs.existsSync(p)) fs.unlinkSync(p)
    }
    if (image.processedPath) {
      const p = path.join(process.cwd(), "public", image.processedPath)
      if (fs.existsSync(p)) fs.unlinkSync(p)
    }
  } catch {}

  await prisma.image.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
