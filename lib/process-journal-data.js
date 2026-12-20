// Data behind the figures in /about/process.
// Every value is transcribed from a FREN project document or taken from content/projects.ts.
// The source of each set is named above it; nothing here is estimated.

// Source: "Plants They Discovered" research table, UVA Health Children’s playroom design book.
// One row per plant, in the order of the table. An empty habitat list means the table left the cell blank.
export const plants = [
  ["Black Greasewood", "Shrub", ["Plain"]],
  ["Blue Flax", "Flower", ["Mountain", "Plain"]],
  ["Buffaloberry", "Shrub", ["Plain", "Mountain"]],
  ["Curly-Top Gumweed", "Flower", ["Plain", "Mountain", "River"]],
  ["Fringed Sagebrush", "Shrub", ["Mountain", "Plain"]],
  ["Tufted Evening Primrose", "Flower", ["Mountain", "Plain"]],
  ["Indian Tobacco", "Flower", []],
  ["Lanceleaf Sage", "Shrub", ["Plain"]],
  ["Scarlet Globemallow", "Flower", ["Plain"]],
  ["Shadscale", "Shrub", ["Desert", "Plain"]],
  ["Snow-on-the-Mountain", "Flower", []],
  ["White Milkwort", "Flower", ["Plain"]],
  ["Aromatic Aster", "Flower", ["Plain", "River"]],
  ["Silky Dogwood", "Shrub", ["Forest"]],
  ["Bearberry", "Shrub", ["Mountain", "Forest"]],
  ["Bur Oak", "Tree", ["Plain", "River", "Forest"]],
  ["Broom Snakeweed", "Shrub", ["Plain", "Mountain"]],
  ["Canadian Milkvetch", "Flower", ["Forest", "River", "Plain"]],
  ["Common Horsetail", "Shoot", ["Forest", "Plain", "River"]],
  ["Common Juniper", "Tree", ["Mountain", "Forest"]],
  ["Common Yellow Monkeyflower", "Flower", ["River", "Plain", "Mountain"]],
  ["Creeping Juniper", "Shrub", ["Mountain", "Forest"]],
  ["Dwarf Sagebrush", "Shrub", ["Plain", "Mountain"]],
  ["Eastern Cottonwood", "Tree", ["Forest", "River"]],
  ["False Indigo Bush", "Flower/Shrub", []],
  ["Fire-on-the-Mountain", "Flower", []],
  ["Golden Currant", "Shrub", ["Plain", "Garden"]],
  ["Mugwort or Long Leaf Wormwood", "", []],
  ["Meadow Anemone", "Flower", ["Plain", "River"]],
  ["Missouri Milkvetch", "Flower", []],
  ["Gardener’s Saltbrush", "Shrub", ["Plain"]],
  ["Needle-and-Thread Grass", "Grass", ["Plain", "Forest"]],
  ["Pasture Sage", "Shrub", ["Plain", "Mountain"]],
  ["Pin Cherry", "Tree", ["Forest"]],
  ["Ponderosa Pine", "Tree", ["Mountain", "River"]],
  ["Purple Coneflower", "Flower", ["Plain"]],
  ["Purple Prairie Clover", "Flower", ["Plain"]],
  ["Rabbitbrush", "Flower", []],
  ["Stiff Goldenrod", "Flower", ["Plain"]],
  ["Rocky Mountain Beeplant", "Flower", ["Plain", "Mountain", "Forest"]],
  ["Rough Gayfeather", "Flower", ["Plain"]],
  ["Silky Wormwood", "Herb", ["Plain", "Garden"]],
  ["Prairie Blazing Star", "Flower", ["Plain"]],
  ["Western Red Cedar", "Tree", ["Forest", "Mountain"]],
  ["Wild Four o’Clock", "Herb", ["Plain"]],
  ["Wild Rice", "Grass", ["River"]],
  ["Wild Prairie Rose", "Flower", ["Plain"]],
].map(([name, type, habitats]) => ({ name, type, habitats }));

export const habitatOrder = ["Plain", "Mountain", "Forest", "River", "Garden", "Desert"];

// Source: lighting dial, UVA Health Children’s playroom design book.
// The dial labels its fifth stop "3:00 PM" a second time; it sits between 3:00 PM and the 6:00 PM end of the dial.
export const lightingStops = [
  { label: "9:00 AM", low: 3000, high: 4000, hex: "#FF9900" },
  { label: "11:00 AM", low: 4000, high: 5500, hex: "#FFFF3D" },
  { label: "1:00 PM", low: 5500, high: 6000, hex: "#A0E1FF" },
  { label: "3:00 PM", low: 3500, high: 5000, hex: "#F9A6FF" },
  { label: "Before 6:00 PM", low: 3000, high: 4000, hex: "#9867FF", note: true },
];

// Source: sign family mock-ups and zone map, UVA Health Children’s wayfinding proposal.
// colorName is the sign color of each zone, as it appears on the mock-ups.
export const wayfindingZones = [
  { zone: "Mountains", unit: "PICU, 7 West", rooms: [7167, 7182], colorName: "orange" },
  { zone: "Plains", unit: "7 Central", rooms: [7138, 7152], colorName: "purple" },
  { zone: "Forest", unit: "7 North", rooms: [7125, 7136], colorName: "blue" },
  { zone: "River", unit: "NICU", rooms: null, colorName: "green" },
];

// Source: overview plan, Ascension Sacred Heart Pensacola observation unit.
export const observationThemes = [
  { theme: "Little Sabine Bay", rooms: 8, other: [] },
  { theme: "Pensacola Beach", rooms: 7, other: ["Nursing Station 1"] },
  { theme: "Pensacola Bay", rooms: 0, other: ["Nursing Station 1"] },
  { theme: "Naval Air Station and Museum", rooms: 0, other: ["Entrance Corridor 1"] },
  { theme: "Fort Pickens", rooms: 8, other: ["Nursing Station 2", "Entrance Corridor 2"] },
];

// Project ids from content/projects.ts, grouped by the organisation that commissioned them.
export const clientGroups = [
  { client: "UVA Health Children’s", ids: ["uva-therapeutic-playroom", "uva-wayfinding", "uva-experience-design"] },
  { client: "Ascension Sacred Heart, Pensacola", ids: ["sfch-picu-pacu-family", "sfch-oncology", "ash-observation-unit"] },
  { client: "Telfair Museums", ids: ["telfair-impressionism", "telfair-childrens-art-museum"] },
  { client: "HCA Memorial Health", ids: ["hca-healing-garden"] },
  { client: "Studio concept", ids: ["quiet-grove"] },
];

// "2022 - 2023" or "2019-2020" or "2025" -> [start, end]
export function yearRange(year) {
  const found = String(year).match(/\d{4}/g).map(Number);
  return [found[0], found[found.length - 1]];
}
