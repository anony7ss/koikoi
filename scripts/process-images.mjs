// Converte as imagens geradas (fundo magenta) em recortes WebP transparentes
// e otimiza as fotos editoriais. Uso: npm run images
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const raw = path.join(root, "public/images/raw");
const outSushi = path.join(root, "public/images/sushi");
const outEd = path.join(root, "public/images/editorial");
await mkdir(outSushi, { recursive: true });
await mkdir(outEd, { recursive: true });

const editorial = new Set(["chef-faca", "balcao-noite", "arroz-macro", "salmao-textura", "mesa-rodada"]);

async function keyOut(file, name) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const lo = 38, hi = 120;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const m = Math.min(r, b) - g; // "magentice"
    let a = 1 - (m - lo) / (hi - lo);
    a = Math.max(0, Math.min(1, a));
    if (m > 10) {
      // remove o vazamento de magenta nas bordas
      const spill = (m - 10) * 0.9;
      data[i] = Math.max(0, r - spill);
      data[i + 2] = Math.max(0, b - spill);
    }
    data[i + 3] = Math.round(a * 255);
  }
  // recorta para o conteúdo
  const img = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
  const trimmed = await img.png().toBuffer();
  await sharp(trimmed)
    .trim({ threshold: 1 })
    .resize({ width: 900, height: 900, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90, effort: 5 })
    .toFile(path.join(outSushi, `${name}.webp`));
  console.log("recorte", name);
}

for (const f of await readdir(raw)) {
  const name = f.replace(/\.(png|jpe?g|webp)$/i, "");
  const file = path.join(raw, f);
  if (editorial.has(name)) {
    await sharp(file).resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(outEd, `${name}.webp`));
    console.log("editorial", name);
  } else {
    await keyOut(file, name);
  }
}
