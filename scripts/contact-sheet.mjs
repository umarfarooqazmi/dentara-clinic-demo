// Dev helper: builds labelled contact sheets of images for visual review.
// Usage: node scripts/contact-sheet.mjs <inputDir> <outPrefix>
import sharp from 'sharp'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
const [dir, out] = process.argv.slice(2)
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
const W = 380, H = 300, COLS = 4, PER = 12
for (let s = 0; s * PER < files.length; s++) {
  const batch = files.slice(s * PER, s * PER + PER)
  const rows = Math.ceil(batch.length / COLS)
  const comps = []
  for (let i = 0; i < batch.length; i++) {
    const img = await sharp(join(dir, batch[i])).resize(W, H - 30, { fit: 'contain', background: '#eee' }).toBuffer()
    const x = (i % COLS) * W, y = Math.floor(i / COLS) * H
    comps.push({ input: img, left: x, top: y + 30 })
    const label = Buffer.from(`<svg width="${W}" height="30"><rect width="100%" height="100%" fill="#222"/><text x="6" y="20" font-size="15" fill="#fff" font-family="Arial">${s * PER + i + 1}: ${batch[i].slice(0, 40)}</text></svg>`)
    comps.push({ input: label, left: x, top: y })
  }
  await sharp({ create: { width: W * COLS, height: H * rows, channels: 3, background: '#fff' } }).composite(comps).jpeg({ quality: 80 }).toFile(`${out}-${s + 1}.jpg`)
  console.log(`${out}-${s + 1}.jpg`)
}
