// Prépare la photo pro : fond flouté (la bannière derrière devient illisible), recadrage 4:5, export 1000 px.
// Usage : npm run photo -- "photo.jpg" "photo-detouree.png"
// Le second fichier est la même photo détourée (fond transparent), produite par un outil de détourage
// (remove.bg, Canva, ou @imgly/background-removal-node en local). Sa transparence sert de masque :
// la personne reste nette, tout le reste est flouté.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const [src, cutout] = process.argv.slice(2);
if (!src || !cutout) { console.error("Indiquez la photo et sa version détourée (PNG)."); process.exit(1); }
mkdirSync("public/images", { recursive: true });

const { width: W, height: H } = await sharp(src).metadata();
const sx = W / 1170, sy = H / 1946; // repères du recadrage, calés sur la photo d'origine (1170 × 1946 px)

// La transparence du détourage découpe la personne dans la photo d'origine (pleine qualité).
const alpha = await sharp(cutout).resize(W, H).png().toBuffer();
const person = await sharp(src).ensureAlpha().composite([{ input: alpha, blend: "dest-in" }]).png().toBuffer();
const background = await sharp(src).blur(22).modulate({ brightness: 0.92, saturation: 0.8 }).toBuffer();const merged = await sharp(background).composite([{ input: person }]).jpeg({ quality: 95 }).toBuffer();

// Recadrage 4:5, assez large pour sortir en 1000 px sans agrandissement
const cw = Math.min(W, Math.round(1053 * sx));
const ch = Math.min(H - Math.round(150 * sy), Math.round(cw * 1.25));
const crop = sharp(merged).extract({ left: Math.round((W - cw) / 2), top: Math.round(150 * sy), width: cw, height: ch });

await crop.clone().resize(1000, 1250, { fit: "cover", position: "top" }).webp({ quality: 82 }).toFile("public/images/constant-foksouna.webp");
await crop.clone().resize(240, 300, { fit: "cover", position: "top" }).jpeg({ quality: 85 }).toFile("public/images/constant-foksouna-cv.jpg");
console.log(`OK : ${W}x${H} -> recadrage ${cw}x${ch} -> 1000x1250`);
