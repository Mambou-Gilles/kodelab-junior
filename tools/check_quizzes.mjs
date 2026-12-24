// Checks the practice questions in every lesson file:
//  - each question has a kind, a question, one right answer and at least one wrong one, all different
//  - "output" questions in the JavaScript course: runs the code and compares what it prints with the right answer
//    (write several printed lines as `a` then `b`)
//  - lists lesson parts with nothing to practise
// Usage: node tools/check_quizzes.mjs [--quiet]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { parseLesson, splitParts } from '../src/lib/lessonParser.js';

const quiet = process.argv.includes('--quiet');
const dirs = { js: 'src/lessons', html: 'src/lessons/html', css: 'src/lessons/css', git: 'src/lessons/git', a11y: 'src/lessons/a11y' };
let problems = 0, questions = 0, empty = 0, ran = 0;
const strip = (s) => s.trim().replace(/^`|`$/g, '');
const say = (msg) => { problems++; console.log('  !!', msg); };

function run(code) {
  const lines = [];
  // Same format as the site's console (public/sandbox.html): ["a", "b"], { name: "Ana", age: 9 }.
  const fmt = (v, depth = 0, top = false) => {
    if (typeof v === 'string') return top ? v : JSON.stringify(v);
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v !== 'object') return String(v);
    if (Array.isArray(v)) return '[' + v.map((x) => fmt(x, depth + 1)).join(', ') + ']';
    const keys = Object.keys(v);
    return keys.length ? '{ ' + keys.map((k) => k + ': ' + fmt(v[k], depth + 1)).join(', ') + ' }' : '{}';
  };
  const show = (v) => fmt(v, 0, true);
  const consoleObj = { log: (...a) => lines.push(a.map(show).join(' ')) };
  // Timers run after the main code, shortest wait first (like the browser for simple examples).
  const timers = [];
  const setTimeout = (fn, ms = 0) => { timers.push({ fn, ms: Number(ms) || 0, n: timers.length }); return timers.length; };
  vm.runInNewContext(code, { console: consoleObj, Math, setTimeout }, { timeout: 1000 });
  timers.sort((a, b) => a.ms - b.ms || a.n - b.n).forEach((t) => t.fn());
  return lines;
}

for (const [course, dir] of Object.entries(dirs)) {
  for (const sub of ['', 'kids']) {
    const d = path.join(dir, sub);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.md')).sort()) {
      const name = `${course}/${sub ? 'kids/' : ''}${f.replace('.md', '')}`;
      const { blocks } = parseLesson(fs.readFileSync(path.join(d, f), 'utf8'));
      const parts = splitParts(blocks);
      parts.forEach((p, i) => {
        if (!p.quizzes.length && !p.tasks.length) { empty++; if (!quiet) console.log(`  -- ${name} lesson ${i + 1} "${p.title}" has nothing to practise`); }
        for (const q of p.quizzes) {
          questions++;
          const where = `${name} "${p.title}": ${q.question.slice(0, 50)}`;
          if (!['choice', 'output', 'fill'].includes(q.kind)) say(`${where}: unknown kind "${q.kind}"`);
          if (!q.question || !q.right || !q.wrong.length) say(`${where}: needs a question, a right answer and a wrong one`);
          const all = [q.right, ...q.wrong].map((x) => x.trim());
          if (new Set(all).size !== all.length) say(`${where}: two answers are the same`);
          if (q.kind === 'fill' && !q.code.includes('___')) say(`${where}: fill question needs ___ in its code`);
          if (q.kind === 'output' && course === 'js' && !q.codeLang) {
            let got;
            try { got = run(q.code); } catch (e) { say(`${where}: code fails: ${e.message}`); continue; }
            ran++;
            const want = q.right.split(/ then /).map(strip);
            if (JSON.stringify(got) !== JSON.stringify(want)) say(`${where}: prints ${JSON.stringify(got)}, answer says ${JSON.stringify(want)}`);
            for (const w of q.wrong) if (JSON.stringify(w.split(/ then /).map(strip)) === JSON.stringify(got)) say(`${where}: a wrong answer is also right: ${w}`);
          }
        }
      });
    }
  }
}
console.log(`${questions} questions, ${ran} outputs checked by running, ${empty} lesson parts with nothing to practise, ${problems} problems`);
process.exit(problems ? 1 : 0);
