import { removeBackground } from "@imgly/background-removal-node"
import * as fs from "fs"
import * as path from "path"

function getMimeType(inputPath: string): string {
  const ext = path.extname(inputPath).toLowerCase()

  switch (ext) {
    case ".png":
      return "image/png"
    case ".jpg":
    case ".jpeg":
      return "image/jpeg"
    case ".webp":
      return "image/webp"
    default:
      return "application/octet-stream"
  }
}

export async function processImage(
  inputPath: string,
  outputPath: string
): Promise<void> {
  const inputBuffer = fs.readFileSync(inputPath)
  const blob = new Blob([inputBuffer], { type: getMimeType(inputPath) })
  const resultBlob = await removeBackground(blob)
  const arrayBuffer = await resultBlob.arrayBuffer()
  const outputBuffer = Buffer.from(arrayBuffer)
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, outputBuffer)
}
