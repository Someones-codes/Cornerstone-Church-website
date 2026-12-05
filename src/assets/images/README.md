# Where to put images

No code changes are needed for most photos. Drop the file in the right folder with the right name.

| Folder            | What goes there                                   | Naming rule |
| ----------------- | ------------------------------------------------- | ----------- |
| `ministries/`     | One photo per ministry card                       | Filename = ministry slug: `youth.jpg`, `womens-ministry.jpg`, `worship-team.jpg`, `prayer-ministry.jpg`, `outreach.jpg` (already there: `kids-church`, `mens-ministry`, `campus-connect`) |
| `gallery/`        | Photos for the Home page gallery                  | Start with a number, then describe the photo: `05-sunday-worship.jpg`. The words become the alt text for screen readers |
| `leaders/`        | Leader portraits                                  | Filename = leader slug from `src/data/leaders.js`, e.g. `pastor-john.jpg` |
| `backgrounds/`    | Page header and call-to-action backgrounds        | Imported by name in the page file (`about-header.jpg`, `new-here-cta.jpg`) |
| `give/`           | Zapper QR code and app-store icons                | Used by the Give page. Replace `zapper-qr.png` if the QR ever changes |

Accepted types: .jpg .jpeg .png .webp

## Keeping photos sharp (important)

A photo can only be shown sharply at about HALF its pixel width on a phone or retina screen.
Stretching a small photo larger than it is makes it blurry, and nothing can fix that afterwards.
So always start from the biggest ORIGINAL photo you can get.

Sizes to aim for (original width):
- Ministry card photos: 1200px or more
- Gallery photos: 1000px or more
- Page header / call-to-action backgrounds: 2000px or more
- Leader portraits: 800px or more

Getting originals:
- WhatsApp: ask the sender to send the photo as a DOCUMENT (paperclip, Document), not as a photo. WhatsApp shrinks normal photos.
- Facebook: open the photo, then Options, Download. Screenshots are always too small.
- A phone camera photo is usually 3000-4000px wide, which is perfect.

Making them website-ready automatically:
1. One-time: `npm install -D sharp`
2. Put the originals in `originals/<folder>/` (same folder names as above) in the project root.
3. Run `node scripts/optimize-images.mjs`
4. It shrinks them to the right size (never enlarging) into `src/assets/images/`, and warns about any that are too small.
