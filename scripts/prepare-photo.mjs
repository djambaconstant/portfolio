// Prépare la photo pro : fond flouté (la bannière derrière devient illisible), recadrage 4:5, export 1000 px.
// Usage : npm run photo -- "chemin/vers/photo.jpg"
// La silhouette est tracée pour la photo d'origine (1170 × 1946 px) : à ajuster si la photo change.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const src = process.argv[2];
if (!src) { console.error("Indiquez le chemin de la photo."); process.exit(1); }
mkdirSync("public/images", { recursive: true });

const { width: W, height: H } = await sharp(src).metadata();
const sx = W / 1170, sy = H / 1946; // mise à l'échelle des repères

// Silhouette approximative (tête, cou, buste) en coordonnées de la photo d'origine.
const pt = (x, y) => `${Math.round(x * sx)},${Math.round(y * sy)}`;
const body = [
  [436, 592], [636, 592], [702, 632], [955, 700], [1048, 768], [1088, 900], [1100, 1946],
  [70, 1946], [82, 900], [118, 764], [220, 696], [372, 632],
].map(([x, y]) => pt(x, y)).join(" ");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <ellipse cx="${535 * sx}" cy="${368 * sy}" rx="${160 * sx}" ry="${218 * sy}" fill="#fff"/>
  <rect x="${452 * sx}" y="${500 * sy}" width="${176 * sx}" height="${120 * sy}" fill="#fff"/>
  <polygon points="${body}" fill="#fff"/>
</svg>`;

// Masque adouci (transition progressive entre net et flou)
const mask = await sharp(Buffer.from(svg)).blur(7).png().toBuffer();
const person = await sharp(src).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
const background = await sharp(src).blur(22).modulate({ brightness: 0.92, saturation: 0.8 }).toBuffer();
const merged = await sharp(background).composite([{ input: person }]).jpeg({ quality: 95 }).toBuffer();

// Recadrage 4:5, assez large pour sortir en 1000 px sans agrandissement
const cw = Math.min(W, Math.round(1053 * sx));
const ch = Math.min(H - Math.round(150 * sy), Math.round(cw * 1.25));
const crop = sharp(merged).extract({ left: Math.round((W - cw) / 2), top: Math.round(150 * sy), width: cw, height: ch });

await crop.clone().resize(1000, 1250, { fit: "cover", position: "top" }).webp({ quality: 82 }).toFile("public/images/constant-foksouna.webp");
await crop.clone().resize(240, 300, { fit: "cover", position: "top" }).jpeg({ quality: 85 }).toFile("public/images/constant-foksouna-cv.jpg");
console.log(`OK : ${W}x${H} -> recadrage ${cw}x${ch} -> 1000x1250`);
