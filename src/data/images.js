// ==========================================================
// IMAGE LOOKUPS
// import.meta.glob is a Vite feature: it finds every image in a folder
// at build time, so you can ADD A PHOTO WITHOUT TOUCHING ANY CODE.
// See src/assets/images/README.md for the naming rules.
// ==========================================================

// Turns { '../assets/images/ministries/youth.jpg': '/assets/youth-abc.jpg' }
// into { youth: '/assets/youth-abc.jpg' }  (filename without extension = the key)
function byFileName(files) {
  const lookup = {}
  for (const path in files) {
    const fileName = path.split('/').pop()
    lookup[fileName.replace(/\.[^.]+$/, '')] = files[path]
  }
  return lookup
}

const ministryFiles = import.meta.glob('../assets/images/ministries/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const leaderFiles = import.meta.glob('../assets/images/leaders/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const galleryFiles = import.meta.glob('../assets/images/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const ministryImages = byFileName(ministryFiles)
const leaderImages = byFileName(leaderFiles)

// Returns the photo for a ministry, or null (the card then shows a coloured placeholder).
export function getMinistryImage(slug) {
  return ministryImages[slug] || null
}

export function getLeaderImage(slug) {
  return leaderImages[slug] || null
}

// Gallery: every photo in the gallery folder, in filename order.
// "03-church-family-gathering.jpg" becomes the alt text "Church family gathering".
export const galleryImages = Object.keys(galleryFiles)
  .sort()
  .map((path, index) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '')
    const words = name.replace(/^\d+-/, '').replace(/-/g, ' ')
    return {
      id: index,
      src: galleryFiles[path],
      alt: words.charAt(0).toUpperCase() + words.slice(1),
    }
  })
