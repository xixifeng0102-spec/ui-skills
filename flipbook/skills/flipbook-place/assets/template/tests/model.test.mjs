import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validatePlace, sceneFromHash, trailFor, escapeHTML } from '../model.js';
import { frameCamera } from '../camera.js';

const example = JSON.parse(await readFile(new URL('../place.json', import.meta.url), 'utf8'));
// Negative cases use their own fixture so a user may shorten/reorder the real journey.
const polygon = [[.1,.1],[.9,.1],[.9,.9]];
const fixture = { id:'fixture', lang:'en', title:'Fixture', root:'start', worlds:{
  exterior:{ image:'assets/scenes/exterior.jpg',width:1000,height:600,alt:'Exterior' },
  interior:{ image:'assets/scenes/interior.jpg',width:1000,height:600,alt:'Interior' },
}, scenes:[
  {id:'start',kind:'overview',parent:null,world:'exterior',label:'Start',title:'Start',portals:[{target:'inside',label:'Enter',focus:[.5,.5],marker:[.5,.5],scale:2,polygon}]},
  {id:'inside',kind:'interior',parent:'start',world:'interior',label:'Inside',title:'Inside',portals:[]},
] };
test('all configured scenes have reachable entries and correct parent trails', () => {
  assert.deepEqual(validatePlace(example), []);
  for (const scene of example.scenes) {
    assert.equal(sceneFromHash(example, `#${scene.id}`).id, scene.id);
    const trail = trailFor(example, scene.id);
    assert.equal(trail[0].id, example.root);
    assert.equal(trail.at(-1).id, scene.id);
    assert.equal(trail.at(-2)?.id || null, scene.parent);
  }
  for (const bad of ['#missing', '#%ZZ', '#<script>', '']) assert.equal(sceneFromHash(example, bad).id, example.root);
});

test('a different place can replace all scene and world IDs without renderer changes', () => {
  const place = structuredClone(example);
  place.id = 'alternate-fixture'; place.title = '另一处测试地点';
  const sceneIDs = new Map(place.scenes.map((s,i) => [s.id, `stop-${i}`]));
  const worldIDs = new Map(Object.keys(place.worlds).map((id,i) => [id, `art-${i}`]));
  place.root = sceneIDs.get(place.root);
  place.worlds = Object.fromEntries(Object.entries(place.worlds).map(([id,world]) => [worldIDs.get(id),world]));
  for (const scene of place.scenes) {
    scene.id = sceneIDs.get(scene.id);
    scene.parent = scene.parent ? sceneIDs.get(scene.parent) : null;
    scene.world = worldIDs.get(scene.world);
    for (const portal of scene.portals || []) portal.target = sceneIDs.get(portal.target);
  }
  assert.deepEqual(validatePlace(place), []);
  assert.equal(trailFor(place, place.scenes.at(-1).id)[0].id, place.root);
});

test('broken branches, parent cycles and fake interior zooms are rejected', () => {
  const nonRoot = fixture.scenes.findIndex(scene => scene.parent);
  const interior = fixture.scenes.findIndex(scene => scene.kind === 'interior');
  let bad = structuredClone(fixture);
  bad.scenes[nonRoot].parent = bad.scenes[nonRoot].id;
  assert.ok(validatePlace(bad).some(error => error.includes('cycle')));
  bad = structuredClone(fixture);
  bad.scenes[nonRoot].parent = 'absent';
  assert.ok(validatePlace(bad).some(error => error.includes('parent')));
  if (interior >= 0) {
    bad = structuredClone(fixture);
    bad.scenes[interior].world = bad.scenes.find(s => s.id === bad.scenes[interior].parent).world;
    assert.ok(validatePlace(bad).some(error => error.includes('distinct illustration')));
  }
});

test('invalid asset paths, links and hotspot coordinates are rejected', () => {
  const bad = structuredClone(fixture);
  Object.values(bad.worlds)[0].image = '../../private.jpg';
  bad.scenes[0].url = 'javascript:alert(1)';
  bad.scenes[0].portals[0].marker = [2, -1];
  const errors = validatePlace(bad);
  assert.ok(errors.some(error => error.includes('local scene image')));
  assert.ok(errors.some(error => error.includes('HTTPS')));
  assert.ok(errors.some(error => error.includes('portal')));
  assert.equal(escapeHTML('<img onerror="x">&'), '&lt;img onerror=&quot;x&quot;&gt;&amp;');
});

function covered(frame, viewport, plane) {
  assert.ok(plane.left + frame.x <= .001);
  assert.ok(plane.top + frame.y <= .001);
  assert.ok(plane.left + frame.x + plane.width * frame.scale >= viewport.width - .001);
  assert.ok(plane.top + frame.y + plane.height * frame.scale >= viewport.height - .001);
}

test('Montmartre regression: an edge landmark cannot expose the image boundary', () => {
  for (const width of [320,390,768,1144]) {
    const viewport = { width, height: width <= 768 ? width / 1.12 : width * 941 / 1672 };
    const plane = { width, height: width * 941 / 1672, left: 0, top: 0 };
    const start = frameCamera({x:.925,y:.37,scale:1.85}, viewport, plane, width<=768);
    const end = frameCamera({x:.925,y:.45,scale:3}, viewport, plane, width<=768);
    for (const t of [0,.25,.5,.75,1]) covered(Object.fromEntries(['x','y','scale'].map(k=>[k,start[k]+(end[k]-start[k])*t])),viewport,plane);
    for(const x of [.01,.99]) for(const y of [.01,.99]) covered(frameCamera({x,y,scale:.7},viewport,plane,true),viewport,plane);
  }
});

test('ordinary framing keeps the selected building beside the desktop copy', () => {
  const viewport = {width:1000,height:563};
  const frame = frameCamera({x:.5,y:.28,scale:2.05},viewport,{...viewport,left:0,top:0});
  assert.ok(Math.abs(frame.x + 500 * frame.scale - 640)<.01);
});
