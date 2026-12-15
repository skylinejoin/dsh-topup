import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const client = readFileSync(process.argv[2], 'utf8');
const visits = [];
let plugin;
const styleNodes = new Map();
const doc = {
  getElementById: id => styleNodes.get(id),
  createElement: () => ({ setAttribute() {} }),
  head: { appendChild: el => styleNodes.set(el.id, el) },
};
runInNewContext(client, {
  window: {
    __ModuleLoader__: { load(bundle) {
      assert.equal(bundle.id, 'dsh-topup');
      plugin = bundle.factory(name => {
        assert.equal(name, 'react');
        return { createElement: (...args) => args };
      });
    } },
    open(...args) { visits.push(args); },
  },
  document: doc,
  navigator: { language: 'zh-CN' },
});
const [tag, props, text] = plugin.TopUpAction({ wide: false });
assert.equal(tag, 'button'); assert.equal(text, '充');
assert.equal(plugin.TopUpAction({ wide: true })[2], '充值');
assert.equal(styleNodes.size, 1);
props.onClick();
let canceled = false;
props.onContextMenu({ preventDefault() { canceled = true; } });
assert(canceled);
assert.deepEqual(visits, [
  ['https://platform.deepseek.com/top_up', '_blank', 'noopener,noreferrer'],
  ['https://platform.deepseek.com/usage', '_blank', 'noopener,noreferrer'],
]);
console.log('Stub host verified rendering, style deduplication, and link contracts.');
