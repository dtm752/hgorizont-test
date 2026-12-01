import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputDir = path.resolve(__dirname, "..", "public/assets/img");
const outputDir = path.resolve(__dirname, "..", "public/assets/img/webp");

// Sizes for responsive images: width in pixels
const sizes = [400, 800, 1200];

fs.mkdirSync(outputDir, { recursive: true });

const files = fs
  .readdirSync(inputDir)
  .filter((f) => f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".jpeg"));

(async () => {
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const baseName = path.parse(file).name;

    console.log(`Converting: ${file}`);

    // Original quality WebP (for hero / large images)
    await sharp(inputPath)
      .webp({ quality: 82, effort: 4 })
      .toFile(path.join(outputDir, `${baseName}.webp`));

    // Responsive sizes
    for (const w of sizes) {
      await sharp(inputPath)
        .resize(w, null, { withoutEnlargement: true })
        .webp({ quality: 80, effort: 4 })
        .toFile(path.join(outputDir, `${baseName}-${w}w.webp`));
    }
  }

  console.log("\nDone. WebP files created in:", outputDir);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
