import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, access, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

test('the skill materializes outside the repository and refuses to overwrite existing work', async () => {
  const root = await mkdtemp(join(tmpdir(), 'flipbook-skill-test-'));
  const skill = join(root, 'isolated-skill');
  const output = join(root, 'site');
  await cp(new URL('../skills/flipbook-place/', import.meta.url), skill, { recursive: true });
  execFileSync('python3', [join(skill, 'scripts/materialize.py'), '--destination', output]);
  for (const name of ['place.json', 'app.js', 'actors.js', 'camera.js', 'model.js', 'styles.css', 'motion.css', 'LICENSE', 'NOTICE.md']) await access(join(output,name));
  execFileSync(process.execPath, ['verify.mjs'], { cwd: output });
  const childEnvironment = { ...process.env };
  delete childEnvironment.NODE_TEST_CONTEXT;
  const testOutput = execFileSync(process.execPath, ['--test', 'tests/model.test.mjs', 'tests/server.test.mjs'], { cwd: output, env: childEnvironment, encoding: 'utf8' });
  assert.match(testOutput, /# tests 7|ℹ tests 7/);
  const marker = join(output, 'user-file.txt');
  await writeFile(marker,'keep my work');
  const second = spawnSync('python3', [join(skill, 'scripts/materialize.py'), '--destination', output]);
  assert.notEqual(second.status,0);
  assert.equal(await readFile(marker,'utf8'),'keep my work');
  const inside = spawnSync('python3', [join(skill, 'scripts/materialize.py'), '--destination', join(skill, 'nested-output')]);
  assert.notEqual(inside.status,0);
});
