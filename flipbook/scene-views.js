import { DEFAULT_RESERVATION, TIME_SLOTS, LANDMARKS, displayDate, reservationTotal } from './scene-data.js';
import { portalMarkup, ambientMarkup } from './scene-world.js';

const arrow = '<span aria-hidden="true">↗</span>';
const ticket = '<span class="ticket-icon" aria-hidden="true">♧</span>';


function mobilePlaces() {
  return `<nav class="mobile-places" aria-label="More places in Paris">${Object.entries(LANDMARKS).map(([id, place]) => `<button data-go="${id}">${place.title} ${arrow}</button>`).join('')}</nav>`;
}

function map() {
  return `<svg class="paris-map" viewBox="0 0 320 210" role="img" aria-label="Illustrated map showing Notre-Dame on Île de la Cité in Paris">
    <rect x="1" y="1" width="318" height="208" fill="#f1f0e7" stroke="#aaa99d" stroke-width="2"/>
    <path d="m1 112 31-45 41 14-27 62Z" fill="#d4ddc0"/><path d="M6 183C78 184 81 132 131 135S190 155 223 103 267 80 318 33" fill="none" stroke="#bbcbd0" stroke-width="14"/>
    <g fill="none" stroke="#9d9e95" stroke-width="1.5"><path d="m0 48 75 14 72 60 143 87M30 0l90 73 27 49 60-101M83 210l44-84L320 74M10 206l65-102L216 0M0 114l95-23 225 62M87 0l23 39 167 1M190 210l-8-48L320 195M307 0l-71 80-89 42 67 29 70-49M0 21l86 26 28-47"/></g>
    <path d="m123 134 18-11 25 10-17 12Z" fill="#ddd8bb" stroke="#9c9c8d"/>
    <circle cx="145" cy="132" r="4" fill="#986e5a"/><circle cx="145" cy="132" r="11" fill="none" stroke="#986e5a" opacity=".4"/>
    <g fill="#41423b" font-family="Arial, sans-serif"><text x="124" y="67" font-size="18" font-weight="700">PARIS</text><text x="83" y="163" font-size="13">Île de la Cité</text><text x="14" y="199" font-size="12">Saint-Michel</text><text x="234" y="31" font-size="11">Châtelet</text></g>
  </svg>`;
}

function overview() {
  return `<div class="hero-copy paper"><h1 tabindex="-1">A picture is worth<br>a thousand words</h1></div>
    <p class="hero-caption paper">Click a landmark.<br>Look a little closer.</p>
    <p class="hero-footnote paper">A living little city.<br>A different story<br>behind every landmark.</p>
    <div class="mobile-intro"><h1 tabindex="-1">Paris, one discovery at a time.</h1><p>Step into the city. Follow a landmark, look a little closer, and see where it takes you.</p><button class="ink-button" data-go="notre-dame">Explore Notre-Dame ${arrow}</button>${mobilePlaces()}</div>`;
}

function cathedral() {
  return `<h1 class="visit-title paper" tabindex="-1">Visiting the Notre Dame</h1>
    <aside class="visit-panel paper">
      <section><h2>Location</h2>${map()}<p class="address">6 Parvis Notre-Dame,<br>Place Jean-Paul II,<br>75004 Paris</p></section>
      <section><h2 class="ruled">Buying Tickets</h2>
        <button class="ticket-link" data-go="inside">${ticket}<span><strong>General Entry (Nave)</strong><small>Explore the cathedral interior</small></span><span class="line-icon">▤</span></button>
        <button class="ticket-link" data-go="towers">${ticket}<span><strong>Towers &amp; Crypt</strong><small>Plan a climb above the city</small></span><span class="line-icon">♜</span></button>
        <button class="ticket-link" data-go="inside"><span class="line-icon">♧</span><span><strong>Guided Tours</strong><small>Look inside the cathedral</small></span></button>
      </section>
      <section class="opening"><h2 class="ruled">Opening Hours</h2><strong>Cathedral</strong><dl><div><dt>Daily:</dt><dd>8:00 AM – 6:45 PM<br><small>(Last entry 6:15 PM)</small></dd></div><div><dt>Towers:</dt><dd>Timed entry</dd></div><div><dt>Crypt:</dt><dd>8:00 AM – 6:45 PM</dd></div></dl><small class="reference-note">Hours shown in the reference film.<br>Check official information before visiting.</small></section>
    </aside>
    <section class="visit-options paper"><h2 class="ruled">Buying Tickets</h2><button class="text-action" data-go="inside"><strong>General Entry (Nave)</strong><span>Step inside the cathedral.</span>${arrow}</button><button class="text-action" data-go="towers"><strong>Towers &amp; Crypt</strong><span>Choose a time to explore the towers.</span>${arrow}</button><button class="text-action" data-go="inside"><strong>Guided Tours</strong><span>A closer look at the architecture.</span>${arrow}</button></section>
    <div class="visit-details paper"><section><h2 class="ruled">Accessibility</h2><p><span class="detail-icon">♿</span> Step-free nave</p></section><section><h2 class="ruled">Dress Code</h2><p><span class="detail-icon">♧</span> Respectful attire</p></section></div>
    <button class="mobile-next ink-button" data-go="inside">Step inside ${arrow}</button>`;
}

