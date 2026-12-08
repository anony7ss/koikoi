// Compõe a "Barca Koi Koi" a partir dos recortes gerados + barco de madeira em SVG.
import sharp from "sharp";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const s = (n) => path.join(root, "public/images/sushi", `${n}.webp`);
const W = 1400, H = 900;

const boat = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
 <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#d9a066"/><stop offset=".55" stop-color="#b9783f"/><stop offset="1" stop-color="#7a4520"/>
 </linearGradient>
 <linearGradient id="deck" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#e8bd86"/><stop offset="1" stop-color="#c98f55"/>
 </linearGradient>
 <pattern id="grain" width="140" height="14" patternUnits="userSpaceOnUse">
  <path d="M0 7 Q35 2 70 7 T140 7" fill="none" stroke="#8a5428" stroke-opacity=".28" stroke-width="2"/>
 </pattern>
</defs>
<path d="M60 430 Q120 420 1190 430 L1350 330 Q1360 470 1240 610 Q1180 690 1040 700 L330 700 Q180 690 110 590 Q70 520 60 430 Z" fill="url(#wood)"/>
<path d="M60 430 Q120 420 1190 430 L1350 330 Q1360 470 1240 610 Q1180 690 1040 700 L330 700 Q180 690 110 590 Q70 520 60 430 Z" fill="url(#grain)"/>
<path d="M100 440 Q600 400 1200 440 L1300 380 Q1250 500 1180 520 L190 520 Q120 500 100 440 Z" fill="url(#deck)"/>
<path d="M100 440 Q600 400 1200 440 L1300 380 Q1250 500 1180 520 L190 520 Q120 500 100 440 Z" fill="url(#grain)"/>
<path d="M120 600 Q650 640 1230 590" fill="none" stroke="#5a3215" stroke-width="5" stroke-opacity=".5"/>
<rect x="1300" y="250" width="22" height="120" rx="6" fill="#7a4520" transform="rotate(18 1311 310)"/>
<circle cx="160" cy="470" r="38" fill="#9fc46b"/><circle cx="148" cy="460" r="14" fill="#c2df8e"/>
<path d="M210 470 q30 -40 70 -10 q-20 30 -70 10z" fill="#f4b4a6"/><path d="M225 488 q30 -40 70 -10 q-20 30 -70 10z" fill="#f7c4b8"/>
</svg>`;

const place = async (name, size, left, top, rot = 0) => ({
  input: await sharp(s(name)).resize({ width: size, height: size, fit: "inside" }).rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(),
  left, top,
});

const layers = [
  await place("temaki-salmao", 360, 960, 120, 18),
  await place("sashimi-trio", 330, 300, 230),
  await place("gunkan-ikura", 230, 820, 260),
  await place("uramaki-philadelphia", 230, 590, 300),
  await place("hot-roll", 220, 400, 360),
  await place("nigiri-atum", 260, 640, 410),
  await place("nigiri-salmao", 280, 850, 420),
  await place("nigiri-ebi", 240, 300, 430, -6),
];

await sharp(Buffer.from(boat))
  .composite(layers)
  .png()
  .toBuffer()
  .then((buf) => sharp(buf).trim({ threshold: 1 }).resize({ width: 1100 }).webp({ quality: 86 }).toFile(s("barca-combinado")));
console.log("barca ok");
