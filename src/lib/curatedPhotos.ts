/**
 * Real, freely-licensed construction/renovation photos (Pexels — free to
 * use, no attribution required) used as sample photos until real project
 * or service photos are uploaded (see src/lib/localPhoto.ts, which takes
 * priority over these whenever a matching file exists). Keyed by division
 * slug (src/data/divisions.ts) since curating one set per individual
 * service would mean dozens of lookups for little real benefit.
 */
export const curatedPhotos: Record<string, string[]> = {
  "roofing-exterior": [
    "https://images.pexels.com/photos/31763538/pexels-photo-31763538.jpeg",
    // Terraced houses with clay pantile roofs, UK.
    "https://images.pexels.com/photos/39060800/pexels-photo-39060800.jpeg",
    // Rooftops and chimney pots, Hastings, England.
    "https://images.pexels.com/photos/11827651/pexels-photo-11827651.jpeg",
    // Roof vent pipe with lead flashing, Shaftesbury, England.
    "https://images.pexels.com/photos/17203796/pexels-photo-17203796.jpeg",
    // Ordinary house chimney stack, Derby, England.
    "https://images.pexels.com/photos/21854540/pexels-photo-21854540.jpeg",
  ],
  "building-structural": [
    // Ordinary 1930s semi-detached houses, Manchester, England.
    "https://images.pexels.com/photos/19601695/pexels-photo-19601695.jpeg",
    "https://images.pexels.com/photos/4692281/pexels-photo-4692281.jpeg",
    "https://images.pexels.com/photos/19688828/pexels-photo-19688828.jpeg",
    // New-build red-brick housing development, Farnham, England.
    "https://images.pexels.com/photos/14078227/pexels-photo-14078227.jpeg",
  ],
  "kitchens-bathrooms": [
    "https://images.pexels.com/photos/15861553/pexels-photo-15861553.jpeg",
    "https://images.pexels.com/photos/7031617/pexels-photo-7031617.jpeg",
    // Modern fitted kitchen, London.
    "https://images.pexels.com/photos/19673895/pexels-photo-19673895.jpeg",
  ],
  "interior-finishing": [
    "https://images.pexels.com/photos/6474133/pexels-photo-6474133.jpeg",
    "https://images.pexels.com/photos/4263067/pexels-photo-4263067.jpeg",
    "https://images.pexels.com/photos/13657362/pexels-photo-13657362.jpeg",
    "https://images.pexels.com/photos/38561968/pexels-photo-38561968.jpeg",
  ],
  "plumbing-electrical-heating": [
    "https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg",
    "https://images.pexels.com/photos/35290675/pexels-photo-35290675.jpeg",
    "https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg",
  ],
  "property-maintenance": [
    "https://images.pexels.com/photos/5768284/pexels-photo-5768284.jpeg",
    "https://images.pexels.com/photos/5767799/pexels-photo-5767799.jpeg",
    // Painting a pub exterior in Marlborough, England.
    "https://images.pexels.com/photos/37796934/pexels-photo-37796934.jpeg",
  ],
  // Kept for the homepage hero/team/progress slots, which aren't tied to a division.
  team: [
    // Construction workers gathered on a London street.
    "https://images.pexels.com/photos/35253961/pexels-photo-35253961.jpeg",
    "https://images.pexels.com/photos/18111292/pexels-photo-18111292.jpeg",
  ],
  // Confirmed UK house/street exteriors for the /areas/[slug] town pages —
  // varied per town (see resolvePhotos.ts) so nearby town pages don't all
  // show the same single image.
  areas: [
    // Victorian terraced houses, Oxford.
    "https://images.pexels.com/photos/35402056/pexels-photo-35402056.jpeg",
    // Loft/dormer extension at dusk, London.
    "https://images.pexels.com/photos/13491115/pexels-photo-13491115.jpeg",
    // Red brick terrace, England.
    "https://images.pexels.com/photos/27094334/pexels-photo-27094334.jpeg",
    // Ordinary new-build suburban street, Farnham, England.
    "https://images.pexels.com/photos/14078215/pexels-photo-14078215.jpeg",
    // Ordinary 1930s semi-detached houses, Canterbury, England.
    "https://images.pexels.com/photos/36270789/pexels-photo-36270789.jpeg",
    // Victorian terrace by a park, Bristol, England.
    "https://images.pexels.com/photos/11935240/pexels-photo-11935240.jpeg",
    // Ordinary 1930s semi-detached houses, Manchester, England.
    "https://images.pexels.com/photos/19601695/pexels-photo-19601695.jpeg",
  ],
  // Service-specific pools: checked before the division-wide pool above,
  // for services whose topic (e.g. fencing) wouldn't otherwise be
  // represented by their division's general exterior/roofing photos.
  fencing: [
    // Weathered garden fence close-up, Greystoke, England.
    "https://images.pexels.com/photos/17401394/pexels-photo-17401394.jpeg",
    // Timber garden fence panel.
    "https://images.pexels.com/photos/9581510/pexels-photo-9581510.jpeg",
  ],
  "windows-doors": [
    // Fitting a window frame indoors.
    "https://images.pexels.com/photos/5691531/pexels-photo-5691531.jpeg",
  ],
  conservatories: [
    // Domestic glass conservatory interior, England.
    "https://images.pexels.com/photos/31147900/pexels-photo-31147900.jpeg",
  ],
  "bathroom-fitting": [
    // Fitted bathroom with bath and shower, Colchester, UK.
    "https://images.pexels.com/photos/16849889/pexels-photo-16849889.jpeg",
  ],
  "carpentry-joinery": [
    // Hand plane shaping a timber frame.
    "https://images.pexels.com/photos/5691541/pexels-photo-5691541.jpeg",
  ],
  tiling: [
    // Wall tiling in progress.
    "https://images.pexels.com/photos/29181495/pexels-photo-29181495.jpeg",
  ],
  insulation: [
    // Fitting loft/wall insulation batts between studs.
    "https://images.pexels.com/photos/6124239/pexels-photo-6124239.jpeg",
  ],
  "architectural-services": [
    // Architectural drawings/blueprints close-up.
    "https://images.pexels.com/photos/4458200/pexels-photo-4458200.jpeg",
  ],
  "demolition-clearance": [
    // Interior strip-out, stripped-back room.
    "https://images.pexels.com/photos/804394/pexels-photo-804394.jpeg",
  ],
  conversions: [
    // Room mid-renovation with bifold doors, could be a garage/basement conversion.
    "https://images.pexels.com/photos/28184693/pexels-photo-28184693.jpeg",
  ],
  "loft-conversion": [
    // Loft/dormer extension at dusk, London.
    "https://images.pexels.com/photos/13491115/pexels-photo-13491115.jpeg",
  ],
  "painting-decorating": [
    // Painting a wall with a roller.
    "https://images.pexels.com/photos/7218579/pexels-photo-7218579.jpeg",
  ],
  plumbing: [
    // Installing/fitting steel pipework.
    "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg",
  ],
  "fascias-soffits-guttering": [
    // Close-up of a house gutter.
    "https://images.pexels.com/photos/20113440/pexels-photo-20113440.jpeg",
  ],
};

export function curatedPhotosFor(topic: string): string[] {
  return curatedPhotos[topic] ?? [];
}