function interior() {
  return `<aside class="entry-panel paper"><div class="arch-ornament" aria-hidden="true">✣</div><h1 tabindex="-1">General Entry at<br>the Notre Dame</h1>
    <table><thead><tr><th>Access Type</th><th>Price</th></tr></thead><tbody><tr><td>Nave (main interior)</td><td>Free</td></tr><tr><td>Reservation</td><td>Free (optional but recommended)</td></tr><tr><td>Treasury</td><td>~€12</td></tr><tr><td><button class="inline-action" data-go="towers">Towers ${arrow}</button></td><td>~€16</td></tr></tbody></table>
    <section><h2 class="ruled">What to Expect</h2><dl class="entry-facts"><div><dt>Free reservation</dt><dd>Skip most of the line,<br>timed entry</dd></div><div><dt>Walk-in</dt><dd>Can be a long wait<br>(30 min–2+ hrs)</dd></div></dl></section>
    <section><h2>Hours</h2><table><thead><tr><th>Day</th><th>Hours</th></tr></thead><tbody><tr><td>Mon–Wed, Fri–Sat</td><td>~8 AM – 6:45 PM</td></tr><tr><td>Thursday</td><td>Open late (~10 PM)</td></tr><tr><td>Sunday</td><td>~1 PM – 5 PM<br>(morning services)</td></tr></tbody></table></section>
    <div class="reserve-note"><p>Best move is to reserve ahead<br>(1–3 days prior)</p><button class="blue-button" data-go="towers">Reserve Now</button></div>
    <p class="entry-tip">For minimal crowds, go early<br>morning or late evening.</p>
  </aside>`;
}

function towers(reservation) {
  const r = reservation || DEFAULT_RESERVATION;
  return `<section class="tower-intro paper"><h1 tabindex="-1">Notre-Dame Towers — Reserve Your Climb</h1><p>Climb through narrow spiral staircases, past the cathedral’s gargoyles and historic bells. At the top, the rooftops of Paris unfold around you — an immersive way to explore the cathedral from the inside out.</p></section>
    <form id="reservation" class="booking-panel paper">
      <fieldset><legend>Step 1 — Select Date</legend><label class="sr-only" for="visit-date">Visit date</label><input type="date" id="visit-date" name="date" value="${r.date}" required /></fieldset>
      <fieldset><legend>Step 2 — Choose Time Slot</legend><div class="time-slots">${TIME_SLOTS.map(slot => `<label class="time-slot ${slot.status === 'Sold out' ? 'unavailable' : ''}"><input type="radio" name="time" value="${slot.time}" ${slot.time === r.time ? 'checked' : ''} ${slot.status === 'Sold out' ? 'disabled' : ''} required /><span>${slot.time} — ${slot.status}</span></label>`).join('')}</div><p class="slot-note"><span aria-hidden="true">△</span> Arrive at your selected time.</p></fieldset>
      <fieldset class="party"><legend>Step 3 — Tickets</legend><label>Adults:<input aria-label="Adults" type="number" name="adults" min="1" max="8" step="1" value="${r.adults}" required /><span>× €16</span></label><label>Youth (&lt;18):<input aria-label="Youth" type="number" name="youth" min="0" max="7" step="1" value="${r.youth}" required /><span>× €0</span></label><div class="total-row"><strong>Total:</strong><output id="total">€${reservationTotal(r)}</output></div></fieldset>
      <fieldset class="summary"><legend>Step 4 — Confirm</legend><strong>Summary:</strong><dl><div><dt>Date:</dt><dd id="summary-date">${displayDate(r.date)}</dd></div><div><dt>Time:</dt><dd id="summary-time">${r.time}</dd></div><div><dt>Visitors:</dt><dd id="summary-visitors">${r.adults} adults${r.youth ? `, ${r.youth} youth` : ''}</dd></div></dl></fieldset>
      <p id="form-error" class="form-error" role="alert" hidden></p><button type="submit" class="confirm-button">Confirm visit plan</button><small class="demo-label">Demo only · no payment or booking</small>
    </form>`;
}

