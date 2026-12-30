import { ALL_SCENES, DEFAULT_RESERVATION, sceneFromHash, trailFor, validateReservation, reservationTotal, displayDate } from './scene-data.js';
import { sceneMarkup } from './scene-views.js';
import { portalFor, frameCamera, cameraTransform } from './scene-world.js';

const stage = document.querySelector('#stage');
const breadcrumbs = document.querySelector('#breadcrumbs');
const backButton = document.querySelector('#back');
const announcement = document.querySelector('#announcement');
const motionToggle = document.querySelector('#motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrowScreen = matchMedia('(max-width: 900px)');
const forceReducedMotion = new URLSearchParams(location.search).get('motion') === 'reduce';
if (forceReducedMotion) document.documentElement.dataset.motion = 'reduce';
let current = null;
let reservation = { ...DEFAULT_RESERVATION };
let confirmed = null;
let cityPaused = false;
let travelVersion = 0;
let travelling = false;
let travelAnimations = [];
let pendingEntry = null;

try {
  const saved = JSON.parse(sessionStorage.getItem('paris-flipbook-visit'));
  if (saved && !validateReservation(saved).length) confirmed = reservation = saved;
  cityPaused = sessionStorage.getItem('paris-city-paused') === 'true';
} catch { /* Storage is optional; navigation and form confirmation still work. */ }

function motionReduced() {
  return reducedMotion.matches || forceReducedMotion;
}

function syncMotion() {
  const paused = cityPaused || motionReduced() || document.hidden;
  document.documentElement.dataset.cityMotion = paused ? 'paused' : 'running';
  motionToggle.setAttribute('aria-pressed', String(cityPaused || motionReduced()));
  motionToggle.disabled = motionReduced();
  motionToggle.querySelector('.motion-label').textContent = motionReduced() ? 'Motion off' : cityPaused ? 'Resume city' : 'Pause city';
  motionToggle.querySelector('.motion-symbol').textContent = cityPaused || motionReduced() ? '▷' : 'Ⅱ';
}

function focusSceneHeading() {
  [...stage.querySelectorAll('h1')].find(heading => heading.getClientRects().length)?.focus({ preventScroll: true });
}

function targetCamera(view) {
  const camera = stage.querySelector('.world-camera');
  const art = stage.querySelector('.artwork');
  return cameraTransform(frameCamera(view,
    { width: art.clientWidth, height: art.clientHeight },
    { width: camera.offsetWidth, height: camera.offsetHeight, left: camera.offsetLeft, top: camera.offsetTop },
    narrowScreen.matches,
  ));
}

function placeCamera() {
  const camera = stage.querySelector('.world-camera');
  if (camera) camera.style.transform = current?.view ? targetCamera(current.view) : 'none';
}

function cancelTravel() {
  travelVersion += 1;
  travelAnimations.forEach(animation => animation.cancel());
  travelAnimations = [];
  travelling = false;
  stage.inert = false;
  stage.setAttribute('aria-busy', 'false');
  stage.classList.remove('is-travelling');
}

async function go(id) {
  const destination = sceneFromHash(`#${id}`);
  if (destination.id !== id) return;
  if (id === current?.id) {
    if (travelling) { cancelTravel(); pendingEntry = null; placeCamera(); }
    return;
  }
  cancelTravel();
  placeCamera();
  const token = travelVersion;
  const samePicture = destination.image === current.image;
  const sameWorld = samePicture || [destination.image, current.image].every(image => ['overview-living.jpg', 'city-living.jpg'].includes(image));
  const portal = portalFor(current.id, id);
  const goingBack = trailFor(current.id).some(scene => scene.id === id);
  const camera = stage.querySelector('.world-camera');
  const art = stage.querySelector('.artwork');
  if (!motionReduced() && !document.hidden) {
    travelling = true;
    stage.inert = true;
    stage.setAttribute('aria-busy', 'true');
    stage.classList.add('is-travelling');
    stage.querySelector('.world-hint').hidden = true;
    let transform = getComputedStyle(camera).transform;
    if (sameWorld && destination.view) transform = targetCamera(destination.view);
    else if (portal) transform = targetCamera({ x: portal.focus[0], y: portal.focus[1], scale: portal.scale || 2.7 });
    else if (goingBack && current.kind === 'closeup') transform = 'none';
    const duration = portal || sameWorld ? 680 : 240;
    const movement = camera.animate([
      { transform: getComputedStyle(camera).transform }, { transform },
    ], { duration, fill: 'forwards', easing: 'cubic-bezier(.32,.04,.2,1)' });
    travelAnimations.push(movement);
    for (const panel of stage.querySelector('.scene').children) {
      if (panel !== art && (current.id === 'paris' || ['closeup', 'interior'].includes(current.kind))) travelAnimations.push(panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, fill: 'forwards' }));
    }
    try { await movement.finished; } catch { return; }
    if (token !== travelVersion) return;
  }
  pendingEntry = { samePicture, target: id };
  location.hash = id;
}

