# Where to put images

No code changes are needed for most photos. Drop the file in the right folder with the right name.

| Folder            | What goes there                                   | Naming rule |
| ----------------- | ------------------------------------------------- | ----------- |
| `ministries/`     | One photo per ministry card                       | Filename = ministry slug: `youth.jpg`, `campus-connect.jpg`, `womens-ministry.jpg`, `worship-team.jpg`, `prayer-ministry.jpg`, `outreach.jpg` (already there: `kids-church.jpg`, `mens-ministry.jpg`) |
| `gallery/`        | Photos for the Home page gallery                  | Start with a number, then describe the photo: `05-sunday-worship.jpg`. The words become the alt text for screen readers |
| `leaders/`        | Leader portraits                                  | Filename = leader slug from `src/data/leaders.js`, e.g. `pastor-john.jpg` |
| `backgrounds/`    | Page header and call-to-action backgrounds        | Imported by name in the page file (`about-header.jpg`, `new-here-cta.jpg`) |

Accepted types: .jpg .jpeg .png .webp
Tip: resize photos to about 1000px wide before adding them. Big phone photos (4000px+) slow the site down.
