export type Project = {
  slug: string;
  title: string;
  location: string;
  serviceSlug: string;
  summary: string;
  imagePrompt: string;
};

export const projects: Project[] = [
  {
    slug: "ashford-patio-paving",
    title: "Garden Patio Replacement",
    location: "Ashford, Kent",
    serviceSlug: "driveways-paving",
    summary:
      "Clearance of old cracked paving slabs and a full patio rebuild with large-format porcelain slabs, including new steps built into the garden's retaining wall and a gravel border finish.",
    imagePrompt:
      "Real project photos supplied by the business — see public/images/projects/ashford-patio-paving*.jpg",
  },
  {
    slug: "ashford-block-paving",
    title: "Block Paving Driveway",
    location: "Ashford, Kent",
    serviceSlug: "driveways-paving",
    summary:
      "A full block paving driveway replacement, laid in a mixed charcoal and red brindle pattern with a new sand-jointed finish.",
    imagePrompt:
      "Real project photos supplied by the business — see public/images/projects/ashford-block-paving*.jpg",
  },
  {
    slug: "dover-slate-roofing",
    title: "Slate Re-Roof with Dormer",
    location: "Dover, Kent",
    serviceSlug: "roofing",
    summary:
      "A full slate re-roof including new roof windows and a dormer, finished with lead flashing detail and a breather membrane underlay throughout.",
    imagePrompt:
      "Real project photos supplied by the business — see public/images/projects/dover-slate-roofing*.jpg",
  },
  {
    slug: "dover-listed-building-groundworks",
    title: "Listed Building Groundworks & Underpinning",
    location: "Dover, Kent",
    serviceSlug: "groundwork-foundations",
    summary:
      "Major groundworks within the shell of a Grade II listed building, including excavation, reinforced concrete oversite slab and raker shoring to safely support the retained heritage walls during the works.",
    imagePrompt:
      "Real project photos supplied by the business — see public/images/projects/dover-listed-building-groundworks*.jpg",
  },
];
