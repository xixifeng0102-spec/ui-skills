import { validatePlace, sceneFromHash, trailFor, escapeHTML as h } from './model.js';
import { frameCamera, cameraTransform } from './camera.js';
import { actorMarkup } from './actors.js';

async function boot() {
  const response = await fetch('./place.json');
  if (!response.ok) throw new Error(`place.json: HTTP ${response.status}`);
  const place = await response.json();
  const errors = validatePlace(place);
  if (errors.length) throw new Error(errors.join('\n'));
  const ui = { home: 'Overview', back: '← Back', restart: 'Start again ↺', pause: 'Pause city', resume: 'Resume city', off: 'Motion off', enter: 'Enter', source: 'Official information', path: 'Your exploration path', failed: 'The illustration could not load.', retry: 'Try again', closeup: 'A closer look', interior: 'Inside the building', overview: 'Choose a building', ...place.ui };
  const stage = document.querySelector('#stage');
  const crumbs = document.querySelector('#breadcrumbs');
  const motion = document.querySelector('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:900px)');
  const forced = new URLSearchParams(location.search).get('motion') === 'reduce';
  let current, paused = false, version = 0, travelling = false, animations = [];
  try { paused = sessionStorage.getItem(`${place.id}:paused`) === 'true'; } catch { /* Optional local preference. */ }
  document.documentElement.lang = place.lang;
  document.querySelector('meta[name="description"]').content = place.description || place.title;
  const brand = document.querySelector('#brand');
  brand.textContent = place.title;
  brand.href = `#${place.root}`;
  crumbs.setAttribute('aria-label', ui.path);
  document.querySelector('#home').setAttribute('aria-label', ui.home);
  document.querySelector('#back').textContent = ui.back;
  document.querySelector('#restart').textContent = ui.restart;
  document.querySelector('#note').textContent = place.note || '';
  const isReduced = () => reduced.matches || forced;

  function syncMotion() {
    document.documentElement.dataset.cityMotion = paused || isReduced() || document.hidden ? 'paused' : 'running';
    document.documentElement.dataset.reduced = String(isReduced());
    motion.textContent = isReduced() ? ui.off : paused ? ui.resume : ui.pause;
    motion.disabled = isReduced();
    motion.setAttribute('aria-pressed', String(paused || isReduced()));
  }

  function baseView(scene) {
    return (narrow.matches && scene.mobileView) || scene.view || { x: .5, y: .5, scale: 1, anchorX: .5, anchorY: .5 };
  }

  function frameFor(view) {
    const art = stage.querySelector('.artwork');
    const world = place.worlds[current.world];
    const width = art.clientWidth;
    const height = width * world.height / world.width;
    const camera = stage.querySelector('.world-camera');
    camera.style.width = `${width}px`;
    camera.style.height = `${height}px`;
    return frameCamera(view, { width, height: art.clientHeight }, { width, height, left: 0, top: 0 }, narrow.matches);
  }

  function placeCamera() {
    if (!current) return;
    const frame = frameFor(baseView(current));
    const camera = stage.querySelector('.world-camera');
    camera.style.transform = cameraTransform(frame);
    camera.style.setProperty('--portal-scale', frame.scale);
  }

  function cancel() {
    version += 1;
    animations.forEach(animation => animation.cancel());
    animations = [];
    travelling = false;
    stage.inert = false;
    stage.setAttribute('aria-busy', 'false');
    stage.classList.remove('is-travelling');
  }

  async function go(id) {
    const next = place.scenes.find(scene => scene.id === id);
    if (!next) return;
    cancel();
    placeCamera();
    if (id === current.id) return;
    const token = version;
    const camera = stage.querySelector('.world-camera');
    const portal = (current.portals || []).find(item => item.target === id);
    if (!isReduced() && !document.hidden) {
      travelling = true;
      stage.inert = true;
      stage.setAttribute('aria-busy', 'true');
      stage.classList.add('is-travelling');
      let view;
      if (next.world === current.world) view = baseView(next);
      else if (portal) view = { x: portal.focus[0], y: portal.focus[1], scale: portal.scale };
      const transform = view ? cameraTransform(frameFor(view)) : camera.style.transform;
      const animation = camera.animate([{ transform: camera.style.transform }, { transform }], { duration: view ? 680 : 240, fill: 'forwards', easing: 'cubic-bezier(.32,.04,.2,1)' });
      animations.push(animation, stage.querySelector('.copy').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, fill: 'forwards' }));
      try { await animation.finished; } catch { return; }
      if (token !== version) return;
    }
    location.hash = id;
  }

  function render(focus = false) {
    const hadScene = Boolean(current);
    cancel();
    current = sceneFromHash(place, location.hash);
    if (location.hash !== `#${current.id}`) history.replaceState(null, '', `${location.pathname}${location.search}#${current.id}`);
    const world = place.worlds[current.world];
    const portals = current.portals || [];
    const entry = portals.map(p => `<button class="building-portal" aria-label="${h(p.label)}" data-go="${p.target}" style="clip-path:polygon(${p.polygon.map(([x,y]) => `${x*100}% ${y*100}%`).join(',')})"></button><button class="portal-cue" data-go="${p.target}" aria-label="${h(ui.enter)}: ${h(p.label)}" style="left:${p.marker[0]*100}%;top:${p.marker[1]*100}%">${h(p.cue || ui.enter)} ↗</button>`).join('');
    const links = portals.map(p => `<button class="text-entry" data-go="${p.target}">${h(p.label)} ↗</button>`).join('');
    stage.innerHTML = `<article class="scene ${current.kind}" aria-label="${h(current.title)}"><div class="artwork"><div class="world-camera"><img class="scene-image" src="${h(world.image)}" alt="${h(world.alt)}" draggable="false">${actorMarkup(world.actors || [], world.width, world.height)}${entry}</div><div class="image-error" role="alert" hidden>${h(ui.failed)}<button data-retry>${h(ui.retry)}</button></div></div><aside class="copy"><p class="eyebrow">${h(current.eyebrow || place.title)}</p><h1 tabindex="-1">${h(current.title)}</h1><p class="subtitle">${h(current.subtitle)}</p><div class="rule"></div><p class="description">${h(current.description)}</p><nav class="text-entries">${links}</nav>${current.url ? `<a class="source" href="${h(current.url)}" target="_blank" rel="noopener noreferrer">${h(ui.source)} ↗</a>` : ''}${current.parent ? `<button class="return" data-go="${current.parent}">${h(current.returnLabel || ui.back)}</button>` : ''}${current.caption ? `<p class="caption">${h(current.caption)}</p>` : ''}</aside></article>`;
    stage.dataset.scene = current.id;
    crumbs.innerHTML = trailFor(place, current.id).map((item,index) => `${index ? '<span class="slash" aria-hidden="true">/</span>' : ''}<a href="#${item.id}" ${item.id === current.id ? 'aria-current="page"' : ''}>${h(item.label)}</a>`).join('');
    crumbs.scrollLeft = crumbs.scrollWidth;
    document.title = `${current.label} — ${place.title}`;
    document.querySelector('#back').disabled = !current.parent;
    document.querySelector('#hint').textContent = current.hint || '';
    document.querySelector('#level-label').textContent = ui[current.kind];
    const image = stage.querySelector('.scene-image');
    const fail = () => {
      if (!image.isConnected) return;
      stage.querySelector('.image-error').hidden = false;
      stage.querySelector('.scene').classList.add('image-failed');
    };
    image.addEventListener('error', fail, { once: true });
    if (image.complete && !image.naturalWidth) fail();
    placeCamera();
    if (hadScene && !isReduced()) animations.push(stage.querySelector('.scene').animate([{ opacity: .25 }, { opacity: 1 }], { duration: 300 }));
    if (focus) {
      stage.querySelector('h1').focus({ preventScroll: true });
      document.querySelector('#announcement').textContent = current.title;
      if (narrow.matches) window.scrollTo({ top: 0, behavior: 'instant' });
    }
    // Only warm the first immediate child, never the whole city asset set.
    const child = place.scenes.find(s => s.id === portals[0]?.target);
    if (child && child.world !== current.world) { const next = new Image(); next.src = place.worlds[child.world].image; }
    syncMotion();
  }

  stage.addEventListener('click', event => {
    const button = event.target.closest('[data-go]');
    if (button) go(button.dataset.go);
    else if (event.target.closest('[data-retry]')) render(true);
  });
  document.querySelector('.page').addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) { event.preventDefault(); go(link.hash.slice(1)); }
  });
  brand.addEventListener('click', event => { event.preventDefault(); go(place.root); });
  document.querySelector('#home').addEventListener('click', () => go(place.root));
  document.querySelector('#restart').addEventListener('click', () => go(place.root));
  document.querySelector('#back').addEventListener('click', () => go(current.parent));
  motion.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem(`${place.id}:paused`, String(paused)); } catch { /* Optional local preference. */ }
    syncMotion();
  });
  window.addEventListener('hashchange', () => render(true));
  const resetMotion = () => { cancel(); placeCamera(); syncMotion(); };
  reduced.addEventListener('change', resetMotion);
  narrow.addEventListener('change', resetMotion);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancel(); placeCamera(); } syncMotion(); });
  new ResizeObserver(() => { if (travelling) cancel(); placeCamera(); crumbs.scrollLeft = crumbs.scrollWidth; }).observe(stage);
  render();
}

boot().catch(error => {
  console.error(error);
  const message = document.createElement('p');
  message.style.padding = '24px';
  message.textContent = `Unable to load this journey: ${error.message}`;
  document.querySelector('#stage').replaceChildren(message);
});
