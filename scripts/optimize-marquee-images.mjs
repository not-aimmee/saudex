import { copyFile, mkdir, readdir, stat, unlink } from "node:fs/promises";
import { extname, join } from "node:path";
import sharp from "sharp";

const images = ["in32", "horeca", "s33", "i1", "retail", "i37"];
const sourceDirectory = join(process.cwd(), "public", "images");
const outputDirectory = join(sourceDirectory, "marquee");


await mkdir(outputDirectory, { recursive: true });

await Promise.all(
  images.map(async (name) => {
    const source = join(sourceDirectory, `${name}.webp`);
    const output = join(outputDirectory, `${name}-marquee.webp`);

    await sharp(source)
      .resize(400, 180, { fit: "cover", position: "attention" })
      .webp({ quality: 72, effort: 5 })
      .toFile(output);

    console.log(`Optimized ${name}.webp for marquee use.`);
  }),
);

await sharp(join(sourceDirectory, "indus.webp"))
  .resize({ width: 1400, withoutEnlargement: true })
  .webp({ quality: 64, effort: 6 })
  .toFile(join(sourceDirectory, "indus-hero.webp"));

console.log("Optimized indus.webp for the homepage video poster.");

async function optimizeLargeImages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await optimizeLargeImages(path);
      continue;
    }
    if (extname(entry.name).toLowerCase() !== ".webp") continue;

    const file = await stat(path);
    if (file.size < 300 * 1024) continue;

    const temporary = `${path}.optimized.webp`;
    try {
      await sharp(path)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 76, effort: 6 })
        .toFile(temporary);
      await copyFile(temporary, path);
      await unlink(temporary);
      console.log(`Optimized large image ${path.replace(process.cwd(), "")}.`);
    } catch (error) {
      await unlink(temporary).catch(() => undefined);
      console.warn(`Skipped locked image ${path.replace(process.cwd(), "")}.`);
    }
  }
}

await optimizeLargeImages(sourceDirectory);
