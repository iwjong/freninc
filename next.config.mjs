import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { buildMobileImages } from "./scripts/mobile-images.mjs";

export default async function config(phase) {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    await buildMobileImages();
  }
  return { devIndicators: false, output: "export" };
}
