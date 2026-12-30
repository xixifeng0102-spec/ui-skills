// 热点与插画共用坐标系，镜头放大、手机裁切时一起移动。
export const PORTALS = Object.freeze({
  paris: [
    { id: 'louvre', label: 'Explore the Louvre', rect: [34, 7, 31, 43], shape: '0% 53%, 23% 32%, 31% 15%, 57% 0%, 92% 7%, 100% 36%, 73% 48%, 99% 79%, 78% 100%, 39% 83%, 10% 88%, 0% 74%', focus: [.50, .28] },
    { id: 'notre-dame', label: 'Explore Notre-Dame', rect: [72, 1, 19, 43], shape: '5% 16%, 35% 12%, 53% 0%, 57% 22%, 91% 31%, 100% 58%, 85% 72%, 69% 100%, 25% 83%, 0% 65%', focus: [.81, .26] },
    { id: 'eiffel', label: 'Explore the Eiffel Tower', rect: [59, 3, 19, 67], shape: '49% 0%, 57% 0%, 60% 38%, 73% 70%, 100% 86%, 70% 100%, 53% 83%, 30% 98%, 0% 86%, 32% 70%, 45% 38%', focus: [.685, .36] },
    { id: 'montmartre', label: 'Explore Montmartre', rect: [84, 10, 16, 48], shape: '53% 0%, 72% 10%, 86% 33%, 100% 37%, 100% 82%, 64% 100%, 9% 83%, 0% 60%, 22% 42%, 36% 15%', focus: [.925, .37] },
    { id: 'arc', label: 'Explore Arc de Triomphe', rect: [77, 55, 14, 30], shape: '13% 0%, 100% 25%, 100% 87%, 76% 100%, 55% 85%, 30% 85%, 4% 70%, 0% 14%', focus: [.835, .665] },
  ],
  'notre-dame': [
    { id: 'inside', label: 'Step inside Notre-Dame', rect: [43, 4, 48, 79], shape: '3% 48%, 29% 28%, 55% 17%, 62% 0%, 66% 28%, 100% 45%, 96% 70%, 58% 99%, 13% 82%, 0% 65%', focus: [.66, .60] },
  ],
  inside: [
    { id: 'towers', label: 'Climb the Notre-Dame towers', rect: [84, 35, 16, 42], shape: '0% 15%, 55% 0%, 100% 12%, 100% 82%, 25% 100%, 0% 72%', focus: [.92, .55] },
  ],
  louvre: [
    { id: 'louvre-inside', label: 'Step inside the Louvre', rect: [34, 7, 31, 43], shape: '0% 53%, 23% 32%, 31% 15%, 57% 0%, 92% 7%, 100% 36%, 73% 48%, 99% 79%, 78% 100%, 39% 83%, 10% 88%, 0% 74%', focus: [.565, .40], marker: [56.5, 44], cue: 'Enter' },
  ],
  'louvre-inside': [
    { id: 'louvre-gallery', label: 'Explore the painting gallery', rect: [45, 27, 36, 43], shape: '0% 70%, 80% 0%, 100% 28%, 100% 50%, 24% 100%', focus: [.65, .52], scale: 2, marker: [64, 57], cue: 'Gallery' },
  ],
  eiffel: [
    { id: 'eiffel-inside', label: 'Step inside the Eiffel Tower', rect: [59, 3, 19, 67], shape: '49% 0%, 57% 0%, 60% 38%, 73% 70%, 100% 86%, 70% 100%, 53% 83%, 30% 98%, 0% 86%, 32% 70%, 45% 38%', focus: [.684, .50], scale: 2.7, marker: [69.8, 49], cue: 'Enter' },
  ],
  montmartre: [
    { id: 'montmartre-inside', label: 'Step inside Sacré-Cœur', rect: [84, 10, 16, 48], shape: '53% 0%, 72% 10%, 86% 33%, 100% 37%, 100% 82%, 64% 100%, 9% 83%, 0% 60%, 22% 42%, 36% 15%', focus: [.925, .45], scale: 3, marker: [93.5, 53], cue: 'Enter' },
  ],
  arc: [
    { id: 'arc-inside', label: 'Step inside the Arc de Triomphe', rect: [77, 55, 14, 30], shape: '13% 0%, 100% 25%, 100% 87%, 76% 100%, 55% 85%, 30% 85%, 4% 70%, 0% 14%', focus: [.835, .72], scale: 3.6, marker: [83.5, 79], cue: 'Enter' },
  ],
  versailles: [
    { id: 'versailles-inside', label: 'Step inside Versailles', rect: [50, 5, 16, 35], focus: [.58, .275], scale: 4.2, marker: [58, 32], cue: 'Enter' },
  ],
  itinerary: [
    { id: 'louvre', label: 'Explore the Louvre', rect: [13, 39, 25, 25], focus: [.25, .53] },
    { id: 'eiffel', label: 'Explore the Eiffel Tower', rect: [4, 43, 15, 41], focus: [.12, .65] },
    { id: 'montmartre', label: 'Explore Montmartre', rect: [65, 5, 18, 31], focus: [.74, .21] },
    { id: 'versailles', label: 'Explore Versailles', rect: [50, 5, 16, 35], focus: [.58, .27] },
    { id: 'arc', label: 'Explore Arc de Triomphe', rect: [87, 72, 13, 28], focus: [.94, .86] },
  ],
});

