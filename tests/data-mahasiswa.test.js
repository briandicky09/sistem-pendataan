const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadHelpers() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'data-mahasiswa.js'), 'utf8');
  const start = src.indexOf('function escapeHtml(');
  const end = src.indexOf('function render(');
  assert.ok(start >= 0 && end > start, 'Expected escapeHtml and colorFor in data-mahasiswa.js');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(`${src.slice(start, end)}\nthis.__exports = { escapeHtml, colorFor };`, ctx);
  return ctx.__exports;
}

const { escapeHtml, colorFor } = loadHelpers();

describe('data-mahasiswa helpers', () => {
  test('escapeHtml neutralizes HTML metacharacters', () => {
    assert.equal(escapeHtml(`<script>"a'&</script>`), '&lt;script&gt;&quot;a&#39;&amp;&lt;/script&gt;');
    assert.equal(escapeHtml(null), '');
  });

  test('colorFor maps progress thresholds to Bootstrap classes', () => {
    assert.equal(colorFor(80), 'bg-success');
    assert.equal(colorFor(60), 'bg-primary');
    assert.equal(colorFor(40), 'bg-warning');
    assert.equal(colorFor(39), 'bg-danger');
  });
});
