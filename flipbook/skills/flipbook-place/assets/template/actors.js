function person(color) {
  return `<ellipse cx="1.4" cy=".9" rx="4.5" ry="1.5" fill="#69624f" opacity=".09"/>
    <ellipse cx=".6" cy=".6" rx="2.8" ry=".7" fill="#69624f" opacity=".08"/>
    <g class="person-body" stroke="#5e594c" stroke-width=".42" stroke-linecap="round" stroke-linejoin="round">
      <g class="walking-leg leg-left">
        <path d="M-2.2-7.7H.1L-.8-3.3-2 .1-3 .1-2.5-3.8Z" fill="#696b61"/>
        <path d="M-3 .1-2.1-.3-.6.4Q-.3.9-1 1H-3.6Q-3.9.4-3 .1Z" fill="#514e44"/>
      </g>
      <g class="walking-leg leg-right">
        <path d="M.2-7.5H2.3L2.1-3.3 3.4-.1 2.3.4.6-2.8Z" fill="#7e7c6e"/>
        <path d="M2.3-.1 3.3-.3 4.5.4Q5.2 1 4.4 1.1H2.3Z" fill="#514e44"/>
      </g>
      <g class="walking-arm arm-far">
        <path d="M-2.4-16.8Q-3.5-16.4-3.8-14L-4.5-10.7-3.3-10.2-1.9-13.7Z" fill="${color}"/>
        <path d="m-4.4-10.7-.3 1.6q.4 1.1 1.2.4l.4-1.5" fill="#c7a88b"/>
      </g>
      <path d="M-1.5-18.1-3.1-16.7-2.7-12.7-3.3-7.1Q.1-5.9 3.3-7L2.9-12.5 3.1-16.5 1.3-18.1Z" fill="${color}"/>
      <path d="M-2.5-15.7-2.1-8.1M-.1-14.8.2-7.4" fill="none" stroke="#f3eddb" stroke-opacity=".36" stroke-width=".5"/>
      <path d="m1.3-15.4.4 7.5 1.4.3-.5-8.3Z" fill="#3d443c" opacity=".12" stroke="none"/>
      <path d="M-.9-19.2-.8-17.3 1-16.8 1.5-18.9" fill="#d7b99b"/>
      <path d="M-1.4-18.2-.6-16.7 1.2-16.6 2-17.8.8-18.3Z" fill="#e7d8b7"/>
      <path d="m.7-16.6 1.1 3.1 1-.3-1-3.5Z" fill="#dccba7"/>
      <path d="M-2-16.7 3-10.7" fill="none" stroke="#73624f" stroke-width=".75"/>
      <path d="M1.6-11.7q1.4-.7 3.2-.1l.1 3.9q-1.7.7-3.5-.1Z" fill="#ac8b60"/>
      <path d="m1.6-11.7 1.7 1 1.5-1" fill="none" stroke="#6e5c46" stroke-width=".35"/>
      <g class="walking-arm arm-near">
        <path d="M2.5-16.7Q3.8-16.4 3.9-14.6L3.3-12 4.4-10.2 3.4-9.5 1.7-11.7 2.2-14.1Z" fill="${color}"/>
        <path d="m4.2-10.3.7 1.2q.1 1.3-.8 1L3.4-9.5Z" fill="#d7b99b"/>
      </g>
      <path d="M-2.1-22.4q.7-2 3-1.4 2.1.5 1.9 2.5l.7 1-1 .4q-.3 1.7-1.8 1.9-1.9-.1-2.5-1.7Z" fill="#dec2a3"/>
      <path d="M-2-22.3q-.8 2 .4 3.1l.3-2.2 1.2-.5.4-1.6Z" fill="#696052" stroke="none"/>
      <path d="M-2.7-22.6q-.5-2 1.5-2.5 2.3-.4 3.8 1l-.2 1.5Z" fill="#a69b80"/>
      <path d="M-3.3-22.5q3.5-.4 6.8-.2" fill="none" stroke="#756c58" stroke-width=".8"/>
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


export function actorMarkup(actors, width, height) {
  return `<svg class="ambient-world" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${actors.map(actor => {
    const drawing = actor.kind === 'car' ? car(actor.color, actor.reverse) : actor.kind === 'boat' ? boat() : `<g transform="scale(${actor.to[0] < actor.from[0] ? -1 : 1} 1)">${person(actor.color)}</g>`;
    return movingActor(actor, actor.kind, `<g transform="scale(${actor.size})">${drawing}</g>`);
  }).join('')}</svg>`;
}