function itinerary(reservation) {
  if (!reservation) return `<section class="itinerary-panel empty-plan paper"><h1 tabindex="-1">Your Paris story starts here.</h1><p>Choose your visit details to create an illustrated itinerary.</p><button class="ink-button" data-go="towers">Plan a tower visit ${arrow}</button></section>`;
  return `<section class="itinerary-panel paper"><h1 tabindex="-1">Your Notre-Dame Towers visit is planned</h1><div class="itinerary-ticket"><p class="ticket-date">${displayDate(reservation.date)}</p><div class="itinerary-row"><div><strong>${reservation.time} · Notre-Dame Towers Tour</strong><p>Visitors: ${reservation.adults} adults${reservation.youth ? `, ${reservation.youth} youth` : ''}</p></div><span class="receipt-art towers-thumb" aria-hidden="true"></span></div><div class="itinerary-row"><div><strong>12:30 PM · A little pause for lunch</strong><p>A café on the Île de la Cité</p></div><span class="receipt-art city-thumb" aria-hidden="true"></span></div></div><div class="itinerary-tools"><span>Saved in this tab · demonstration</span><button class="inline-action" data-go="towers">Edit visit</button></div><h2>Explore more of Paris:</h2>${mobilePlaces()}</section>
    <button class="mobile-next ink-button" data-go="paris">Back to Paris ${arrow}</button>`;
}

function closeup(scene) {
  const place = LANDMARKS[scene.id];
  return `<aside class="closeup-copy paper"><p class="closeup-eyebrow">Paris · A closer look</p><h1 tabindex="-1">${place.title}</h1><p class="closeup-subtitle">${scene.view.note}</p><div class="closeup-rule"></div><p class="closeup-description">${place.description}</p>${scene.entry ? `<button class="ink-button interior-action" data-go="${scene.entry}">${scene.entryLabel || 'Step inside'} ${arrow}</button><p class="entry-invitation">${scene.entryInvitation || 'Or click the palace in the illustration.'}</p>` : ''}<a class="closeup-official" href="${place.url}" target="_blank" rel="noopener noreferrer">Visit official website ${arrow}</a><button class="quiet-button closeup-return" data-go="paris">← Back to the city</button></aside>`;
}

function buildingInterior(scene) {
  return `<aside class="closeup-copy interior-copy paper"><p class="closeup-eyebrow">${scene.eyebrow}</p><h1 tabindex="-1">${scene.title}</h1><p class="closeup-subtitle">${scene.subtitle}</p><div class="closeup-rule"></div><p class="closeup-description">${scene.description}</p>${scene.action ? `<button class="ink-button interior-action" data-go="${scene.actionTarget}">${scene.action} ${arrow}</button>` : ''}${scene.url ? `<a class="closeup-official" href="${scene.url}" target="_blank" rel="noopener noreferrer">${scene.officialLabel} ${arrow}</a>` : ''}<button class="quiet-button closeup-return" data-go="${scene.parent}">← ${scene.returnLabel}</button><p class="interior-caption">${scene.caption}</p></aside>`;
}

export function sceneMarkup(scene, reservation, confirmed) {
  const view = scene.kind === 'interior' ? () => buildingInterior(scene) : scene.kind === 'closeup' ? () => closeup(scene) : { paris: overview, 'notre-dame': cathedral, inside: interior, towers: () => towers(reservation), itinerary: () => itinerary(confirmed) }[scene.id];
  const title = scene.id === 'itinerary' && !confirmed ? 'Your Paris story starts here.' : scene.title;
  const alt = scene.alt || (scene.kind === 'closeup' ? `A close-up illustration of ${scene.title} in Paris.` : ({ paris: 'An illustrated Paris with the Louvre, Eiffel Tower, Notre-Dame and Sacré-Cœur beside the Seine.', inside: 'A cutaway drawing of Notre-Dame revealing Gothic arches, columns and the nave.', towers: 'Notre-Dame towers cut away to reveal the spiral stairs and bells.', 'notre-dame': 'An architectural bird’s-eye illustration of Notre-Dame on the Île de la Cité.', itinerary: 'An illustrated collection of Parisian landmarks and day trips.' })[scene.id]);
  return `<article class="scene scene-${scene.id}${scene.kind ? ` scene-${scene.kind}` : ''}" aria-label="${title}" style="--portal-scale:${scene.view?.scale || 1}"><div class="artwork"><div class="world-camera"><img class="scene-image" src="./assets/scenes/${scene.image}" alt="${alt}" draggable="false" />${ambientMarkup(scene)}${portalMarkup(scene.id)}</div><div class="world-hint" aria-hidden="true" hidden></div><div class="image-error" hidden><span>The illustration could not load.</span><button class="ink-button" data-retry>Try again</button></div></div>${view()}</article>`;
}