export function portalFor(sceneId, targetId) {
  return PORTALS[sceneId]?.find(portal => portal.id === targetId) || null;
}

export function portalMarkup(sceneId) {
  return (PORTALS[sceneId] || []).map(portal => {
    const [x, y, width, height] = portal.rect;
    const cue = portal.marker ? `<button class="portal-cue" data-go="${portal.id}" style="left:${portal.marker[0]}%;top:${portal.marker[1]}%" aria-label="${portal.cue}: ${portal.label}"><span aria-hidden="true">${portal.cue} ↗</span></button>` : '';
    return `<button class="building-portal" data-go="${portal.id}" aria-label="${portal.label}" style="left:${x}%;top:${y}%;width:${width}%;height:${height}%;${portal.shape ? `clip-path:polygon(${portal.shape});` : ''}" data-place-label="${portal.label}"><span class="sr-only">${portal.label}</span></button>${cue}`;
  }).join('');
}

// view 的坐标指向整张图中的建筑；输出的变换把建筑对齐到可见画面。
export function frameCamera(view, viewport, plane, mobile = false) {
  // 像移动一张铺满相框的照片：先保证宽高足够，再限制移动范围，避免边缘建筑居中时露底。
  const scale = Math.max(view.scale * viewport.width / plane.width, viewport.width / plane.width, viewport.height / plane.height);
  const x = viewport.width * (mobile ? .5 : .64) - view.x * plane.width * scale;
  const y = viewport.height * .49 - view.y * plane.height * scale;
  return {
    scale,
    x: Math.min(0, Math.max(viewport.width - plane.width * scale, x)) - plane.left,
    y: Math.min(0, Math.max(viewport.height - plane.height * scale, y)) - plane.top,
  };
}

export function cameraTransform(frame) {
  return `translate(${frame.x}px, ${frame.y}px) scale(${frame.scale})`;
}

const walkers = [
  { from: [750, 519], to: [844, 570], duration: 17, delay: -7, color: '#8d8471' },
  { from: [896, 626], to: [733, 535], duration: 25, delay: -12, color: '#788473' },
  { from: [843, 781], to: [996, 712], duration: 24, delay: -8, color: '#9d8067' },
  { from: [984, 733], to: [862, 789], duration: 23, delay: -19, color: '#727b7a' },
  { from: [1177, 482], to: [1242, 519], duration: 15, delay: -3, color: '#a28e6c' },
  { from: [1249, 511], to: [1194, 481], duration: 17, delay: -12, color: '#77847f' },
  { from: [1398, 855], to: [1441, 924], duration: 18, delay: -10, color: '#9a8c7c' },
];

