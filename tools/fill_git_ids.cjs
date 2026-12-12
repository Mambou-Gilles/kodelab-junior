// Fills in commit ids in Git lesson solutions.
// In a "--- solution" section, write @ID(Commit message) where a commit id is needed, e.g. git show @ID(Add zebra).
// This runs the task's setup and the solution lines before it in the pretend terminal, then writes in the real id.
// Usage: node tools/fill_git_ids.cjs src/lessons/git/*.md src/lessons/git/kids/*.md
const fs = require('fs');
global.window = {};
require('../public/gitsim.js');
for (const file of process.argv.slice(2)) {
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;
  text = text.replace(/```(try|exercise)\n([\s\S]*?)```/g, (block, kind, body) => {
    if (!body.includes('@ID(')) return block;
    const sec = {}; let name = null;
    for (const line of body.split('\n')) { const h = /^---\s*(\w+)\s*$/.exec(line); if (h) { name = h[1]; sec[name] = []; } else if (name) sec[name].push(line); }
    const sim = window.GitSim.create();
    (sec.setup || []).forEach((l) => sim.run(l, { silent: true }));
    const out = [];
    for (const line of sec.solution || []) {
      const filled = line.replace(/@ID\(([^)]+)\)/g, (_, msg) => {
        const c = sim.repo().log.find((x) => x.message === msg);
        if (!c) throw new Error(file + ': no commit "' + msg + '"');
        return c.id;
      });
      sim.run(filled);
      out.push(filled);
    }
    changed = true;
    const solStart = body.indexOf('--- solution\n') + '--- solution\n'.length;
    return '```' + kind + '\n' + body.slice(0, solStart) + out.join('\n') + '```';
  });
  if (changed) { fs.writeFileSync(file, text); console.log('filled ids in', file); }
}
