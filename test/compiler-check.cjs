const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {contextualize, expand} = require('./snippet-utils.cjs');
const root = path.resolve(__dirname, '..');
let compiler;
for (const candidate of [process.env.MAMBA_COMPILER, 'mambascript', '../../mambascript/lib/module'].filter(Boolean)) {
  try { compiler = require(candidate); break; } catch (error) { if (error.code !== 'MODULE_NOT_FOUND') throw error; }
}
if (!compiler) throw new Error('Install MambaScript or set MAMBA_COMPILER to its module entry.');
function check(code, label) {
  const output = ['fast', 'peg'].map(parser => compiler.cs2js(code, {parser, bare:true, optimise:true, typeCheck:'error'}));
  assert.equal(output[0], output[1], `${label}: parser output differs`);
}
const snippets = JSON.parse(fs.readFileSync(path.join(root, 'snippets/language-mambascript.json')));
// Check the actual expansion even for fragments requiring an enclosing statement.
// Example    A range with missing points must fail instead of using test-only numbers.
for (const [name, snippet] of Object.entries(snippets)) {
  const literal = expand(snippet.body);
  const source = contextualize(name, snippet.body);
  assert.ok(literal.trim() && source.includes(literal), name);
  check(source, name);
}
let examples = 0;
for (const match of fs.readFileSync(path.join(root, 'README.md'), 'utf8').matchAll(/^```mamba\n([\s\S]*?)^```/gm)) { check(match[1], 'README'); examples++; }
console.log(`${Object.keys(snippets).length} contextual snippet expansions and ${examples} README examples: strict fast/PEG parity passed.`);
compiler.register();
require('./recipes.mamba')(compiler);
