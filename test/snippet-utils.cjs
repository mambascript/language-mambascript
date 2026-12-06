// Expand the tab-stop/default subset used by this extension, including nested mirrors.
function expand(source) {
  let position = 0;
  const seen = {};
  function parse(nested = false) {
    let result = '';
    while (position < source.length) {
      if (nested && source[position] === '}') { position++; return result; }
      const match = source.slice(position).match(/^\$(?:\{(\d+)(:)?|(\d+))/);
      if (match) {
        position += match[0].length;
        const index = match[1] || match[3];
        let value;
        if (match[2]) value = parse(true);
        else {
          if (match[1]) {
            if (source[position++] !== '}') throw new Error('Unsupported snippet placeholder');
          }
          value = seen[index] || '';
        }
        if (!(index in seen)) seen[index] = value;
        result += value;
      } else result += source[position++];
    }
    if (nested) throw new Error('Unclosed snippet placeholder');
    return result;
  }
  return parse();
}
function contextualize(name, body) {
  let code = expand(body);
  if (['log', 'warn', 'error'].includes(name)) code += '"message"';
  if (name === 'Else if') code = 'if yes\n  1\n' + code;
  if (name === 'Key-value pair') code = 'record =\n  ' + code;
  if (name === 'Interpolated Code') code = 'text = "' + code.replace('#{}', '#{1}') + '"';
  if (name === 'Expectation') code = 'expect(1).toBe 1';
  if (name === 'Range array') code = '[[1, 2], [3, 4]]';
  if (name === 'Point array') code = '[1, 2]';
  code = code.replace(/^(\s*)# (?:body|handle|cleanup)\.\.\.$/gm, '$1nothing')
    .replace(/then # \.\.\./g, 'then nothing').replace(/otherwise # \.\.\./g, 'otherwise nothing');
  if (['Try .. Catch', 'It block', 'Before each', 'After each'].includes(name)) code = code.replace(/^(  )$/gm, '$1nothing');
  if (name === 'Share (export)') code = 'name = 1\n' + code;
  return code;
}
module.exports = {expand, contextualize};
