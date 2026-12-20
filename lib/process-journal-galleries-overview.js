// Opening gallery for the process journal.
// A gallery is one figure: a caption and a row of slides. A slide has an image slug, a title, alt text and a note.
// It may carry marks: [x, y, text], placed in percent of the image and listed under the note.
// Each image is used once across all galleries.

export const overview = {
  story: {
    caption: "The first clues on paper",
    slides: [
      {
        slug: "uva-playroom-explorer-map",
        title: "A map to sign",
        alt: "Illustrated Explorer Map of the playroom with five named places.",
        note: "The Explorer Map leaves a line for a name and marks five stops, including the Birdsong Reading Nook and the Wishing Tree.",
      },
      {
        slug: "uva-playroom-young-clark-character",
        title: "Drawing Young Clark",
        alt: "Three stages of the Young Clark character, from a red line sketch to a finished painting of a boy in a hat and fringed jacket.",
        note: "We kept the forest realistic and gave the guide a friendlier, cartoon face. Here he is from the first red lines to the final painting.",
      },
      {
        slug: "studer-palettes-and-mascot",
        title: "A familiar face in a diving mask",
        alt: "Color palettes for the PACU and pre-op area, the PICU family room and the PICU, set over underwater scenes, with a dog mascot in scuba gear.",
        note: "At Studer, the hospital’s own therapy dogs became the models for the divers.",
      },
      {
        slug: "studer-ocean-zones-palettes",
        title: "A color for each depth",
        alt: "Cross-section of the sea from shore to deep water, with a color palette above the entrance and playroom, the patient rooms and corridor, and the Movie Room.",
        note: "Read the drawing from left to right. The water darkens from the entrance to the Movie Room in pediatric oncology.",
      },
      {
        slug: "hca-garden-render-collage",
        title: "A riverboat in Savannah",
        alt: "Collage of four renderings of the garden: a wide view of the boat and planting, and three closer views.",
        note: "Four views of the proposed garden show where the boat sits in relation to the paths and planting.",
      },
      {
        slug: "telfair-sailor-character-sketch",
        title: "A sailor in pencil",
        alt: "Pencil sketch on toned paper of a sailor in a cap and neckerchief.",
        note: "An early sketch of the guide for Maritime at Telfair Children’s Art Museum.",
      },
    ],
  },
};
