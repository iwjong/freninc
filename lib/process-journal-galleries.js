// Every gallery of the process journal, by key. Each image is used once across all of them.
import { hospitals } from "./process-journal-galleries-hospitals";
import { museums } from "./process-journal-galleries-museums";
import { overview } from "./process-journal-galleries-overview";

export const galleries = { ...overview, ...hospitals, ...museums };
