import fs from 'node:fs';
import path from 'node:path';

const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;

/** List image URLs in public/images/<folder>, sorted by filename. Empty if the folder doesn't exist yet. */
export function galleryImages(folder?: string): string[] {
  if (!folder) return [];
  const dir = path.join(process.cwd(), 'public', 'images', folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => IMG.test(f) && !f.startsWith('cover')).sort()
    .map((f) => `/images/${folder}/${f}`);
}

/** True when a file exists under public/ (so pages degrade gracefully before media is imported). */
export function publicExists(url?: string): boolean {
  if (!url) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', url));
}
