import fs from 'node:fs';
import path from 'node:path';

/** True when a file exists under public/ (so pages degrade gracefully if an image is missing). */
export function publicExists(url?: string | null): boolean {
  if (!url || /^https?:/.test(url)) return !!url;
  return fs.existsSync(path.join(process.cwd(), 'public', decodeURI(url)));
}

/** Keep only photos whose files exist. */
export function existingPhotos(list: string[] = []): string[] {
  return list.filter((p) => publicExists(p));
}
