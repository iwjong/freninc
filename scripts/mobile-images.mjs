import { mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

// GitHub Pages serves static files. Keep the originals for desktop and social cards.
export async function buildMobileImages() {
  const recipeTime = statSync(new URL(import.meta.url)).mtimeMs;
  for (const folder of ["assets/projects", "assets/home"]) {
    const files = readdirSync(path.join("public", folder), { recursive: true });
    for (const file of files) {
      if (!/\.(jpg|webp)$/i.test(file) || file.endsWith("hero-desktop.jpg")) continue;
      const source = path.join("public", folder, file);
      const output = path.join("public/mobile", folder, file + ".webp");
      const cached = statSync(output, { throwIfNoEntry: false });
      if (cached && cached.mtimeMs >= Math.max(recipeTime, statSync(source).mtimeMs)) continue;

      mkdirSync(path.dirname(output), { recursive: true });
      const hero = file.endsWith("hero-mobile.jpg");
      const gallery = path.basename(file).startsWith("gallery-");
      await sharp(source)
        .autoOrient()
        .resize({ height: hero ? 1080 : gallery ? 540 : 720, withoutEnlargement: true })
        .webp({ quality: hero ? 82 : 80 })
        .toFile(output);
    }
  }
}
