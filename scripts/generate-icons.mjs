// Builds every raster icon from app/icon.svg so the favicon, Google's search result
// icon and the iOS home-screen icon always match the brand mark.
// Run: node scripts/generate-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const svg = await readFile(new URL("app/icon.svg", root));
// iOS applies its own rounded mask; a pre-rounded icon would show white corners.
const squareSvg = Buffer.from(svg.toString().replace('rx="7"', 'rx="0"'));

const png = (source, size) =>
  sharp(source, { density: Math.ceil((size / 32) * 72) })
    .resize(size, size)
    .png()
    .toBuffer();

// ICO with PNG-encoded entries (supported by every current browser and by Google).
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(
  icoSizes.map(async (size) => ({ size, data: await png(svg, size) })),
);
await writeFile(new URL("app/favicon.ico", root), ico(icoImages));
await writeFile(new URL("public/icon-192.png", root), await png(svg, 192));
await writeFile(new URL("public/icon-512.png", root), await png(svg, 512));
await writeFile(new URL("public/apple-icon.png", root), await png(squareSvg, 180));
console.log("Icons written: app/favicon.ico, public/icon-192.png, public/icon-512.png, public/apple-icon.png");
