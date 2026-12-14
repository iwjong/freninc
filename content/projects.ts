export type ProjectMedia = string | { src: string; width: number; height: number; alt?: string; caption?: string };

export type Project = {
  id: string;
  title: string;
  theme?: string;
  summary: string;
  client?: string;
  illustration?: string;
  service: string;
  year?: string;
  note?: string;
  media: ProjectMedia[];
  inquiryTopic?: string;
};

function numbered(folder: string, count: number, pad = 0, extension = "jpg") {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(pad, "0");
    return `/assets/projects/${folder}/gallery-${number}.${extension}`;
  });
}

export const projects: Project[] = [
  {
    id: "telfair-childrens-art-museum",
    title: "Maritime",
    theme: "The voyages of William O. Golding",
    summary: "Children explore William O. Golding's maritime drawings at Telfair Children's Art Museum. We designed a welcome mural, voyage map and projected seascape, with submarine-inspired interiors for their journey.",
    client: "Telfair Museums",
    service: "Environmental graphics, digital media, interactive exhibits",
    year: "2025",
    media: numbered("tcam-maritime", 25),
  },
  {
    id: "telfair-impressionism",
    title: "Impressionism",
    theme: "Art through play",
    summary: "A visual identity concept for Telfair Children's Art Museum that introduces Impressionism through color and shape. We used geometric forms and layered compositions across physical and digital experiences for children and families.",
    client: "Telfair Museums",
    service: "Visual identity, storytelling, digital experiences",
    year: "2022 - 2023",
    media: numbered("tcam-impressionism", 31),
  },
  {
    id: "uva-experience-design",
    title: "Quiet Wonder",
    theme: "Nature stories for children",
    summary: "We created nature stories and original characters for UVA Health Children's to bring some calm to a hospital stay. The artwork connects patient rooms, an Emergency Department mural, a picture book and an augmented reality app.",
    client: "UVA Children's",
    service: "Experience design, storytelling, environmental graphics",
    year: "2022 - 2024",
    media: numbered("uva-bmt-er", 13),
  },
  {
    id: "ash-observation-unit",
    title: "Above the Bay",
    theme: "Familiar places in senior care",
    summary: "Pensacola landmarks give each zone of this senior observation unit a familiar reference. Murals, animated aircraft and daylight-inspired lighting help older patients find their way at Ascension Sacred Heart Pensacola.",
    client: "Ascension Sacred Heart Pensacola",
    service: "Experience design, murals, lighting",
    year: "2022",
    media: numbered("ash-observation-unit", 8),
  },
  {
    id: "uva-wayfinding",
    title: "Pediatric wayfinding",
    theme: "River, plains, forest and mountain",
    summary: "At UVA Health Children's, river, plains, forest and mountain zones help families navigate the Battle Building's seventh floor. We connected signs, graphics and interactive media through these landscapes, with room to extend the system as the hospital grows.",
    client: "UVA Health Children's",
    service: "Experience design, storytelling, environmental graphics",
    year: "2021 - 2023",
    media: numbered("uva-wayfinding", 13),
  },
  {
    id: "sfch-oncology",
    title: "Shore to Twilight",
    theme: "An ocean inside the hospital",
    summary: "An underwater story connects the playroom, patient rooms and movie room in pediatric hematology and oncology. Children follow a small submarine from shore to deep water, using a phone or tablet to bring sea creatures to life. New content gives them something to discover each day.",
    client: "Studer Family Children's Hospital",
    service: "Experience design, storytelling, interactive media, environmental graphics, AR",
    year: "2021",
    media: numbered("sfch-oncology", 12),
  },
  {
    id: "hca-healing-garden",
    title: "Healing garden",
    theme: "Nature, indoors and out",
    summary: "Inspired by Savannah's landscape, this garden gives children, families and staff a place to rest or play. Indoors, an interactive fountain on a corridor screen changes its water patterns as people walk past.",
    client: "Memorial Health Dwaine & Cynthia Willett Children's Hospital of Savannah, HCA Healthcare",
    service: "Experience design, outdoor play space, interactive media",
    year: "2021",
    media: numbered("hca-healing-garden", 14),
  },
  {
    id: "sfch-picu-pacu-family",
    title: "Through the Glass",
    theme: "Gentle play during recovery",
    summary: "Aquarium scenes connect pediatric intensive care, post-surgical recovery and family areas. Each space has its own artwork, with augmented reality murals and learning activities that offer children gentle ways to play during a hospital stay.",
    client: "Studer Family Children's Hospital, Ascension Sacred Heart",
    service: "Experience design, storytelling, environmental graphics, AR",
    year: "2020",
    media: [
      ...numbered("sfch-picu-pacu-family", 11),
      "/assets/projects/sfch-picu-pacu-family/thumbnail.jpg",
      ...Array.from({ length: 10 }, (_, index) => `/assets/projects/sfch-picu-pacu-family/gallery-${index + 12}.jpg`),
    ],
  },
  {
    id: "uva-therapeutic-playroom",
    title: "Play as Care",
    theme: "Four seasons of play",
    summary: "An interactive playroom at UVA Health Children's makes movement part of play during recovery. The room cycles through four seasons, while three sensors respond to children's movements with changing images and sound.",
    client: "UVA Health Children's",
    service: "Experience design, interactive media, sensor-based play, rehabilitation integration",
    year: "2019-2020",
    media: numbered("uva-therapeutic-playroom", 16),
  },
  {
    id: "quiet-grove",
    title: "Quiet Grove",
    theme: "An illustrated museum concept",
    summary: "Our in-house illustrator imagined a digital museum as a walk through a misty grove, past a lily pond and into a flowering garden. Soft colors give it a quiet atmosphere. Separate image layers let the trees, water and mountains move independently in projection.",
    illustration: "FREN Inc.",
    service: "Concept art, environment design and digital illustration",
    year: "2019",
    media: [
      { src: "/assets/projects/quiet-grove/gallery-01.jpg", width: 1672, height: 941, alt: "Museum concept rendering with the illustrated pond on a curved screen and the grove projected behind it." },
      { src: "/assets/projects/quiet-grove/gallery-02.jpg", width: 1876, height: 838, alt: "Seating facing a panoramic projection of pale trees and sculpted hedges in a dark gallery." },
      { src: "/assets/projects/quiet-grove/gallery-03.jpg", width: 1642, height: 958, alt: "Architectural section showing the pond illustration on the lower screen and the grove above it." },
      { src: "/assets/projects/quiet-grove/gallery-04.jpg", width: 1642, height: 958, alt: "Gallery elevation showing the illustrated landscape across the length of the projection wall." },
      { src: "/assets/projects/quiet-grove/gallery-05.jpg", width: 1920, height: 1080, alt: "Yellow and blue flowers on two spiral topiary hedges." },
      { src: "/assets/projects/quiet-grove/gallery-06.jpg", width: 1920, height: 1080, alt: "A stone arch bridge crosses a narrow stream between cream-colored trees." },
      { src: "/assets/projects/quiet-grove/gallery-07.jpg", width: 1920, height: 1080, alt: "A sandy path winds through pale forked trunks beneath geometric teal canopies." },
      { src: "/assets/projects/quiet-grove/gallery-08.jpg", width: 1920, height: 1080, alt: "Ochre sculptural trees and clusters of rounded shrubs along a grove path." },
      { src: "/assets/projects/quiet-grove/gallery-09.jpg", width: 1920, height: 1080, alt: "A yellow duck among tall reeds in the illustrated pond." },
      { src: "/assets/projects/quiet-grove/gallery-10.jpg", width: 1920, height: 1080, alt: "A wooden pier extends from the sandy grove into pale aqua water." },
    ],
  },
];

export const inProgress: Project[] = [
  {
    id: "fren-park",
    title: "FREN Park",
    theme: "A community park for families",
    summary: "Our vision for a community park where families spend time together and children explore nature through play.",
    service: "Concept development, experience design, master planning, interactive environments",
    media: numbered("fren-park", 6),
  },
  {
    id: "world-outreach-church",
    title: "Campus exhibits and wayfinding",
    theme: "Jesus and the English Bible",
    summary: "We are developing large-scale interactive exhibits and campus wayfinding for World Outreach Church. The exhibits explore the person of Jesus and the history of the English Bible. Signs help visitors find their way across the campus.",
    client: "World Outreach Church",
    service: "Experience design, large-scale interactive installations, exhibition design, campus wayfinding",
    inquiryTopic: "world-outreach-church",
    media: numbered("world-outreach-church", 7),
  },
];
