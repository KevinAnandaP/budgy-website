import assert from 'node:assert/strict';
import { FEATURE_MODULES } from '../src/data/budgyContent.ts';
import {
  getModulePath,
  isPlainLeftClick,
  resolveModuleFromPath
} from '../src/utils/moduleRoute.ts';

for (const mod of FEATURE_MODULES) {
  const path = getModulePath(mod.id);
  assert.equal(resolveModuleFromPath(path)?.id, mod.id);
  assert.equal(resolveModuleFromPath(`${path}/`)?.id, mod.id);
}

assert.equal(resolveModuleFromPath('/'), null);
assert.equal(resolveModuleFromPath('/modules'), null);
assert.equal(resolveModuleFromPath('/modules/'), null);
assert.equal(resolveModuleFromPath('/modules/does-not-exist'), null);
assert.equal(resolveModuleFromPath('/modules/multi-wallet/extra'), null);
assert.equal(resolveModuleFromPath('/modules/%E0%A4%A'), null);

assert.equal(
  isPlainLeftClick({ button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }),
  true
);
assert.equal(
  isPlainLeftClick({ button: 1, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }),
  false
);
assert.equal(
  isPlainLeftClick({ button: 0, metaKey: true, ctrlKey: false, shiftKey: false, altKey: false }),
  false
);

console.log(`check-routes passed (${FEATURE_MODULES.length} module routes verified)`);
