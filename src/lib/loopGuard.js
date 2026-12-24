import { parse } from 'acorn';

// Adds a tiny counter inside every loop so a never-ending loop gets stopped
// with "Infinite loop detected" (after 2 seconds, see __loopCheck in public/sandbox.html)
// instead of freezing the page and eating memory. The clock is only read every 1024 turns, so it costs almost nothing.
// Nothing is added on new lines, so error line numbers stay correct.
const LOOPS = new Set(['ForStatement', 'ForInStatement', 'ForOfStatement', 'WhileStatement', 'DoWhileStatement']);
const GUARD = 'if(!(++__lg&1023)||__loopStop)__loopCheck();';

export function addLoopGuards(code) {
  let ast;
  try {
    ast = parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowAwaitOutsideFunction: true });
  } catch {
    return code; // Let the browser report the syntax error in its own words.
  }
  const inserts = [];
  (function walk(node) {
    if (!node || typeof node.type !== 'string') return;
    if (LOOPS.has(node.type)) {
      const b = node.body;
      if (b.type === 'BlockStatement') inserts.push([b.start + 1, GUARD]);
      else { inserts.push([b.start, '{' + GUARD]); inserts.push([b.end, '}']); }
    }
    for (const key in node) {
      if (key === 'loc') continue;
      const v = node[key];
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v);
    }
  })(ast);
  if (!inserts.length) return code;
  inserts.sort((a, b) => b[0] - a[0]);
  let out = code;
  for (const [pos, text] of inserts) out = out.slice(0, pos) + text + out.slice(pos);
  return 'var __lg=0;' + out;
}
