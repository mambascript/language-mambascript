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
// contextualize only supplies syntax surrounding the editor selection.
// Example    The interpolation expansion sits inside a quoted string.
// No test may replace the words, punctuation or defaults the user inserts.
function contextualize(name, body) {
  const code = expand(body);
  if (name === 'Else if') return 'if yes\n  1\n' + code;
  if (name === 'Key-value pair') return 'record =\n  ' + code;
  if (name === 'Interpolated Code') return 'text = "' + code + '"';
  if (name === 'Share (export)') return 'name = 1\n' + code;
  return code;
}
module.exports = {expand, contextualize};
