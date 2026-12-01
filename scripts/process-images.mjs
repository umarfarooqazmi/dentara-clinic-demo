// Crops & converts source photos into /public/images and regenerates CREDITS.md.
// Usage: node scripts/process-images.mjs <dir containing <id>.jpg originals>
// Originals are downloaded from images.unsplash.com/photo-<id> (Unsplash License).
import sharp from 'sharp'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder containing the original <id>.jpg files')
const manifest = JSON.parse(readFileSync('scripts/images.manifest.json', 'utf8'))

for (const img of manifest.images) {
  const input = join(src, `${img.id}.jpg`)
  if (!existsSync(input)) {
    console.warn('missing', input)
    continue
  }
  const out = join('public/images', img.out)
  mkdirSync(dirname(out), { recursive: true })
  let p = sharp(input).rotate().resize(img.w, img.h, { fit: 'cover', position: img.position ?? 'attention' })
  p = img.out.endsWith('.jpg') ? p.jpeg({ quality: 80, mozjpeg: true }) : p.webp({ quality: 74, effort: 6 })
  const info = await p.toFile(out)
  console.log(out, `${Math.round(info.size / 1024)} KB`)
}

const rows = manifest.images
  .map((i) => `| \`public/images/${i.out}\` | [${i.author}](${i.page}) | Unsplash License |`)
  .join('\n')
writeFileSync(
  'CREDITS.md',
  `# Photo credits

All photographs are real photos published on [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license) (free for commercial use, no permission
required). Images were downloaded, cropped and converted to WebP for this demo — none are
hot-linked. No AI-generated images, illustrations or clip art are used. UI icons are
[Lucide](https://lucide.dev) (ISC licence) plus simple hand-drawn SVG brand glyphs.

Every image was reviewed against the project's photography rules (people-free or male-only,
no graphic content, no wall art/posters/reflections showing people) before inclusion.

| File | Photographer / source | Licence |
| --- | --- | --- |
${rows}

Doctor profiles intentionally use typographic initials cards instead of photos
(\`public/images/doctors/\` is empty). Add a photo path in \`src/data/doctors.ts\` to use one.
`,
)
console.log('CREDITS.md written')
