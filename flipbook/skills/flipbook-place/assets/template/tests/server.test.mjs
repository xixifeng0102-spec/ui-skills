import test from 'node:test';
import assert from 'node:assert/strict';
import { createPreviewServer } from '../server.mjs';
test('preview serves runtime files while keeping local records and arbitrary paths private', async () => {
  const server = createPreviewServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const config = await fetch(`${base}/place.json`);
    assert.equal(config.status,200);
    assert.ok(config.headers.get('content-type').includes('application/json'));
    assert.equal((await fetch(`${base}/model.js`)).status,200);
    assert.equal((await fetch(`${base}/LICENSE`)).status,404);
    assert.equal((await fetch(`${base}/research.md`)).status,404);
    assert.equal((await fetch(`${base}/%2e%2e%2fsecret`)).status,404);
    assert.equal((await fetch(`${base}/`,{method:'POST'})).status,405);
  } finally { await new Promise(resolve=>server.close(resolve)); }
});
