import { galleries, type ProjectMedia } from "./project-galleries";

export type Project = {
  id: string;
  title: string;
  searchTitle: string;
  theme?: string;
  summary: string;
  description: string;
  client?: string;
  illustration?: string;
  service: string;
  year?: string;
  note?: string;
  media: ProjectMedia[];
  inquiryTopic?: string;
};

export const projects: Project[] = [
  {
    id: "telfair-childrens-art-museum",
    searchTitle: "Maritime at Telfair Children’s Art Museum",
    description: "Step inside William O. Golding’s drawings at Telfair Children’s Art Museum, from a ship’s cabin to a map of his voyages and a sea of projected fish.",
    title: "Maritime",
    theme: "The voyages of William O. Golding",
    summary: "Children explore William O. Golding's maritime drawings at Telfair Children's Art Museum. We designed a welcome mural, voyage map and projected seascape, with submarine-inspired interiors for their journey.",
    client: "Telfair Museums",
    service: "Environmental graphics, digital media, interactive exhibits",
    year: "2025",
    media: galleries["telfair-childrens-art-museum"],
  },
  {
    id: "telfair-impressionism",
    searchTitle: "Impressionism at Telfair Children’s Art Museum",
    description: "Explore FREN’s visual identity concept for Telfair Children’s Art Museum, with garden projections and a lily pond children can step into.",
    title: "Impressionism",
    theme: "Art through play",
    summary: "A visual identity concept for Telfair Children's Art Museum that introduces Impressionism through color and shape. We used geometric forms and layered compositions across physical and digital experiences for children and families.",
    client: "Telfair Museums",
    service: "Visual identity, storytelling, digital experiences",
    year: "2022 - 2023",
    media: galleries["telfair-impressionism"],
  },
  {
    id: "uva-experience-design",
    searchTitle: "Quiet Wonder at UVA Health Children’s",
    description: "Meet the woodland characters FREN created for UVA Health Children’s across patient rooms, a waiting room mural, a picture book and an AR app.",
    title: "Quiet Wonder",
    theme: "Nature stories for children",
    summary: "We created nature stories and original characters for UVA Health Children's to bring some calm to a hospital stay. The artwork connects patient rooms, an Emergency Department mural, a picture book and an augmented reality app.",
    client: "UVA Children's",
    service: "Experience design, storytelling, environmental graphics",
    year: "2022 - 2024",
    media: galleries["uva-experience-design"],
  },
  {
    id: "ash-observation-unit",
    searchTitle: "Above the Bay, Pensacola hospital murals",
    description: "See how FREN used Pensacola landmarks, animated aircraft and lighting to help older patients find their way at Ascension Sacred Heart.",
    title: "Above the Bay",
    theme: "Familiar places in senior care",
    summary: "Pensacola landmarks give each zone of this senior observation unit a familiar reference. Murals, animated aircraft and daylight-inspired lighting help older patients find their way at Ascension Sacred Heart Pensacola.",
    client: "Ascension Sacred Heart Pensacola",
    service: "Experience design, murals, lighting",
    year: "2022",
    media: galleries["ash-observation-unit"],
  },
  {
    id: "uva-wayfinding",
    searchTitle: "Pediatric wayfinding at UVA Health Children’s",
    description: "Follow a fox through a blue forest and a bear to intensive care in FREN’s landscape wayfinding system for UVA Health Children’s.",
    title: "Pediatric wayfinding",
    theme: "River, plains, forest and mountain",
    summary: "At UVA Health Children's, four landscapes from the Lewis and Clark expedition mark the floors of the Battle Building and the entrances to inpatient units on the main hospital's seventh floor. A fox in a blue forest points the way to 7 North. A bear with a butterfly on its nose welcomes families to pediatric intensive care.",
    client: "UVA Health Children's",
    service: "Experience design, storytelling, environmental graphics",
    year: "2021 - 2023",
    media: galleries["uva-wayfinding"],
  },
  {
    id: "sfch-oncology",
    searchTitle: "Shore to Twilight, pediatric oncology murals",
    description: "Follow a submarine from shore to deep water through murals and augmented reality in pediatric oncology at Studer Family Children’s Hospital.",
    title: "Shore to Twilight",
    theme: "An ocean inside the hospital",
    summary: "An underwater story connects the playroom, patient rooms and movie room in pediatric hematology and oncology. Children follow a small submarine from shore to deep water, using a phone or tablet to bring sea creatures to life. New content gives them something to discover each day.",
    client: "Studer Family Children's Hospital",
    service: "Experience design, storytelling, interactive media, environmental graphics, AR",
    year: "2021",
    media: galleries["sfch-oncology"],
  },
  {
    id: "hca-healing-garden",
    searchTitle: "A healing garden for children in Savannah",
    description: "Visit a hospital garden in Savannah where children can steer a boat outdoors or change the flow of a digital fountain as they walk down a corridor.",
    title: "Healing garden",
    theme: "Nature, indoors and out",
    summary: "Inspired by Savannah's landscape, this garden gives children, families and staff a place to rest or play. Indoors, an interactive fountain on a corridor screen changes its water patterns as people walk past.",
    client: "Memorial Health Dwaine & Cynthia Willett Children's Hospital of Savannah, HCA Healthcare",
    service: "Experience design, outdoor play space, interactive media",
    year: "2021",
    media: galleries["hca-healing-garden"],
  },
  {
    id: "sfch-picu-pacu-family",
    searchTitle: "Through the Glass, interactive aquarium murals",
    description: "Explore aquarium murals and augmented reality activities for children in intensive care and recovery at Studer Family Children’s Hospital.",
    title: "Through the Glass",
    theme: "Gentle play during recovery",
    summary: "Aquarium scenes connect pediatric intensive care, post-surgical recovery and family areas. Each space has its own artwork, with augmented reality murals and learning activities that offer children gentle ways to play during a hospital stay.",
    client: "Studer Family Children's Hospital, Ascension Sacred Heart",
    service: "Experience design, storytelling, environmental graphics, AR",
    year: "2020",
    media: galleries["sfch-picu-pacu-family"],
  },
  {
    id: "uva-therapeutic-playroom",
    searchTitle: "Play as Care, a therapeutic playroom at UVA",
    description: "See how children use movement to play across four changing seasons in a sensor-controlled playroom at UVA Health Children’s.",
    title: "Play as Care",
    theme: "Four seasons of play",
    summary: "An interactive playroom at UVA Health Children's makes movement part of play during recovery. The room cycles through four seasons, while three sensors respond to children's movements with changing images and sound.",
    client: "UVA Health Children's",
    service: "Experience design, interactive media, sensor-based play, rehabilitation integration",
    year: "2019-2020",
    media: galleries["uva-therapeutic-playroom"],
  },
  {
    id: "quiet-grove",
    searchTitle: "Quiet Grove, an illustrated museum concept",
    description: "Walk through a misty grove and past a lily pond in FREN’s digital museum concept, from the first landscape illustrations to the projection plans.",
    title: "Quiet Grove",
    theme: "An illustrated museum concept",
    summary: "Our in-house illustrator imagined a digital museum as a walk through a misty grove, past a lily pond and into a flowering garden. Soft colors give it a quiet atmosphere. Separate image layers let the trees, water and mountains move independently in projection.",
    illustration: "FREN Inc.",
    service: "Concept art, environment design and digital illustration",
    year: "2019",
    media: galleries["quiet-grove"],
  },
];

export const inProgress: Project[] = [
  {
    id: "fren-park",
    searchTitle: "FREN Park, a community park concept",
    description: "Explore FREN’s plans for a community park where families can gather for a meal and children can follow winding paths through nature.",
    title: "FREN Park",
    theme: "A community park for families",
    summary: "Our vision for a community park where families spend time together and children explore nature through play.",
    service: "Concept development, experience design, master planning, interactive environments",
    media: galleries["fren-park"],
  },
  {
    id: "world-outreach-church",
    searchTitle: "World Outreach Church exhibits and wayfinding",
    description: "See FREN’s plans for interactive exhibits about Jesus and the history of the English Bible, along with wayfinding for World Outreach Church.",
    title: "Campus exhibits and wayfinding",
    theme: "Jesus and the English Bible",
    summary: "We are developing large-scale interactive exhibits and campus wayfinding for World Outreach Church. The exhibits explore the person of Jesus and the history of the English Bible. Signs help visitors find their way across the campus.",
    client: "World Outreach Church",
    service: "Experience design, large-scale interactive installations, exhibition design, campus wayfinding",
    inquiryTopic: "world-outreach-church",
    media: galleries["world-outreach-church"],
  },
];

export const allProjects = [...projects, ...inProgress];
