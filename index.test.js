const test = require('node:test');
const assert = require('node:assert');

test('applies soft shadow by default and does not mutate options', () => {
  const el = { style: {} };
  global.document = { querySelectorAll: () => [el] };
  delete require.cache[require.resolve('./index.js')];
  const { shadowking } = require('./index.js');
  const opts = { shadow_type: 'soft' };
  shadowking(opts);
  assert.match(el.style.boxShadow, /15px/);
  assert.deepStrictEqual(opts, { shadow_type: 'soft' });
});

test('hard shadow, padding and margin; works with no args', () => {
  const el = { style: {} };
  global.document = { querySelectorAll: () => [el] };
  const { shadowking } = require('./index.js');
  shadowking({ shadow_type: 'hard', padding: true, margin: true });
  assert.match(el.style.boxShadow, /0px/);
  assert.equal(el.style.padding, '1em');
  assert.equal(el.style.margin, '1em');
  assert.doesNotThrow(() => shadowking());
});
