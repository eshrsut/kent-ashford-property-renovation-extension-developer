# Drop real project photos here

Save a photo with the **exact project slug** as the filename (`.jpg`,
`.jpeg`, `.png` or `.webp` all work) and the site will automatically use it
instead of the sample photo — no code changes needed.

**Multiple photos for one project?** Add `-2`, `-3`, etc. after the slug:
`ashford-rear-extension.jpg`, `ashford-rear-extension-2.jpg`,
`ashford-rear-extension-3.jpg`. They'll show as a gallery with thumbnails,
and visitors can click any photo to view it full-screen.

| Project | Filename to use |
|---|---|
| Garden Patio Replacement, Ashford | `ashford-patio-paving.jpg` (real photos uploaded) |
| Block Paving Driveway, Ashford | `ashford-block-paving.jpg` (real photos uploaded) |
| Slate Re-Roof with Dormer, Dover | `dover-slate-roofing.jpg` (real photos uploaded) |
| Listed Building Groundworks, Dover | `dover-listed-building-groundworks.jpg` (real photos uploaded) |

Only real, completed jobs with genuine photos belong in `src/data/projects.ts` —
don't add an entry here with an invented title/summary and a stock sample
photo behind it. A project listing makes a specific claim ("we did this job,
at this address"), so it needs a real photo to back that claim, unlike a
service page's generic sample photo.

Tips:
- Landscape orientation, roughly 1200×900px or larger, works best.
- After adding files, run `npm run build` to check locally, then commit and
  push — the GitHub Pages workflow redeploys automatically.
- Adding a new project entirely? Add it to `src/data/projects.ts` first,
  then drop a photo here named after its `slug`.
