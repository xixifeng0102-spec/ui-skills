export const SCENES = Object.freeze([
  { id: 'paris', label: 'Paris Travel Overview', title: 'A picture is worth a thousand words', image: 'overview-living.jpg', parent: null, next: 'notre-dame' },
  { id: 'notre-dame', label: 'Visiting Notre Dame', title: 'Visiting the Notre Dame', image: 'cathedral.jpg', parent: 'paris', next: 'inside' },
  { id: 'inside', label: 'General Entry at Notre Dame', title: 'General Entry at the Notre Dame', image: 'interior.jpg', parent: 'notre-dame', next: 'towers' },
  { id: 'towers', label: 'Notre Dame Towers Tickets', title: 'Notre-Dame Towers — Reserve Your Climb', image: 'towers.jpg', parent: 'inside', next: 'itinerary' },
  { id: 'itinerary', label: 'Your Paris Itinerary', title: 'Your Notre-Dame Towers visit is planned', image: 'itinerary-clean.jpg', parent: 'towers', next: 'paris' },
]);

export const TIME_SLOTS = Object.freeze([
  { time: '09:00', status: 'Available' }, { time: '09:30', status: 'Available' },
  { time: '10:00', status: 'Limited' }, { time: '10:30', status: 'Sold out' },
  { time: '11:00', status: 'Sold out' }, { time: '11:30', status: 'Available' },
]);

// Fixed to the reference film. These are demonstration values, not live ticket information.
export const DEFAULT_RESERVATION = Object.freeze({ date: '2026-04-18', time: '09:30', adults: 2, youth: 0 });

