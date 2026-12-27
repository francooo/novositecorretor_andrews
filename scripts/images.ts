// Converte as fotos da pasta "fotos" para client/public/images e registra os tamanhos.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.join(import.meta.dirname, "..");
const source = path.join(root, "fotos");
const target = path.join(root, "client/public/images");
const SIZES = [800, 1600];

const files = (await fs.readdir(source, { recursive: true })).filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file)).sort();
const manifest: Record<string, { width: number; height: number; widths: number[] }> = {};

for (const file of files) {
  const name = file.replaceAll("\\", "/").replace(/\.[^.]+$/, "");
  if (!/^[a-z0-9/_-]+$/i.test(name)) throw new Error(`Renomeie "${file}": use só letras sem acento, números e hífens.`);
  if (manifest[name]) throw new Error(`Há duas fotos com o nome "${name}".`);
  const input = path.join(source, file);
  await fs.mkdir(path.dirname(path.join(target, name)), { recursive: true });

  const { autoOrient } = await sharp(input).metadata();
  const widths = [...new Set(SIZES.map((size) => Math.min(size, autoOrient.width)))];
  for (const width of widths) await sharp(input).autoOrient().resize({ width }).webp({ quality: 78 }).toFile(path.join(target, `${name}-${width}.webp`));
  await sharp(input).autoOrient().resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80 }).toFile(path.join(target, `${name}-og.jpg`));

  const width = widths.at(-1)!;
  manifest[name] = { width, height: Math.round((autoOrient.height * width) / autoOrient.width), widths };
}

await fs.writeFile(path.join(root, "client/src/data/images.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`${files.length} fotos convertidas.`);
