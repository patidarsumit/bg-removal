import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET() {
  let settings = await prisma.settings.findUnique({ where: { id: 1 } })
  if (!settings) {
    settings = await prisma.settings.create({ data: { id: 1, previewBeforeSave: true } })
  }
  return NextResponse.json({ settings })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const settings = await prisma.settings.upsert({
    where: { id: 1 },
    update: { previewBeforeSave: body.previewBeforeSave },
    create: { id: 1, previewBeforeSave: body.previewBeforeSave },
  })
  return NextResponse.json({ settings })
}