export function sceneFromHash(hash = '') {
  return ALL_SCENES.find(scene => scene.id === hash.replace(/^#/, '')) || SCENES[0];
}

export function trailFor(id) {
  const trail = [];
  let scene = sceneFromHash(`#${id}`);
  while (scene && !trail.includes(scene)) {
    trail.unshift(scene);
    scene = scene.parent ? ALL_SCENES.find(item => item.id === scene.parent) : null;
  }
  return trail;
}

export function validateReservation(value) {
  if (!value || typeof value !== 'object') return ['Choose your visit details first.'];
  const errors = [];
  const date = typeof value.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date) ? new Date(`${value.date}T12:00:00Z`) : null;
  if (!date || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value.date) errors.push('Choose a valid date.');
  if (!TIME_SLOTS.some(slot => slot.time === value.time && slot.status !== 'Sold out')) errors.push('Choose an available time slot.');
  if (!Number.isInteger(value.adults) || value.adults < 1 || value.adults > 8) errors.push('Choose between 1 and 8 adults.');
  if (!Number.isInteger(value.youth) || value.youth < 0 || value.youth > 7 || value.adults + value.youth > 8) errors.push('A group can include up to 8 visitors in total.');
  return errors;
}

export function reservationTotal(value) {
  if (validateReservation(value).length) throw new RangeError('Invalid reservation');
  return value.adults * 16;
}

export function displayDate(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}

export const LANDMARKS = Object.freeze({
  louvre: { title: 'The Louvre', description: 'The palace, the glass pyramid, and a world of art beside the Seine.', url: 'https://www.louvre.fr/en', crop: 'louvre' },
  eiffel: { title: 'The Eiffel Tower', description: 'An iron silhouette above the city. A different view of Paris at every level.', url: 'https://www.toureiffel.paris/en', crop: 'eiffel' },
  montmartre: { title: 'Montmartre', description: 'Quiet streets, artists’ squares, and the white domes of Sacré-Cœur above Paris.', url: 'https://www.sacre-coeur-montmartre.com/', crop: 'montmartre' },
  arc: { title: 'Arc de Triomphe', description: 'A monumental gateway at the meeting point of twelve Parisian avenues.', url: 'https://www.paris-arc-de-triomphe.fr/en', crop: 'arc' },
  versailles: { title: 'Palace of Versailles', description: 'Explore the palace and its formal gardens on a day trip from Paris.', url: 'https://en.chateauversailles.fr/', crop: 'versailles' },
});

const closeups = {
  louvre: { x: .50, y: .28, scale: 2.05, note: 'The palace & the glass pyramid' },
  eiffel: { x: .685, y: .36, scale: 1.42, note: 'From the river to the rooftops' },
  montmartre: { x: .925, y: .37, scale: 1.85, note: 'A hilltop village above Paris' },
  arc: { x: .835, y: .665, scale: 2.55, note: 'Stone arches & radiating avenues' },
  versailles: { x: .58, y: .275, scale: 2.9, note: 'The palace & its gardens' },
};

export const INTERIOR_SCENES = Object.freeze([
  {
    id: 'louvre-inside', label: 'Inside the Louvre', title: 'Inside the Louvre',
    parent: 'louvre', next: 'louvre-gallery', kind: 'interior', image: 'louvre-interior.jpg',
    subtitle: 'Beyond the palace walls',
    description: 'The palace opens into a little world of rooms, stairs and art. Follow the parquet floor into the painting gallery.',
    action: 'Enter the painting gallery', actionTarget: 'louvre-gallery',
    returnLabel: 'Back to the courtyard',
    hint: 'Click the open painting gallery to step into the room.',
    alt: 'An illustrated cutaway of a Louvre palace wing, revealing a painting gallery, sculpture rooms and stairs.',
    eyebrow: 'The Louvre · Inside the palace',
    caption: 'An illustrated interpretation of the Louvre.',
  },
  {
    id: 'louvre-gallery', label: 'Painting gallery', title: 'The painting gallery',
    parent: 'louvre-inside', kind: 'interior', image: 'louvre-gallery.jpg',
    subtitle: 'A quiet moment with the art',
    description: 'Golden frames, a vaulted ceiling, and a slow walk across the parquet. Stay a little longer, then retrace your steps through the palace.',
    returnLabel: 'Back to the palace rooms',
    url: 'https://www.louvre.fr/en/explore/the-palace/italian-painting-in-perspective',
    hint: 'You are inside the gallery. Go back one room, or return to Paris above.',
    alt: 'An illustrated palace painting gallery with framed paintings, a vaulted skylight, wooden benches and parquet flooring.',
    eyebrow: 'The Louvre · In the gallery', officialLabel: 'Discover the Grande Galerie',
    caption: 'An illustrated interpretation of the Louvre.',
  },
  {
    id: 'eiffel-inside', label: 'Inside the Eiffel Tower', title: 'Within the ironwork',
    parent: 'eiffel', kind: 'interior', image: 'eiffel-interior.jpg',
    eyebrow: 'The Eiffel Tower · First floor', subtitle: 'Paris beneath your feet',
    description: 'Walk between the riveted beams, pause above the glass floor, and look out across the river and the rooftops of Paris.',
    returnLabel: 'Back to the tower',
    url: 'https://www.toureiffel.paris/en/explore/first-floor', officialLabel: 'Explore the first floor',
    caption: 'An illustrated interpretation of the Eiffel Tower.',
    hint: 'You are within the tower. Return outside to explore another landmark.',
    alt: 'An illustrated first-floor promenade inside the Eiffel Tower, with riveted iron beams, glass flooring and views across Paris.',
    entryLabel: 'Visit the first floor', entryInvitation: 'Or click the tower in the illustration.',
    entryHint: 'Click the tower or its entrance to visit the first floor.',
  },
  {
    id: 'montmartre-inside', label: 'Inside Sacré-Cœur', title: 'Inside Sacré-Cœur',
    parent: 'montmartre', kind: 'interior', image: 'montmartre-interior.jpg',
    eyebrow: 'Montmartre · Inside the basilica', subtitle: 'A quiet space above the city',
    description: 'Follow the open aisle beneath the rounded arches. Pale stone, stained glass and the golden mosaic bring a different rhythm to the city.',
    returnLabel: 'Back to Montmartre',
    url: 'https://www.sacre-coeur-montmartre.com/en/homepage/', officialLabel: 'Discover the basilica',
    caption: 'An illustrated interpretation of Sacré-Cœur.',
    hint: 'Take a quiet moment in the nave, then return to the hilltop outside.',
    alt: 'An illustrated nave of Sacré-Cœur with rounded stone arches, rows of chairs and a golden apse mosaic.',
    entryLabel: 'Enter Sacré-Cœur', entryInvitation: 'Or click the basilica in the illustration.',
    entryHint: 'Click Sacré-Cœur to enter the basilica.',
  },
  {
    id: 'arc-inside', label: 'Inside the Arc', title: 'Inside the arch',
    parent: 'arc', kind: 'interior', image: 'arc-interior.jpg',
    eyebrow: 'Arc de Triomphe · Inside the monument', subtitle: 'Stories above the avenues',
    description: 'Beyond the stone façade, a small museum tells the monument’s story. Look across the exhibits and follow the winding stairs with your eyes.',
    returnLabel: 'Back to the arch',
    url: 'https://www.paris-arc-de-triomphe.fr/en/discover/the-panorama', officialLabel: 'Discover the monument',
    caption: 'An illustrated interpretation of the Arc de Triomphe.',
    hint: 'Explore the illustrated museum room, then return to the arch outside.',
    alt: 'An illustrated cutaway of the Arc de Triomphe revealing an interior museum hall, a model of the monument and a spiral staircase.',
    entryLabel: 'Step inside', entryInvitation: 'Or click the arch in the illustration.',
    entryHint: 'Click the arch or its entrance to explore the room inside.',
  },
  {
    id: 'versailles-inside', label: 'Hall of Mirrors', title: 'The Hall of Mirrors',
    parent: 'versailles', kind: 'interior', image: 'versailles-interior.jpg',
    eyebrow: 'Versailles · Inside the palace', subtitle: 'Light, reflected from end to end',
    description: 'Tall mirrors face the garden windows. Walk beneath the painted vault and chandeliers, across a long ribbon of parquet and daylight.',
    returnLabel: 'Back to the palace',
    url: 'https://en.chateauversailles.fr/discover/estate/palace/hall-mirrors', officialLabel: 'Discover the Hall of Mirrors',
    caption: 'An illustrated interpretation of the Hall of Mirrors.',
    hint: 'A walk through the mirrored gallery. Return outside when you are ready.',
    alt: 'An illustrated Hall of Mirrors at Versailles, with arched mirrors, garden windows, painted vaults and crystal chandeliers.',
    entryLabel: 'Enter the Hall of Mirrors', entryInvitation: 'Or click the palace in the illustration.',
    entryHint: 'Click the palace or its entrance to discover the Hall of Mirrors.',
  },
]);

export const ALL_SCENES = Object.freeze([
  ...SCENES,
  ...Object.entries(LANDMARKS).map(([id, place]) => {
    const entry = INTERIOR_SCENES.find(scene => scene.parent === id);
    return {
      id, label: place.title, title: place.title, parent: 'paris', kind: 'closeup',
      image: id === 'versailles' ? 'itinerary-clean.jpg' : 'city-living.jpg',
      view: closeups[id], next: entry?.id, entry: entry?.id,
      entryLabel: entry?.entryLabel, entryInvitation: entry?.entryInvitation, entryHint: entry?.entryHint,
    };
  }),
  ...INTERIOR_SCENES,
]);
