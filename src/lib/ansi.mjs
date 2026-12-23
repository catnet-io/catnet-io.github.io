const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Applies one SGR sequence, such as `1;38;2;102;252;241`, to the current style. */
function applyCodes(style, sequence) {
  const codes = sequence.split(';').map(Number);
  const next = { ...style };
  while (codes.length > 0) {
    const code = codes.shift();
    if (code === 0) {
      for (const property of Object.keys(next)) delete next[property];
    } else if (code === 1) next['font-weight'] = 700;
    else if (code === 22) delete next['font-weight'];
    else if (code === 39) delete next.color;
    else if (code === 49) delete next.background;
    else if ((code === 38 || code === 48) && codes.shift() === 2) {
      next[code === 38 ? 'color' : 'background'] = `rgb(${codes.splice(0, 3).join(',')})`;
    }
  }
  return next;
}

/** Converts terminal output with 24-bit colors into HTML. Text is escaped. */
export function ansiToHtml(input) {
  let style = {};
  let html = '';
  for (const [index, part] of input.split(/\x1b\[([\d;]*)m/).entries()) {
    if (index % 2 === 1) {
      style = applyCodes(style, part);
    } else if (part) {
      const css = Object.entries(style).map(([property, value]) => `${property}:${value}`).join(';');
      html += css ? `<span style="${css}">${escapeHtml(part)}</span>` : escapeHtml(part);
    }
  }
  return html;
}