function person(color) {
  return `<ellipse cx="2" cy="1" rx="5" ry="2" fill="#555544" opacity=".14"/>
    <g class="person-body" stroke="#55554a" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path class="walking-leg leg-left" d="M-1-7 0-3-3 1" fill="none"/>
      <path class="walking-leg leg-right" d="M1-7 2-3 4 0" fill="none"/>
      <path d="M-2-16Q0-18 3-15L4-7-2-6Z" fill="${color}"/>
      <path class="walking-arm" d="m-2-14-3 5 2 3M3-14l3 5-1 3" fill="none"/>
      <ellipse cx=".5" cy="-20" rx="2.6" ry="3" fill="#c9b99e"/>
      <path d="M-2-21q2-3 5 0" fill="#6e6c5c"/>
    </g>`;
}

function car(color, reverse = false) {
  return `<g transform="${reverse ? 'scale(-1 1)' : 'scale(1 1)'}"><ellipse cx="0" cy="1" rx="25" ry="9" fill="#57594e" opacity=".15"/>
    <g stroke="#5d6053" stroke-width="1.1" stroke-linejoin="round">
      <ellipse cx="-15" cy="3" rx="3.4" ry="5" fill="#52594f" transform="rotate(-25 -15 3)"/>
      <ellipse cx="14" cy="-8" rx="3.4" ry="5" fill="#52594f" transform="rotate(-25 14 -8)"/>
      <path d="m-24-3 12-11 25-8 12 8-5 11-29 12-14-6Z" fill="${color}"/>
      <path d="m-12-13 2-10 17-7 12 8-8 13Z" fill="${color}"/>
      <path d="m-9-22 7-3 10 7-6 7-14 5Z" fill="#a7b7b5"/>
      <path d="m1-26 6-2 10 7-6 9-6-3Z" fill="#b9c8c2"/>
      <path d="m-23-3 13 6 28-11M-8-12l-3 15" fill="none"/>
      <path d="m-19-2 4 2m25-11 5-2" stroke="#eee9cc" stroke-width="2"/>
      <ellipse cx="-15" cy="6" rx="3.2" ry="4.2" fill="#4d544a"/>
      <ellipse cx="14" cy="-5" rx="3.2" ry="4.2" fill="#4d544a"/>
      <path d="M-15 4v4m29-15v4" stroke="#b6b9a5" stroke-width="1.4"/>
    </g></g>`;
}

function boat() {
  return `<g transform="rotate(29)"><ellipse cy="3" rx="26" ry="9" fill="#dce9e5" opacity=".65"/>
    <path d="M-24 0q20 12 48 0l-5 8q-21 8-38-2Z" fill="#a79977" stroke="#726e58"/>
    <path d="M-24 0q16-12 48 0-22 12-48 0Z" fill="#c4b493" stroke="#726e58"/>
    <path d="M-9-6H9v8H-9Z" fill="#e4deca" stroke="#777661"/><path d="M-6-5H7v4H-6Z" fill="#99afad"/>
    <path class="boat-wake" d="M-30-4q-7 4-13 2m13 5q-8 3-14 0" fill="none" stroke="#dfece6" stroke-width="2"/>
  </g>`;
}

function movingActor(actor, kind, drawing) {
  return `<g class="ambient-actor actor-${kind}" style="--from-x:${actor.from[0]}px;--from-y:${actor.from[1]}px;--still-x:${(actor.from[0] + actor.to[0]) / 2}px;--still-y:${(actor.from[1] + actor.to[1]) / 2}px;--to-x:${actor.to[0]}px;--to-y:${actor.to[1]}px;--travel-time:${actor.duration}s;--travel-delay:${actor.delay}s;--stride:${.7 + actor.duration % 3 * .08}s">${drawing}</g>`;
}

