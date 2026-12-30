export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const finite = value => typeof value === 'number' && Number.isFinite(value);
const point = (value, max = 1) => Array.isArray(value) && value.length === 2 && value.every(n => finite(n) && n >= 0 && n <= max);
const slug = value => typeof value === 'string' && /^[a-z][a-z0-9-]*$/.test(value);
const positive = value => finite(value) && value > 0;

export function validatePlace(place) {
  const errors = [];
  if (!place || typeof place !== 'object') return ['Place data must be an object'];
  if (!slug(place.id) || !place.title || !place.lang) errors.push('Place requires id, title and lang');
  const worlds = place.worlds || {};
  const scenes = Array.isArray(place.scenes) ? place.scenes : [];
  const ids = scenes.map(scene => scene.id);
  if (!scenes.length || new Set(ids).size !== ids.length || ids.some(id => !slug(id))) errors.push('Scene IDs must be unique slugs');
  if (!ids.includes(place.root)) errors.push('Root scene is missing');
  for (const [id, world] of Object.entries(worlds)) {
    if (!slug(id) || !/^assets\/scenes\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/.test(world.image || '')) errors.push(`${id}: use a local scene image`);
    if (!positive(world.width) || !positive(world.height) || !world.alt) errors.push(`${id}: image dimensions and alt text are required`);
    for (const actor of world.actors || []) {
      if (!['person', 'car', 'boat'].includes(actor.kind) || !point(actor.from, Infinity) || !point(actor.to, Infinity) || !positive(actor.duration) || !finite(actor.delay) || !positive(actor.size) || !/^#[0-9a-f]{6}$/i.test(actor.color || '')) errors.push(`${id}: invalid actor`);
      else if ([actor.from, actor.to].some(([x, y]) => x > world.width || y > world.height)) errors.push(`${id}: actor route outside image`);
    }
  }
  for (const scene of scenes) {
    if (!worlds[scene.world] || !scene.title || !scene.label || !['overview', 'closeup', 'interior'].includes(scene.kind)) errors.push(`${scene.id}: invalid scene`);
    if (scene.id === place.root ? scene.parent !== null : !ids.includes(scene.parent)) errors.push(`${scene.id}: invalid parent`);
    if (scene.view && (!point([scene.view.x, scene.view.y]) || !positive(scene.view.scale))) errors.push(`${scene.id}: invalid camera`);
    if (scene.mobileView && (!point([scene.mobileView.x, scene.mobileView.y]) || !positive(scene.mobileView.scale))) errors.push(`${scene.id}: invalid mobile camera`);
    if (scene.url && !/^https:\/\/[^\s]+$/.test(scene.url)) errors.push(`${scene.id}: official link must use HTTPS`);
    const portals = scene.portals || [];
    if (new Set(portals.map(p => p.target)).size !== portals.length) errors.push(`${scene.id}: duplicate portal targets`);
    for (const portal of portals) {
      const child = scenes.find(s => s.id === portal.target);
      if (!child || child.parent !== scene.id || !portal.label || !point(portal.focus) || !point(portal.marker) || !positive(portal.scale) || !Array.isArray(portal.polygon) || portal.polygon.length < 3 || portal.polygon.some(p => !point(p))) errors.push(`${scene.id}: invalid child portal`);
    }
    if (scene.id !== place.root) {
      const parent = scenes.find(s => s.id === scene.parent);
      if (!parent?.portals?.some(p => p.target === scene.id)) errors.push(`${scene.id}: no entry from parent`);
      if (scene.kind === 'interior' && parent?.world === scene.world) errors.push(`${scene.id}: interior needs a distinct illustration`);
    }
    const seen = new Set();
    let cursor = scene;
    while (cursor) {
      if (seen.has(cursor.id)) { errors.push(`${scene.id}: parent cycle`); break; }
      seen.add(cursor.id);
      cursor = scenes.find(s => s.id === cursor.parent);
    }
  }
  return errors;
}

export function sceneFromHash(place, hash) {
  return place.scenes.find(scene => `#${scene.id}` === hash) || place.scenes.find(scene => scene.id === place.root);
}

export function trailFor(place, id) {
  const trail = [];
  let scene = place.scenes.find(item => item.id === id);
  const seen = new Set();
  while (scene && !seen.has(scene.id)) {
    seen.add(scene.id);
    trail.unshift(scene);
    scene = place.scenes.find(item => item.id === scene.parent);
  }
  return trail;
}
