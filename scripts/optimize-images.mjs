// ==========================================================
// IMAGE OPTIMISER
// Turns your ORIGINAL (big) photos into website-ready photos,
// sized for sharp display on phones, laptops and retina screens.
//
// How to use:
//   1. Put the original photos in the "originals" folder, in the matching sub-folder:
//        originals/ministries/youth.jpg
//        originals/gallery/05-sunday-worship.jpg
//        originals/leaders/pastor-john.jpg
//        originals/backgrounds/about-header.jpg
//   2. Run:  node scripts/optimize-images.mjs
//   3. The finished photos appear in src/assets/images/<same folder>/ as .jpg
//
// It NEVER enlarges a photo (enlarging only makes it blurry) and it tells you
// when an original is too small to look sharp.
// ==========================================================
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

// target  = the widest copy we keep (about 2x the biggest size shown on the site,
//           so retina / phone screens stay sharp)
// minimum = below this width the photo will look soft, so we warn you
const folders = {
  ministries: { target: 1200, minimum: 800 },
  gallery: { target: 1000, minimum: 600 },
  leaders: { target: 800, minimum: 500 },
  backgrounds: { target: 2400, minimum: 1600 },
}

const inputRoot = path.join(process.cwd(), 'originals')
const outputRoot = path.join(process.cwd(), 'src', 'assets', 'images')
const allowed = ['.jpg', '.jpeg', '.png', '.webp']

let processed = 0
let warnings = 0

for (const [folder, { target, minimum }] of Object.entries(folders)) {
  const inputDir = path.join(inputRoot, folder)
  if (!fs.existsSync(inputDir)) continue

  fs.mkdirSync(path.join(outputRoot, folder), { recursive: true })

  for (const file of fs.readdirSync(inputDir)) {
    const extension = path.extname(file).toLowerCase()
    if (!allowed.includes(extension)) continue

    const inputPath = path.join(inputDir, file)
    const name = path.basename(file, path.extname(file))
    const outputPath = path.join(outputRoot, folder, `${name}.jpg`)

    const { width } = await sharp(inputPath).metadata()

    await sharp(inputPath)
      .rotate() // respects the phone's "which way is up" setting
      .resize({ width: target, withoutEnlargement: true }) // shrink only, never enlarge
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(outputPath)

    processed++
    const kb = Math.round(fs.statSync(outputPath).size / 1024)
    console.log(`OK    ${folder}/${name}.jpg  (${Math.min(width, target)}px wide, ${kb} KB)`)

    if (width < minimum) {
      warnings++
      console.log(
        `  ! LOW RESOLUTION: the original is only ${width}px wide. Ask for the original file (want ${minimum}px+).`,
      )
    }
  }
}

if (processed === 0) {
  console.log('No photos found. Put originals in originals/ministries, originals/gallery, originals/leaders or originals/backgrounds.')
} else {
  console.log(`\nDone: ${processed} photo(s) processed, ${warnings} low-resolution warning(s).`)
}
