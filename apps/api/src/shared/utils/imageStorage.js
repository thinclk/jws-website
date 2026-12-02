import fs from "node:fs/promises";
import path from "node:path";
import { serverDir } from "../../database/paths.js";

const EXTENSION_BY_MIME = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

const MAX_BYTES = 5 * 1024 * 1024;

export async function saveBase64Image(dataUrl, subdir, filenamePrefix) {
  const match = String(dataUrl || "").match(/^data:(image\/(?:png|jpe?g|webp|svg\+xml));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return { error: "Upload a PNG, JPG, WEBP, or SVG image." };
  }

  const extension = EXTENSION_BY_MIME[match[1]];
  const buffer = Buffer.from(match[2], "base64");
  if (buffer.length > MAX_BYTES) {
    return { error: "Image must be 5MB or smaller." };
  }

  const targetDir = path.join(serverDir, "storage", "images", subdir);
  await fs.mkdir(targetDir, { recursive: true });
  const filename = `${filenamePrefix}-${Date.now()}-${Math.round(Math.random() * 1e6)}.${extension}`;
  await fs.writeFile(path.join(targetDir, filename), buffer);

  return { location: `/storage/images/${subdir}/${filename}` };
}