function render({ focus = false } = {}) {
  const scene = sceneFromHash(location.hash);
  if (location.hash && location.hash !== `#${scene.id}`) history.replaceState(null, '', `${location.pathname}${location.search}#${scene.id}`);
  const entry = pendingEntry?.target === scene.id ? pendingEntry : null;
  pendingEntry = null;
  const hadScene = current !== null;
  cancelTravel();
  current = scene;
  stage.innerHTML = sceneMarkup(scene, reservation, confirmed);
  stage.dataset.scene = scene.id;
  breadcrumbs.innerHTML = trailFor(scene.id).map((item, index, trail) => `<a href="#${item.id}" ${item.id === scene.id ? 'aria-current="page"' : ''}>${item.label}</a>${index < trail.length - 1 ? '<span aria-hidden="true" class="slash">/</span>' : ''}`).join('');
  breadcrumbs.scrollLeft = breadcrumbs.scrollWidth;
  backButton.disabled = !scene.parent;
  document.title = `${scene.label} — Paris Flipbook`;
  document.querySelector('#hint').textContent = scene.hint || scene.entryHint || (scene.entry ? 'Click the palace or its entrance to step inside.' : scene.kind === 'closeup' ? 'A little closer. Take your time, then return to the city.' : ({ paris: 'Click a building. Follow the story inside.', 'notre-dame': 'Click the cathedral to step inside.', inside: 'Choose the illustrated towers to climb a little higher.', towers: 'Choose your visit details. This is a local demonstration.', itinerary: 'Click another landmark to keep exploring Paris.' })[scene.id]);
  document.querySelector('.continue-label').textContent = scene.kind === 'interior' ? 'Inside the building' : scene.kind === 'closeup' ? 'A closer look' : scene.id === 'paris' ? 'Choose a building to explore' : 'Follow the places that catch your eye';
  const image = stage.querySelector('.scene-image');
  const reportImageFailure = () => {
    if (!image.isConnected) return;
    stage.querySelector('.image-error').hidden = false;
    stage.querySelector('.scene').classList.add('image-failed');
  };
  image.addEventListener('error', reportImageFailure, { once: true });
  if (image.complete && !image.naturalWidth) reportImageFailure();
  placeCamera();
  if (hadScene && !motionReduced()) {
    if (!entry?.samePicture) travelAnimations.push(stage.querySelector('.artwork').animate([{ opacity: .2 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }));
    for (const panel of stage.querySelector('.scene').children) {
      if (!panel.classList.contains('artwork') && (scene.id === 'paris' || ['closeup', 'interior'].includes(scene.kind))) travelAnimations.push(panel.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' }));
    }
  }
  if (focus) {
    focusSceneHeading();
    announcement.textContent = stage.querySelector('.scene').getAttribute('aria-label');
    if (narrowScreen.matches) window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (scene.id === 'towers') {
    stage.querySelector('#reservation').addEventListener('input', updateReservation);
    stage.querySelector('#reservation').addEventListener('submit', confirmReservation);
  }
  const next = ALL_SCENES.find(item => item.id === scene.next);
  if (next) { const preview = new Image(); preview.src = `./assets/scenes/${next.image}`; }
  if (scene.id === 'paris') { const city = new Image(); city.src = './assets/scenes/city-living.jpg'; }
  syncMotion();
}

function formValue() {
  const form = stage.querySelector('#reservation');
  const values = new FormData(form);
  return { date: values.get('date') || '', time: values.get('time') || '', adults: form.elements.adults.valueAsNumber, youth: form.elements.youth.valueAsNumber };
}

function updateReservation() {
  const value = formValue();
  const errors = validateReservation(value);
  const total = stage.querySelector('#total');
  total.value = errors.length ? '—' : `€${reservationTotal(value)}`;
  stage.querySelector('#summary-date').textContent = errors.some(e => e.includes('date')) ? 'Choose a date' : displayDate(value.date);
  stage.querySelector('#summary-time').textContent = value.time || 'Choose a time';
  stage.querySelector('#summary-visitors').textContent = Number.isInteger(value.adults) && Number.isInteger(value.youth) ? `${value.adults} adults${value.youth ? `, ${value.youth} youth` : ''}` : 'Choose visitors';
  const error = stage.querySelector('#form-error');
  error.hidden = errors.length === 0;
  error.textContent = errors.join(' ');
  stage.querySelector('button[type="submit"]').disabled = errors.length > 0;
  if (!errors.length) reservation = value;
}

function confirmReservation(event) {
  event.preventDefault();
  const value = formValue();
  if (validateReservation(value).length) { updateReservation(); return; }
  confirmed = reservation = value;
  try { sessionStorage.setItem('paris-flipbook-visit', JSON.stringify(confirmed)); } catch { /* In-memory confirmation still works. */ }
  go('itinerary');
}

function showPortalHint(portal) {
  if (!portal || travelling) return;
  const hint = stage.querySelector('.world-hint');
  const art = stage.querySelector('.artwork').getBoundingClientRect();
  const box = portal.getBoundingClientRect();
  hint.textContent = `${portal.dataset.placeLabel} ↗`;
  hint.style.left = `${Math.max(90, Math.min(art.width - 90, box.left + box.width / 2 - art.left))}px`;
  hint.style.top = `${Math.max(12, Math.min(art.height - 42, box.bottom - art.top + 4))}px`;
  hint.hidden = false;
}

stage.addEventListener('click', event => {
  const destination = event.target.closest('[data-go]');
  if (destination) go(destination.dataset.go);
  else if (event.target.closest('[data-retry]')) render();
});
stage.addEventListener('pointerover', event => showPortalHint(event.target.closest('.building-portal')));
stage.addEventListener('focusin', event => showPortalHint(event.target.closest('.building-portal')));
stage.addEventListener('pointerout', event => {
  if (!event.target.closest('.building-portal')?.contains(event.relatedTarget)) stage.querySelector('.world-hint').hidden = true;
});
stage.addEventListener('focusout', () => { stage.querySelector('.world-hint').hidden = true; });
document.querySelector('.page').addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) { event.preventDefault(); go(link.hash.slice(1)); }
});
document.querySelector('.masthead a').addEventListener('click', event => { event.preventDefault(); go('paris'); });
document.querySelector('#map-home').addEventListener('click', () => go('paris'));
backButton.addEventListener('click', () => { if (current.parent) go(current.parent); });
document.querySelector('#restart').addEventListener('click', () => go('paris'));
motionToggle.addEventListener('click', () => {
  cityPaused = !cityPaused;
  try { sessionStorage.setItem('paris-city-paused', String(cityPaused)); } catch { /* Optional preference storage. */ }
  syncMotion();
});
window.addEventListener('hashchange', () => render({ focus: true }));
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) { cancelTravel(); placeCamera(); }
  syncMotion();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && travelling) { cancelTravel(); placeCamera(); }
  syncMotion();
});
new ResizeObserver(() => {
  if (!travelling) placeCamera();
  breadcrumbs.scrollLeft = breadcrumbs.scrollWidth;
}).observe(stage);
render();
