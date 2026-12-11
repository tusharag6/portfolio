// Builds every icon from app/icon.svg: `pnpm icons`.
// sharp ships with Next.js, so it is loaded from there rather than added as a dependency.
import fs from "node:fs";
import { createRequire } from "node:module";

const sharp = createRequire(createRequire(import.meta.url).resolve("next/package.json"))("sharp");
const svg = fs.readFileSync("app/icon.svg", "utf8");
// iOS rounds the corners itself, so the Apple icon is a full-bleed square.
const squareSvg = svg.replace(/ rx="\d+"/, "");

const png = (source, size) => sharp(Buffer.from(source), { density: 300 }).resize(size, size).png().toBuffer();

/** An .ico holding PNG images (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size % 256, e);
    header.writeUInt8(size % 256, e + 1);
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

const sizes = [16, 32, 48];
const icoImages = await Promise.all(sizes.map(async (size) => ({ size, data: await png(svg, size) })));
fs.writeFileSync("app/favicon.ico", ico(icoImages));
fs.writeFileSync("app/apple-icon.png", await png(squareSvg, 180));
fs.mkdirSync("public/icons", { recursive: true });
fs.writeFileSync("public/icons/icon-192.png", await png(svg, 192));
fs.writeFileSync("public/icons/icon-512.png", await png(svg, 512));
console.log("Wrote app/favicon.ico, app/apple-icon.png, public/icons/icon-{192,512}.png");
