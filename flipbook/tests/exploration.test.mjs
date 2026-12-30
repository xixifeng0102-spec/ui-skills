import test from 'node:test';
import assert from 'node:assert/strict';
import { sceneFromHash, trailFor } from '../scene-data.js';
import { frameCamera, portalFor } from '../scene-world.js';
import { sceneMarkup } from '../scene-views.js';

test('selecting another building opens its own branch, without unrelated cathedral breadcrumbs', () => {
  for (const building of ['louvre', 'eiffel', 'montmartre', 'arc', 'versailles']) {
    const scene = sceneFromHash(`#${building}`);
    assert.equal(scene.id, building);
    assert.equal(scene.kind, 'closeup');
    assert.deepEqual(trailFor(building).map(item => item.id), ['paris', building]);
    assert.equal(sceneFromHash(`#${scene.parent}`).id, 'paris');
  }
});

test('the cathedral interior and tower visit retain their building hierarchy', () => {
  assert.deepEqual(trailFor('inside').map(scene => scene.id), ['paris', 'notre-dame', 'inside']);
  assert.deepEqual(trailFor('towers').map(scene => scene.id), ['paris', 'notre-dame', 'inside', 'towers']);
  assert.equal(sceneFromHash('#towers').parent, 'inside');
});

test('the Louvre can be entered from its exterior, then explored one room deeper', () => {
  const route = ['paris', 'louvre', 'louvre-inside', 'louvre-gallery'];
  assert.deepEqual(trailFor('louvre-gallery').map(scene => scene.id), route);
  for (let index = 1; index < route.length; index += 1) {
    const parent = sceneFromHash(`#${route[index - 1]}`);
    const child = sceneFromHash(`#${route[index]}`);
    assert.equal(child.parent, parent.id);
    assert.equal(portalFor(parent.id, child.id)?.id, child.id);
    assert.notEqual(child.image, parent.image, 'Entering a new space reveals a distinct illustration');
  }
  assert.equal(sceneFromHash('#louvre-inside').kind, 'interior');
  assert.equal(sceneFromHash('#louvre-gallery').kind, 'interior');
  assert.equal(portalFor('louvre-gallery', 'towers'), null);
});

for (const building of ['eiffel', 'montmartre', 'arc', 'versailles']) {
  test(`${building} opens its own interior and returns to the same building`, () => {
    const exterior = sceneFromHash(`#${building}`);
    const interior = sceneFromHash(`#${exterior.entry}`);
    assert.equal(interior.id, `${building}-inside`);
    assert.equal(interior.parent, building);
    assert.equal(portalFor(building, interior.id)?.id, interior.id);
    assert.deepEqual(trailFor(interior.id).map(scene => scene.id), ['paris', building, interior.id]);
    assert.notEqual(interior.image, exterior.image);
    const html = sceneMarkup(interior);
    assert.ok(html.includes(`data-go="${building}"`));
    assert.ok(html.includes(interior.url));
    assert.ok(html.includes(interior.title));
    assert.ok(!html.includes('Louvre') && !html.includes('Grande Galerie'), 'Shared panels must not show Louvre-specific copy');
  });
}

test('a desktop close-up keeps the building clear of the left information panel', () => {
  const frame = frameCamera({ x: .5, y: .28, scale: 2.05 },
    { width: 1000, height: 563 }, { width: 1000, height: 563, left: 0, top: 0 });
  assert.equal(frame.scale, 2.05);
  assert.ok(Math.abs(frame.x + 500 * frame.scale - 640) < .01);
  assert.ok(Math.abs(frame.y + .28 * 563 * frame.scale - 275.87) < .01);
});

test('a mobile crop centers the selected building when there is room around it', () => {
  const frame = frameCamera({ x: .65, y: .4, scale: 2 },
    { width: 360, height: 290 }, { width: 630, height: 355, left: -262.8, top: 0 }, true);
  assert.ok(Math.abs(-262.8 + frame.x + .65 * 630 * frame.scale - 180) < .01);
  assert.ok(Math.abs(frame.y + .4 * 355 * frame.scale - 142.1) < .01);
  assert.ok(Number.isFinite(frame.x) && Number.isFinite(frame.y));
});

function assertCovered(frame, viewport, plane) {
  const left = plane.left + frame.x;
  const top = plane.top + frame.y;
  assert.ok(left <= .01 && top <= .01, 'No exposed strip at the left or top');
  assert.ok(left + plane.width * frame.scale >= viewport.width - .01, 'No exposed strip at the right');
  assert.ok(top + plane.height * frame.scale >= viewport.height - .01, 'No exposed strip at the bottom');
}

test('Montmartre fills the frame both at its close-up and on the way inside', () => {
  const view = sceneFromHash('#montmartre').view;
  const portal = portalFor('montmartre', 'montmartre-inside');
  for (const mobile of [false, true]) {
    const viewport = mobile ? { width: 358, height: 288 } : { width: 1144, height: 644 };
    const plane = { width: viewport.width, height: viewport.width * 966 / 1716, left: 0, top: 0 };
    const start = frameCamera(view, viewport, plane, mobile);
    const end = frameCamera({ x: portal.focus[0], y: portal.focus[1], scale: portal.scale }, viewport, plane, mobile);
    for (const progress of [0, .25, .5, .75, 1]) {
      const frame = Object.fromEntries(['x', 'y', 'scale'].map(key => [key, start[key] + (end[key] - start[key]) * progress]));
      assertCovered(frame, viewport, plane);
    }
  }
});

test('camera coverage takes priority over centering near any edge or with a short image plane', () => {
  const viewport = { width: 360, height: 400 };
  const plane = { width: 630, height: 355, left: -262, top: 12 };
  for (const x of [.01, .99]) {
    for (const y of [.01, .99]) {
      assertCovered(frameCamera({ x, y, scale: 1.1 }, viewport, plane, true), viewport, plane);
    }
  }
});
