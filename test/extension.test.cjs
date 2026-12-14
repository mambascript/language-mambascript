const {test, before} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const textmate = require('vscode-textmate');
const oniguruma = require('vscode-oniguruma');
const {expand} = require('./snippet-utils.cjs');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
let grammar;
before(async () => {
  const bytes = fs.readFileSync(require.resolve('vscode-oniguruma/release/onig.wasm'));
  await oniguruma.loadWASM(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  const registry = new textmate.Registry({
    onigLib: Promise.resolve({createOnigScanner: patterns => new oniguruma.OnigScanner(patterns), createOnigString: text => new oniguruma.OnigString(text)}),
    loadGrammar: async scope => scope === 'source.mamba' ? read('syntaxes/mamba.tmLanguage.json') : null
  });
  grammar = await registry.loadGrammar('source.mamba');
});
function scopes(line, word) {
  const at = line.indexOf(word);
  assert.ok(at >= 0);
  return grammar.tokenizeLine(line).tokens.find(token => token.startIndex <= at && token.endIndex > at).scopes;
}
function has(line, word, scope) { assert.ok(scopes(line, word).includes(scope), `${word}: ${scopes(line, word).join(', ')}`); }
test('manifest contributes existing declarative assets and the 2.0 release', () => {
  const manifest = read('package.json');
  assert.equal(manifest.version, '2.0.2');
  assert.equal(manifest.publisher, 'arthurbernierjr');
  assert.equal(manifest.main, './dist/extension.js');
  assert.equal(manifest.contributes.languages[0].id, 'mamba');
  for (const file of [manifest.contributes.languages[0].configuration, manifest.contributes.grammars[0].path, manifest.contributes.snippets[0].path]) assert.ok(fs.existsSync(path.join(root, file)));
});
test('all 60 snippets are registered directly and nested tab stops expand', () => {
  const snippets = read('snippets/language-mambascript.json');
  assert.equal(Object.keys(snippets).length, 60);
  for (const [name, snippet] of Object.entries(snippets)) {
    assert.equal(typeof snippet.prefix, 'string', name);
    assert.equal(typeof snippet.body, 'string', name);
    assert.doesNotMatch(expand(snippet.body), /\$\{\d/, name);
  }
  assert.equal(expand(snippets.require.body), 'grab fs from "node:fs"');
  assert.match(expand(snippets.Class.body), /^blueprint ClassName inheritsFrom Ancestor/);
});
test('2.0 control words receive keyword scopes', () => {
  for (const word of ['forEvery','attempt','onFail','regardless','otherwise','keepGoing','bail','consider','panic','grab','from','share']) has(`${word} value`, word, 'keyword.control.mamba');
});
test('2.0 operators and values receive scopes', () => {
  for (const word of ['waitForIt','waitForAll','exists','orElse','areYouA','thanos','has','isnt','aint']) has(`value ${word} other`, word, 'keyword.operator.mamba');
  has('yes', 'yes', 'constant.language.boolean.true.mamba');
  has('no', 'no', 'constant.language.boolean.false.mamba');
  for (const word of ['nothing','missing']) has(word, word, 'constant.language.null.mamba');
});
test('blueprint inheritance and construction recognize native words', () => {
  has('blueprint Child inheritsFrom Parent', 'blueprint', 'storage.type.class.mamba');
  has('blueprint Child inheritsFrom Parent', 'inheritsFrom', 'keyword.control.inheritance.mamba');
  has('value = make Child 1', 'make', 'keyword.operator.new.mamba');
  has('blueprint inheritsFrom Parent', 'inheritsFrom', 'keyword.control.inheritance.mamba');
  has('blueprint Child implements Shape', 'implements', 'keyword.control.inheritance.mamba');
});
test('builtins and types are scoped without coloring ordinary property names', () => {
  for (const word of ['present','complain','_']) has(`${word} value`, word, 'support.function.mamba');
  for (const word of ['Any','Int','Float','Void','Null','Undefined']) has(`value :: ${word}`, word, 'support.type.mamba');
  assert.ok(!scopes('record.present', 'present').includes('support.function.mamba'));
  assert.ok(!scopes('present: 1', 'present').includes('support.function.mamba'));
});
test('type annotations and library helpers stay distinct from fields and prose', () => {
  has('double = (n :: Int) -> n * 2', 'Int', 'support.type.mamba');
  has('names :: String[] = []', 'String', 'support.type.mamba');
  has('names :: String[] = []', '::', 'punctuation.separator.type.mamba');
  for (const word of ['map','groupBy','countBy','sortBy','cloneDeep','find','filter','some','every','reduce'])
    has('present _.' + word + ' items, rule', word, 'support.function.stdlib.mamba');
  for (const line of ['data._.map', 'not_.map', '"_.map"', '# _.map'])
    assert.ok(!scopes(line, 'map').includes('support.function.stdlib.mamba'), line);
  for (const word of ['share','missing']) {
    has(word + ' = 1', word, 'invalid.illegal.binding.mamba');
    assert.ok(!scopes('record.' + word + ' = 1', word).includes('invalid.illegal.binding.mamba'));
  }
});
test('strings and comments protect keyword data; interpolation re-enters code', () => {
  assert.ok(scopes('"attempt otherwise"', 'attempt').some(scope => scope.startsWith('string.')));
  assert.ok(scopes('# attempt otherwise', 'attempt').some(scope => scope.startsWith('comment.')));
  has('"result #{yes}"', 'yes', 'constant.language.boolean.true.mamba');
});
test('indentation and folding patterns are JavaScript regexes and handle native blocks', () => {
  const config = read('language-configuration.json');
  const increase = new RegExp(config.indentationRules.increaseIndentPattern);
  const decrease = new RegExp(config.indentationRules.decreaseIndentPattern);
  new RegExp(config.wordPattern);
  for (const line of ['attempt','onFail err','regardless','otherwise','consider value','forEvery item in items','blueprint Child','f = ->','record =','record = # fields']) assert.ok(increase.test(line), line);
  for (const line of ['if yes then 1','present 1','value = "attempt"','printFood food forEvery food in foods when food isnt "tea"','value ==','line = "x="']) assert.ok(!increase.test(line), line);
  for (const line of ['onFail err','otherwise','regardless','}']) assert.ok(decrease.test(line), line);
  assert.ok(new RegExp(config.folding.markers.start).test('# region example'));
  assert.ok(new RegExp(config.folding.markers.end).test('# endregion'));
});