// 每个空间单独标定地面路线，避免新房间误用卢浮宫的访客位置。
const INTERIOR_VISITORS = {
  'louvre-inside': [
      { from: [1007, 558], to: [1180, 463], duration: 24, delay: -6, color: '#788473', size: 1.2 },
      { from: [1155, 424], to: [954, 532], duration: 28, delay: -17, color: '#9d8067', size: 1.2 },
  ],
  'louvre-gallery': [
      { from: [1135, 905], to: [1390, 815], duration: 29, delay: -9, color: '#788473', size: 4 },
      { from: [1500, 732], to: [1565, 686], duration: 22, delay: -11, color: '#9d8067', size: 2.5 },
      { from: [890, 823], to: [735, 848], duration: 24, delay: -17, color: '#727b7a', size: 4.7 },
  ],
  'eiffel-inside': [
    { from: [690, 780], to: [950, 860], duration: 28, delay: -8, color: '#788473', size: 4.7 },
    { from: [840, 560], to: [715, 617], duration: 23, delay: -15, color: '#9d8067', size: 3.2 },
    { from: [1260, 735], to: [1400, 815], duration: 26, delay: -12, color: '#727b7a', size: 3.8 },
  ],
  'montmartre-inside': [
    { from: [1175, 910], to: [1320, 800], duration: 33, delay: -9, color: '#788473', size: 4 },
    { from: [1380, 775], to: [1360, 735], duration: 27, delay: -16, color: '#9d8067', size: 1.9 },
  ],
  'arc-inside': [
    { from: [1125, 582], to: [1310, 622], duration: 25, delay: -6, color: '#788473', size: 2.2 },
    { from: [1240, 530], to: [1360, 558], duration: 26, delay: -16, color: '#9d8067', size: 2 },
  ],
  'versailles-inside': [
    { from: [920, 850], to: [1115, 785], duration: 29, delay: -8, color: '#788473', size: 4.8 },
    { from: [1435, 802], to: [1320, 740], duration: 26, delay: -12, color: '#9d8067', size: 3.7 },
    { from: [1230, 680], to: [1200, 710], duration: 24, delay: -17, color: '#727b7a', size: 2 },
  ],
};

export function ambientMarkup(scene) {
  if (scene.kind === 'interior') {
    const visitors = INTERIOR_VISITORS[scene.id] || [];
    return `<svg class="ambient-world" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">${visitors.map(actor => movingActor(actor, 'person', `<g transform="scale(${actor.size})">${person(actor.color)}</g>`)).join('')}</svg>`;
  }
  if (['overview-living.jpg', 'city-living.jpg'].includes(scene.image)) {
    const people = walkers.map(actor => movingActor(actor, 'person', person(actor.color))).join('');
    const cars = [
      movingActor({ from: [870, 1010], to: [1171, 830], duration: 18, delay: -5 }, 'car', car('#a6afa0')),
      movingActor({ from: [1151, 854], to: [908, 1000], duration: 20, delay: -12 }, 'car', car('#c3af8f', true)),
    ].join('');
    const riverBoat = movingActor({ from: [657, 588], to: [902, 724], duration: 33, delay: -9 }, 'boat', boat());
    return `<svg class="ambient-world" viewBox="0 105 1581 890" preserveAspectRatio="none" aria-hidden="true">${riverBoat}${people}${cars}</svg>`;
  }
  if (scene.id === 'notre-dame') {
    const people = [
      { from: [915, 778], to: [1035, 851], duration: 24, delay: -9, color: '#8b8d75' },
      { from: [1110, 814], to: [1010, 875], duration: 23, delay: -17, color: '#9b876f' },
      { from: [957, 814], to: [1060, 880], duration: 25, delay: -2, color: '#758784' },
    ].map(actor => movingActor(actor, 'person', person(actor.color))).join('');
    return `<svg class="ambient-world" viewBox="0 0 1716 966" preserveAspectRatio="none" aria-hidden="true">${people}</svg>`;
  }
  const visitors = {
    inside: [
      { from: [815, 1005], to: [911, 942], duration: 21, delay: -4, color: '#8b967e', size: 2.2 },
      { from: [900, 775], to: [1000, 715], duration: 22, delay: -12, color: '#8e8678', size: 1.9 },
    ],
    towers: [
      { from: [350, 1040], to: [410, 1007], duration: 17, delay: -6, color: '#8e977e', size: 1.2 },
      { from: [775, 306], to: [813, 321], duration: 15, delay: -9, color: '#9d8973', size: 1.1 },
    ],
  }[scene.id];
  if (visitors) {
    const people = visitors.map(actor => movingActor(actor, 'person', `<g transform="scale(${actor.size})">${person(actor.color)}</g>`)).join('');
    return `<svg class="ambient-world" viewBox="0 114 1716 966" preserveAspectRatio="none" aria-hidden="true">${people}</svg>`;
  }
  return '';
}
