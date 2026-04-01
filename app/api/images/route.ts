import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get("category")
  const status = searchParams.get("status")
  const search = searchParams.get("search")
  const dateFrom = searchParams.get("dateFrom")
  const dateTo = searchParams.get("dateTo")

  const where: Record<string, unknown> = {}
  if (category && category !== "all") where.category = category
  if (status === "saved") where.saved = true
  else if (status === "pending") where.saved = false
  if (search) where.filename = { contains: search }
  if (dateFrom || dateTo) {
    where.createdAt = {}
    if (dateFrom) (where.createdAt as Record<string,unknown>).gte = new Date(dateFrom)
    if (dateTo) (where.createdAt as Record<string,unknown>).lte = new Date(dateTo)
  }

  const images = await prisma.image.findMany({
    where,
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json({ images })
}
