import { readFile, access } from 'node:fs/promises';
import { validatePlace } from './model.js';
const place = JSON.parse(await readFile(new URL('./place.json', import.meta.url), 'utf8'));
const errors = validatePlace(place);
for (const world of Object.values(place.worlds || {})) {
  if (!/^assets\/scenes\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/.test(world.image || '')) continue;
  try { await access(new URL(world.image, import.meta.url)); }
  catch { errors.push(`Missing image: ${world.image}`); }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Valid place: ${place.id}; ${place.scenes.length} scenes, ${Object.keys(place.worlds).length} images.`);
