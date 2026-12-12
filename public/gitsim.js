// A pretend terminal with a pretend Git, for the Git & GitHub course.
// It runs entirely in the browser: a tiny file system, local repositories and a pretend GitHub.
// Nothing touches the learner's real computer.
//
//   const sim = GitSim.create();
//   sim.run('git init')  -> { prompt: '~/my-site $', lines: [{ text, level }] }
//
// Setup-only commands (start with @, used by lesson authors in "--- setup"):
//   @noconfig                                   forget user.name / user.email
//   @github owner/name [empty]                  make a repository on the pretend GitHub
//   @teammate owner/name file "content" "msg"   someone else pushes a commit to GitHub
//   @fork owner/name you                        make you/name, a fork (copy) of owner/name
//   @pages owner/name                           GitHub Pages is on: pushes to main print the site address
(function () {
  const VERSION = 'git version 2.47.0';
  const GIT_COMMANDS = ['init', 'status', 'add', 'commit', 'log', 'diff', 'restore', 'revert', 'branch', 'switch', 'checkout',
    'merge', 'remote', 'push', 'pull', 'clone', 'config', 'help', 'show', 'rm', 'fetch'];

  // ---------- small helpers ----------
  function hash(s) {
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < s.length; i++) {
      h1 = Math.imul(h1 ^ s.charCodeAt(i), 16777619) >>> 0;
      h2 = Math.imul(h2 + s.charCodeAt(i), 2246822519) >>> 0;
    }
    return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).slice(0, 7);
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const keys = (o) => Object.keys(o).sort();
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }

  // Split a command line into words, keeping "quoted text" together.
  function words(line) {
    if (/[“”‘’]/.test(line)) return { error: 'Your command has curly quotes “ ” in it. Type straight quotes " " instead.' };
    const out = [];
    let cur = '', q = null, any = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) { if (c === q) q = null; else cur += c; continue; }
      if (c === '"' || c === "'") { q = c; any = true; continue; }
      if (c === ' ' || c === '\t') { if (cur || any) out.push(cur); cur = ''; any = false; continue; }
      if (c === '>' ) {
        if (cur || any) out.push(cur);
        cur = ''; any = false;
        if (line[i + 1] === '>') { out.push('>>'); i++; } else out.push('>');
        continue;
      }
      cur += c;
    }
    if (q) return { error: 'A quote is missing: every " needs a closing ".' };
    if (cur || any) out.push(cur);
    return { words: out };
  }

  // Line-by-line difference (longest common subsequence), for git diff.
  function lineDiff(a, b) {
    const A = a === null ? [] : a.split('\n'), B = b === null ? [] : b.split('\n');
    const n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && A[i] === B[j]) { out.push({ t: ' ', s: A[i] }); i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push({ t: '+', s: B[j] }); j++; }
      else { out.push({ t: '-', s: A[i] }); i++; }
    }
    return out;
  }

  function globToRegex(p) {
    return new RegExp('^' + p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]') + '$');
  }

  // ---------- the pretend GitHub ----------
  function normUrl(url) {
    const m = /^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(url || '');
    return m ? 'https://github.com/' + m[1] + '/' + m[2] + '.git' : null;
  }

  function create() {
    const fs = { dirs: new Set(['~']), files: {} };
    let cwd = '~';
    const repos = {};       // folder -> repository
    const github = {};      // url -> { branches: { name: id }, commits: {} }
    let config = { 'user.name': 'Sam', 'user.email': 'sam@example.com' };
    const ran = [];
    let lastRepoDir = null;
    let seq = 0;

    // ----- file system -----
    function resolve(p) {
      if (!p || p === '.') return cwd;
      let parts = p.startsWith('~') ? ['~'] : cwd.split('/');
      for (const seg of p.replace(/^~\/?/, '').split('/')) {
        if (!seg || seg === '.') continue;
        if (seg === '..') { if (parts.length > 1) parts.pop(); } else parts.push(seg);
      }
      return parts.join('/');
    }
    const parentOf = (p) => p.split('/').slice(0, -1).join('/') || '~';
    const isDir = (p) => fs.dirs.has(p);
    const isFile = (p) => Object.prototype.hasOwnProperty.call(fs.files, p);
    function writeFile(p, text) { fs.files[p] = text; }

    // ----- repositories -----
    function repoAt(dir) {
      let d = dir;
      while (true) {
        if (repos[d]) return repos[d];
        if (d === '~') return null;
        d = parentOf(d);
      }
    }
    function newRepo(dir) {
      return { dir, head: 'main', branches: {}, commits: {}, index: {}, remotes: {}, upstream: {}, merging: null };
    }
    const headId = (r) => r.branches[r.head] || null;
    const treeOf = (r, id) => (id ? r.commits[id].tree : {});
    const rel = (r, p) => p.slice(r.dir.length + 1);
    function ignoredBy(r) {
      const gi = fs.files[r.dir + '/.gitignore'];
      const pats = (gi || '').split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
      return (path) => pats.some((p) => {
        if (p.endsWith('/')) { const d = p.slice(0, -1).replace(/^\//, ''); return path === d || path.startsWith(d + '/') || path.includes('/' + d + '/'); }
        const re = globToRegex(p.replace(/^\//, ''));
        return p.includes('/') ? re.test(path) : path.split('/').some((seg) => re.test(seg));
      });
    }
    function workTree(r) {
      const out = {};
      for (const p of Object.keys(fs.files)) if (p.startsWith(r.dir + '/')) {
        const rp = rel(r, p);
        // files inside another repository below this one are not ours
        if (Object.keys(repos).some((d) => d !== r.dir && d.startsWith(r.dir + '/') && p.startsWith(d + '/'))) continue;
        out[rp] = fs.files[p];
      }
      return out;
    }
    function statusOf(r) {
      const head = treeOf(r, headId(r)), idx = r.index, work = workTree(r), ign = ignoredBy(r);
      const staged = [], changed = [], untracked = [];
      for (const p of keys({ ...head, ...idx })) {
        if (head[p] === undefined && idx[p] !== undefined) staged.push({ p, kind: 'new file' });
        else if (head[p] !== undefined && idx[p] === undefined) staged.push({ p, kind: 'deleted' });
        else if (head[p] !== idx[p]) staged.push({ p, kind: 'modified' });
      }
      for (const p of keys(idx)) {
        if (work[p] === undefined) changed.push({ p, kind: 'deleted' });
        else if (work[p] !== idx[p]) changed.push({ p, kind: 'modified' });
      }
      for (const p of keys(work)) if (idx[p] === undefined && !ign(p)) untracked.push(p);
      return { staged, changed, untracked };
    }
    function makeCommit(r, message, tree, parents) {
      const id = hash(message + '|' + parents.join(',') + '|' + JSON.stringify(tree) + '|' + Object.keys(r.commits).length);
      r.commits[id] = { id, seq: ++seq, message, tree: { ...tree }, parents, author: (config['user.name'] || 'You') + ' <' + (config['user.email'] || 'you@example.com') + '>' };
      return id;
    }
    function ancestors(commits, id) {
      const seen = new Set(), stack = id ? [id] : [];
      while (stack.length) { const c = stack.pop(); if (!c || seen.has(c)) continue; seen.add(c); stack.push(...(commits[c]?.parents || [])); }
      return seen;
    }
    function history(commits, id) {
      // newest first, following first parents and merged branches
      const seen = new Set(), out = [];
      let frontier = id ? [id] : [];
      while (frontier.length) {
        frontier.sort((a, b) => order(commits, b) - order(commits, a));
        const c = frontier.shift();
        if (seen.has(c)) continue;
        seen.add(c); out.push(commits[c]);
        frontier.push(...commits[c].parents);
      }
      return out;
    }
    const order = (commits, id) => commits[id].seq;
    function mergeBase(commits, a, b) {
      const A = ancestors(commits, a);
      return history(commits, b).find((c) => A.has(c.id))?.id || null;
    }
    function setWorkFromTree(r, oldTree, newTree) {
      for (const p of Object.keys(oldTree)) if (newTree[p] === undefined) delete fs.files[r.dir + '/' + p];
      for (const [p, t] of Object.entries(newTree)) {
        let d = parentOf(r.dir + '/' + p);
        while (d !== r.dir && d.startsWith(r.dir)) { fs.dirs.add(d); d = parentOf(d); }
        fs.files[r.dir + '/' + p] = t;
      }
    }
    function findCommit(r, ref) {
      if (!ref || ref === 'HEAD') return headId(r);
      if (/^HEAD~(\d+)$/.test(ref)) { let id = headId(r); for (let k = +ref.slice(5); k > 0 && id; k--) id = r.commits[id].parents[0]; return id; }
      if (r.branches[ref] !== undefined) return r.branches[ref];
      const hits = Object.keys(r.commits).filter((id) => id.startsWith(ref));
      return hits.length === 1 ? hits[0] : null;
    }
    function decorations(r, id) {
      const d = [];
      for (const [b, c] of Object.entries(r.branches)) if (c === id) d.push(b === r.head ? 'HEAD -> ' + b : b);
      for (const [rn, url] of Object.entries(r.remotes)) { const gh = github[url]; if (gh && r.remoteSeen?.[rn]) for (const [b, c] of Object.entries(r.remoteSeen[rn])) if (c === id) d.push(rn + '/' + b); }
      d.sort((a, b) => (b.startsWith('HEAD') ? 1 : 0) - (a.startsWith('HEAD') ? 1 : 0));
      return d.length ? ' (' + d.join(', ') + ')' : '';
    }

    // ----- output -----
    let lines = [];
    const out = (text) => lines.push({ text: String(text), level: 'out' });
    const err = (text) => lines.push({ text: String(text), level: 'gerr' });
    const good = (text) => lines.push({ text: String(text), level: 'good' });
    function prompt() {
      const r = repoAt(cwd);
      return cwd + (r ? ' (' + (r.merging ? r.head + '|MERGING' : r.head) + ')' : '') + ' $';
    }

    // ---------- shell commands ----------
    const shell = {
      pwd() { out(cwd.replace(/^~/, '/home/you')); },
      mkdir(a) {
        const names = a.filter((x) => x !== '-p');
        if (!names.length) return err('mkdir: tell it a folder name, like: mkdir my-site');
        for (const n of names) {
          const p = resolve(n);
          if (isDir(p) || isFile(p)) { err("mkdir: cannot create directory '" + n + "': File exists"); continue; }
          if (!isDir(parentOf(p))) {
            if (!a.includes('-p')) { err("mkdir: cannot create directory '" + n + "': No such file or directory"); continue; }
            let d = parentOf(p); const make = []; while (!isDir(d)) { make.push(d); d = parentOf(d); } make.forEach((x) => fs.dirs.add(x));
          }
          fs.dirs.add(p);
        }
      },
      cd(a) {
        const p = resolve(a[0] || '~');
        if (!isDir(p)) return err('cd: ' + (a[0] || '') + ': No such file or directory');
        cwd = p;
      },
      ls(a) {
        const all = a.includes('-a') || a.includes('-la') || a.includes('-al');
        const target = resolve(a.find((x) => !x.startsWith('-')) || '.');
        if (isFile(target)) return out(target.split('/').pop());
        if (!isDir(target)) return err("ls: cannot access '" + a.find((x) => !x.startsWith('-')) + "': No such file or directory");
        const kids = new Set();
        for (const d of fs.dirs) if (parentOf(d) === target && d !== target) kids.add(d.split('/').pop() + '/');
        for (const f of Object.keys(fs.files)) if (parentOf(f) === target) kids.add(f.split('/').pop());
        if (all && repos[target]) kids.add('.git/');
        const list = [...kids].filter((n) => all || !n.startsWith('.')).sort();
        if (list.length) out(list.join('  '));
      },
      touch(a) {
        if (!a.length) return err('touch: tell it a file name, like: touch index.html');
        for (const n of a) { const p = resolve(n); if (!isDir(parentOf(p))) { err("touch: cannot touch '" + n + "': No such file or directory"); continue; } if (!isFile(p)) writeFile(p, ''); }
      },
      cat(a) {
        if (!a.length) return err('cat: tell it a file name, like: cat index.html');
        for (const n of a) { const p = resolve(n); if (isFile(p)) { if (fs.files[p] !== '') fs.files[p].split('\n').forEach(out); } else err('cat: ' + n + ': No such file or directory'); }
      },
      rm(a) {
        const rec = a.some((x) => /^-r?f?r/.test(x));
        for (const n of a.filter((x) => !x.startsWith('-'))) {
          const p = resolve(n);
          if (isFile(p)) delete fs.files[p];
          else if (isDir(p)) {
            if (!rec) { err("rm: cannot remove '" + n + "': Is a directory (use rm -r)"); continue; }
            for (const d of [...fs.dirs]) if (d === p || d.startsWith(p + '/')) fs.dirs.delete(d);
            for (const f of Object.keys(fs.files)) if (f.startsWith(p + '/')) delete fs.files[f];
            for (const d of Object.keys(repos)) if (d === p || d.startsWith(p + '/')) delete repos[d];
          } else err("rm: cannot remove '" + n + "': No such file or directory");
        }
      },
      echo(a) {
        const i = a.findIndex((x) => x === '>' || x === '>>');
        if (i === -1) return out(a.join(' '));
        const text = a.slice(0, i).join(' ');
        const name = a[i + 1];
        if (!name) return err('echo: write a file name after ' + a[i]);
        const p = resolve(name);
        if (isDir(p)) return err('bash: ' + name + ': Is a directory');
        if (!isDir(parentOf(p))) return err('bash: ' + name + ': No such file or directory');
        if (a[i] === '>>' && isFile(p) && fs.files[p] !== '') writeFile(p, fs.files[p] + '\n' + text);
        else writeFile(p, text);
      },
      mv(a) {
        const [from, to] = a;
        if (!from || !to) return err('mv: say what to move and where, like: mv home.html index.html');
        const src = resolve(from);
        if (!isFile(src)) return err("mv: cannot stat '" + from + "': No such file or directory");
        let dest = resolve(to);
        if (isDir(dest)) dest = dest + '/' + src.split('/').pop();
        if (!isDir(parentOf(dest))) return err("mv: cannot move '" + from + "' to '" + to + "': No such file or directory");
        fs.files[dest] = fs.files[src];
        delete fs.files[src];
      },
      clear() {},
      code() { out('(VS Code would open this folder here.)'); },
    };

    // ---------- git commands ----------
    function needRepo() {
      const r = repoAt(cwd);
      if (!r) err('fatal: not a git repository (or any of the parent directories): .git\n' +
        '(You are not inside a repository. Use cd to go into your project folder, or git init to make one.)');
      return r;
    }
    function needName() {
      if (config['user.name'] && config['user.email']) return true;
      err('Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"\n\nto set your account\'s default identity.');
      return false;
    }

    const git = {
      '--version'() { out(VERSION); },
      version() { out(VERSION); },
      help() {
        out('These are common Git commands:');
        [['init', 'Make a folder into a repository'], ['status', 'See what has changed'], ['add', 'Put changes in the box (staging area)'],
          ['commit', 'Save a snapshot with a message'], ['log', 'See the history'], ['diff', 'See exactly what changed'],
          ['restore', 'Undo changes to a file'], ['branch', 'List or make branches'], ['switch', 'Move to another branch'],
          ['merge', 'Join a branch into this one'], ['remote', 'Connect to GitHub'], ['push', 'Send commits to GitHub'],
          ['pull', 'Get new commits from GitHub'], ['clone', 'Copy a repository from GitHub']].forEach(([c, d]) => out('   ' + c.padEnd(9) + d));
      },
      config(a) {
        const args = a.filter((x) => x !== '--global');
        if (args[0] === '--list' || args[0] === '-l') { Object.entries(config).forEach(([k, v]) => out(k + '=' + v)); return; }
        if (!args.length) return err('usage: git config --global user.name "Your Name"');
        const key = args[0];
        if (!/^[\w-]+\.[\w.-]+$/.test(key)) return err('error: key does not contain a section: ' + key);
        if (args.length === 1) { if (config[key] !== undefined) out(config[key]); return; }
        config[key] = args.slice(1).join(' ');
      },
      init(a) {
        const target = a[0] ? resolve(a[0]) : cwd;
        if (a[0] && !isDir(target)) fs.dirs.add(target);
        if (repos[target]) return out('Reinitialized existing Git repository in ' + target + '/.git/');
        const outer = repoAt(target);
        repos[target] = newRepo(target);
        lastRepoDir = target;
        out('Initialized empty Git repository in ' + target + '/.git/');
        if (outer) err('hint: careful, you made a repository inside another repository (' + outer.dir + ').');
      },
      status() {
        const r = needRepo(); if (!r) return;
        out('On branch ' + r.head);
        const up = r.upstream[r.head];
        if (up && r.remoteSeen?.[up.remote]) {
          const theirs = r.remoteSeen[up.remote][up.branch];
          const mine = headId(r);
          const A = ancestors(r.commits, mine), B = ancestors(r.commits, theirs);
          const ahead = [...A].filter((x) => !B.has(x)).length, behind = [...B].filter((x) => !A.has(x)).length;
          const name = "'" + up.remote + '/' + up.branch + "'";
          if (ahead && behind) out('Your branch and ' + name + ' have diverged.');
          else if (ahead) out('Your branch is ahead of ' + name + ' by ' + ahead + ' commit' + (ahead > 1 ? 's' : '') + '.\n  (use "git push" to publish your local commits)');
          else if (behind) out('Your branch is behind ' + name + ' by ' + behind + ' commit' + (behind > 1 ? 's' : '') + '.\n  (use "git pull" to update your local branch)');
          else out('Your branch is up to date with ' + name + '.');
        }
        if (!headId(r)) out('\nNo commits yet');
        const s = statusOf(r);
        if (r.merging) {
          const left = r.merging.conflicts.filter((p) => !s.staged.some((x) => x.p === p) || (r.index[p] || '').includes('<<<<<<<'));
          if (left.length) { out('\nYou have unmerged paths.\n  (fix conflicts and run "git commit")\n\nUnmerged paths:'); left.forEach((p) => err('\tboth modified:   ' + p)); }
          else out('\nAll conflicts fixed but you are still merging.\n  (use "git commit" to finish the merge)');
        }
        const ready = s.staged.filter((x) => !r.merging?.conflicts.includes(x.p) || !(r.index[x.p] || '').includes('<<<<<<<'));
        if (ready.length) { out('\nChanges to be committed:'); ready.forEach((x) => good('\t' + (x.kind + ':').padEnd(12) + x.p)); }
        if (s.changed.length) { out('\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)'); s.changed.forEach((x) => err('\t' + (x.kind + ':').padEnd(12) + x.p)); }
        if (s.untracked.length) { out('\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)'); s.untracked.forEach((p) => err('\t' + p)); }
        if (!s.staged.length && !s.changed.length && !s.untracked.length && !r.merging) {
          out(headId(r) ? '\nnothing to commit, working tree clean' : '\nnothing to commit (create/copy files and use "git add" to track)');
        } else if (!s.staged.length && !r.merging) {
          out(s.changed.length ? '\nno changes added to commit (use "git add" and/or "git commit -a")' : '\nnothing added to commit but untracked files present (use "git add" to track)');
        }
      },
      add(a) {
        const r = needRepo(); if (!r) return;
        const force = a.includes('-f');
        const specs = a.filter((x) => !x.startsWith('-') || x === '-A');
        if (!specs.length) return err('Nothing specified, nothing added.\nhint: Maybe you wanted to say \'git add .\'?');
        const work = workTree(r), ign = ignoredBy(r);
        const ignoredHits = [];
        for (const spec of specs) {
          const all = spec === '.' || spec === '-A' || spec === '--all';
          let base = all ? '' : rel(r, resolve(spec));
          if (all && cwd !== r.dir && cwd.startsWith(r.dir)) base = rel(r, cwd);
          const match = (p) => !base || p === base || p.startsWith(base + '/') || (spec.includes('*') && globToRegex(rel(r, resolve(spec))).test(p));
          const hits = keys({ ...work, ...r.index }).filter(match);
          if (!hits.length) { err("fatal: pathspec '" + spec + "' did not match any files"); continue; }
          for (const p of hits) {
            if (work[p] === undefined) { delete r.index[p]; continue; }
            if (r.index[p] === undefined && ign(p) && !force) { if (!all) ignoredHits.push(p); continue; }
            r.index[p] = work[p];
          }
        }
        if (ignoredHits.length) err('The following paths are ignored by one of your .gitignore files:\n' + ignoredHits.join('\n') + '\nhint: Use -f if you really want to add them.');
      },
      commit(a) {
        const r = needRepo(); if (!r) return;
        let msg = null, all = false;
        for (let i = 0; i < a.length; i++) {
          if (a[i] === '-m' || a[i] === '--message') msg = a[++i] ?? '';
          else if (a[i] === '-am' || a[i] === '-a' && a[i + 1] === '-m') { all = true; if (a[i] === '-a') i++; msg = a[++i] ?? ''; }
          else if (a[i] === '-a') all = true;
          else if (!a[i].startsWith('-')) return err("error: pathspec '" + a[i] + "' did not match any file(s) known to git\n(If this is part of your message, put the whole message in quotes: git commit -m \"Your message\")");
        }
        if (msg === null) return err('Please give your commit a message, like this:\n  git commit -m "Add home page"\n(Real Git would open a text editor here.)');
        if (!msg.trim()) return err('Aborting commit due to empty commit message.');
        if (!needName()) return;
        if (all) { const work = workTree(r); for (const p of Object.keys(r.index)) { if (work[p] === undefined) delete r.index[p]; else r.index[p] = work[p]; } }
        const head = headId(r), headTree = treeOf(r, head);
        if (r.merging) {
          const bad = r.merging.conflicts.filter((p) => (r.index[p] || '').includes('<<<<<<<') || (fs.files[r.dir + '/' + p] || '').includes('<<<<<<<') && r.index[p] === undefined);
          const unadded = r.merging.conflicts.filter((p) => (r.index[p] || '').includes('<<<<<<<'));
          if (bad.length || unadded.length) return err('error: Committing is not possible because you have unmerged files.\nhint: Fix them in the file (remove the <<<<<<< ======= >>>>>>> lines),\nhint: then use git add <file> and commit again.\nfatal: Exiting because of an unresolved conflict.');
          const id = makeCommit(r, msg, r.index, [head, r.merging.theirs]);
          r.branches[r.head] = id; r.merging = null;
          out('[' + r.head + ' ' + id + '] ' + msg);
          return;
        }
        if (same(headTree, r.index)) {
          const s = statusOf(r);
          if (s.changed.length) return out('On branch ' + r.head + '\nChanges not staged for commit:\n' + s.changed.map((x) => '\t' + x.kind + ':   ' + x.p).join('\n') + '\n\nno changes added to commit (use "git add" and/or "git commit -a")');
          if (s.untracked.length) return out('On branch ' + r.head + '\nUntracked files:\n' + s.untracked.map((p) => '\t' + p).join('\n') + '\n\nnothing added to commit but untracked files present (use "git add" to track)');
          return out('On branch ' + r.head + '\nnothing to commit, working tree clean');
        }
        const changedFiles = keys({ ...headTree, ...r.index }).filter((p) => headTree[p] !== r.index[p]);
        const id = makeCommit(r, msg, r.index, head ? [head] : []);
        r.branches[r.head] = id;
        out('[' + r.head + (head ? '' : ' (root-commit)') + ' ' + id + '] ' + msg);
        out(' ' + changedFiles.length + ' file' + (changedFiles.length > 1 ? 's' : '') + ' changed');
      },
      log(a) {
        const r = needRepo(); if (!r) return;
        const oneline = a.includes('--oneline');
        let max = Infinity;
        for (let i = 0; i < a.length; i++) { if (/^-\d+$/.test(a[i])) max = +a[i].slice(1); if (a[i] === '-n') max = +a[++i]; }
        const ref = a.find((x) => !x.startsWith('-') && !/^\d+$/.test(x));
        const start = ref ? findCommit(r, ref) : headId(r);
        if (ref && !start) return err("fatal: ambiguous argument '" + ref + "': unknown revision or path not in the working tree.");
        if (!start) return err("fatal: your current branch '" + r.head + "' does not have any commits yet");
        history(r.commits, start).slice(0, max).forEach((c, i) => {
          if (oneline) { out(c.id + decorations(r, c.id) + ' ' + c.message); return; }
          if (i) out('');
          out('commit ' + c.id + decorations(r, c.id));
          if (c.parents.length > 1) out('Merge: ' + c.parents.join(' '));
          out('Author: ' + c.author);
          out('');
          out('    ' + c.message);
        });
      },
      diff(a) {
        const r = needRepo(); if (!r) return;
        const staged = a.includes('--staged') || a.includes('--cached');
        const only = a.filter((x) => !x.startsWith('-')).map((x) => rel(r, resolve(x)));
        const from = staged ? treeOf(r, headId(r)) : r.index;
        const to = staged ? r.index : workTree(r);
        const paths = keys(staged ? { ...from, ...to } : from).filter((p) => from[p] !== to[p] && (!only.length || only.includes(p)));
        for (const p of paths) {
          out('diff --git a/' + p + ' b/' + p);
          out('--- ' + (from[p] === undefined ? '/dev/null' : 'a/' + p));
          out('+++ ' + (to[p] === undefined ? '/dev/null' : 'b/' + p));
          for (const d of lineDiff(from[p] ?? null, to[p] ?? null)) {
            if (d.t === '+') good('+' + d.s); else if (d.t === '-') err('-' + d.s); else out(' ' + d.s);
          }
        }
      },
      show(a) {
        const r = needRepo(); if (!r) return;
        const id = findCommit(r, a[0] || 'HEAD');
        if (!id) return err("fatal: bad revision '" + (a[0] || 'HEAD') + "'");
        const c = r.commits[id], before = treeOf(r, c.parents[0]);
        out('commit ' + c.id + decorations(r, c.id)); out('Author: ' + c.author); out(''); out('    ' + c.message);
        for (const p of keys({ ...before, ...c.tree }).filter((p) => before[p] !== c.tree[p])) {
          out(''); out('diff --git a/' + p + ' b/' + p);
          for (const d of lineDiff(before[p] ?? null, c.tree[p] ?? null)) { if (d.t === '+') good('+' + d.s); else if (d.t === '-') err('-' + d.s); }
        }
      },
      restore(a) {
        const r = needRepo(); if (!r) return;
        const staged = a.includes('--staged') || a.includes('-S');
        const specs = a.filter((x) => !x.startsWith('-'));
        if (!specs.length) return err('fatal: you must say which file to restore, like: git restore index.html');
        const head = treeOf(r, headId(r));
        for (const spec of specs) {
          const base = spec === '.' ? (cwd === r.dir ? '' : rel(r, cwd)) : rel(r, resolve(spec));
          const match = (p) => !base || p === base || p.startsWith(base + '/');
          if (staged) {
            const hits = keys({ ...head, ...r.index }).filter(match);
            if (!hits.length) { err("error: pathspec '" + spec + "' did not match any file(s) known to git"); continue; }
            for (const p of hits) { if (head[p] === undefined) delete r.index[p]; else r.index[p] = head[p]; }
          } else {
            const hits = keys(r.index).filter(match);
            if (!hits.length) { err("error: pathspec '" + spec + "' did not match any file(s) known to git" + (isFile(resolve(spec)) ? '\n(This file is new: Git has no saved version of it to go back to.)' : '')); continue; }
            for (const p of hits) writeFile(r.dir + '/' + p, r.index[p]);
          }
        }
      },
      rm(a) {
        const r = needRepo(); if (!r) return;
        const cached = a.includes('--cached');
        for (const spec of a.filter((x) => !x.startsWith('-'))) {
          const p = rel(r, resolve(spec));
          if (r.index[p] === undefined) { err("fatal: pathspec '" + spec + "' did not match any files"); continue; }
          delete r.index[p];
          if (!cached) delete fs.files[r.dir + '/' + p];
          out("rm '" + p + "'");
        }
      },
      revert(a) {
        const r = needRepo(); if (!r) return;
        const ref = a.find((x) => !x.startsWith('-'));
        if (!ref) return err('usage: git revert <commit id>   (find the id with git log --oneline)');
        const id = findCommit(r, ref);
        if (!id) return err("fatal: bad revision '" + ref + "'");
        const s = statusOf(r);
        if (s.staged.length || s.changed.length) return err('error: your local changes would be overwritten by revert.\nhint: commit your changes first, then try again.');
        if (!needName()) return;
        const c = r.commits[id], before = treeOf(r, c.parents[0]);
        const head = headId(r), tree = { ...treeOf(r, head) };
        for (const p of keys({ ...before, ...c.tree })) if (before[p] !== c.tree[p]) { if (before[p] === undefined) delete tree[p]; else tree[p] = before[p]; }
        const oldTree = treeOf(r, head);
        const msg = 'Revert "' + c.message + '"';
        const nid = makeCommit(r, msg, tree, [head]);
        r.branches[r.head] = nid; r.index = { ...tree };
        setWorkFromTree(r, oldTree, tree);
        out('[' + r.head + ' ' + nid + '] ' + msg);
      },
      branch(a) {
        const r = needRepo(); if (!r) return;
        const flags = a.filter((x) => x.startsWith('-')), names = a.filter((x) => !x.startsWith('-'));
        if (flags.includes('-M') || flags.includes('-m')) {
          const [from, to] = names.length === 2 ? names : [r.head, names[0]];
          if (!to) return err('usage: git branch -M <new-name>');
          if (r.branches[from] === undefined && !(from === r.head && !headId(r))) return err("error: refname refs/heads/" + from + " not found");
          r.branches[to] = r.branches[from] ?? null; if (from !== to) delete r.branches[from];
          if (r.head === from) r.head = to;
          return;
        }
        if (flags.includes('-d') || flags.includes('-D')) {
          for (const n of names) {
            if (r.branches[n] === undefined) { err("error: branch '" + n + "' not found."); continue; }
            if (n === r.head) { err("error: Cannot delete branch '" + n + "' checked out at '" + r.dir + "'"); continue; }
            if (flags.includes('-d') && !ancestors(r.commits, headId(r)).has(r.branches[n])) { err("error: The branch '" + n + "' is not fully merged.\nhint: If you are sure you want to delete it, run 'git branch -D " + n + "'"); continue; }
            out('Deleted branch ' + n + ' (was ' + r.branches[n] + ').'); delete r.branches[n];
          }
          return;
        }
        if (!names.length) {
          const list = keys(r.branches);
          if (!list.includes(r.head) && !headId(r)) return;
          list.forEach((b) => (b === r.head ? good('* ' + b) : out('  ' + b)));
          return;
        }
        const n = names[0];
        if (!headId(r)) return err("fatal: not a valid object name: '" + r.head + "'\n(Make your first commit before making branches.)");
        if (!/^[\w./-]+$/.test(n) || n.includes('..')) return err("fatal: '" + n + "' is not a valid branch name (use letters, numbers and dashes, no spaces).");
        if (r.branches[n] !== undefined) return err("fatal: a branch named '" + n + "' already exists");
        r.branches[n] = headId(r);
      },
      switch(a) {
        const r = needRepo(); if (!r) return;
        const create = a.includes('-c') || a.includes('-b');
        const name = a.find((x) => !x.startsWith('-'));
        if (!name) return err('fatal: missing branch name; try git switch <branch>');
        if (create) {
          if (r.branches[name] !== undefined) return err("fatal: a branch named '" + name + "' already exists");
          if (!/^[\w./-]+$/.test(name)) return err("fatal: '" + name + "' is not a valid branch name (use letters, numbers and dashes, no spaces).");
          if (!headId(r)) { r.head = name; return out("Switched to a new branch '" + name + "'"); }
          r.branches[name] = headId(r); r.head = name;
          return out("Switched to a new branch '" + name + "'");
        }
        if (r.branches[name] === undefined) {
          // a branch that only exists on GitHub: make a local copy that tracks it
          const rem = Object.keys(r.remoteSeen || {}).find((rn) => r.remoteSeen[rn][name]);
          if (rem) { r.branches[name] = r.remoteSeen[rem][name]; r.upstream[name] = { remote: rem, branch: name }; return checkoutTo(r, name, "branch '" + name + "' set up to track '" + rem + '/' + name + "'.\nSwitched to a new branch '" + name + "'"); }
          return err("fatal: invalid reference: " + name + '\n(No branch called ' + name + '. See your branches with git branch, or make one with git switch -c ' + name + ')');
        }
        if (name === r.head) return out("Already on '" + name + "'");
        checkoutTo(r, name, "Switched to branch '" + name + "'");
      },
      checkout(a) {
        if (a.includes('-b')) return git.switch(['-c', ...a.filter((x) => x !== '-b')]);
        const r = repoAt(cwd);
        if (r && a[0] === '--') return git.restore(a.slice(1));
        return git.switch(a);
      },
      merge(a) {
        const r = needRepo(); if (!r) return;
        if (a.includes('--abort')) {
          if (!r.merging) return err('fatal: There is no merge to abort.');
          const t = treeOf(r, headId(r)); setWorkFromTree(r, workTree(r), t); r.index = { ...t }; r.merging = null; return;
        }
        if (r.merging) return err('error: You have not finished your merge. Fix the conflicts and commit, or run git merge --abort.');
        const name = a.find((x) => !x.startsWith('-'));
        if (!name) return err('usage: git merge <branch>');
        const theirs = name.includes('/') && r.remoteSeen ? (r.remoteSeen[name.split('/')[0]] || {})[name.split('/').slice(1).join('/')] : r.branches[name];
        if (!theirs) return err('merge: ' + name + ' - not something we can merge');
        const s = statusOf(r);
        if (s.staged.length || s.changed.length) return err('error: Your local changes would be overwritten by merge.\nhint: commit your changes first, then merge.');
        doMerge(r, theirs, name, "Merge branch '" + name + "'");
      },
      remote(a) {
        const r = needRepo(); if (!r) return;
        if (!a.length) { keys(r.remotes).forEach(out); return; }
        if (a[0] === '-v') { for (const [n, u] of Object.entries(r.remotes)) { out(n + '\t' + u + ' (fetch)'); out(n + '\t' + u + ' (push)'); } return; }
        if (a[0] === 'add') {
          const [n, url] = [a[1], a[2]];
          if (!n || !url) return err('usage: git remote add origin https://github.com/you/project.git');
          if (r.remotes[n]) return err('error: remote ' + n + ' already exists.');
          r.remotes[n] = url; return;
        }
        if (a[0] === 'remove' || a[0] === 'rm') { if (!r.remotes[a[1]]) return err("error: No such remote: '" + a[1] + "'"); delete r.remotes[a[1]]; return; }
        if (a[0] === 'set-url') { if (!r.remotes[a[1]]) return err("error: No such remote '" + a[1] + "'"); r.remotes[a[1]] = a[2]; return; }
        err("error: unknown subcommand: " + a[0]);
      },
      push(a) {
        const r = needRepo(); if (!r) return;
        const setUp = a.includes('-u') || a.includes('--set-upstream');
        const rest = a.filter((x) => !x.startsWith('-'));
        let remote = rest[0], branch = rest[1];
        if (!remote) {
          const up = r.upstream[r.head];
          if (!up) {
            if (!Object.keys(r.remotes).length) return err('fatal: No configured push destination.\n(Connect to GitHub first: git remote add origin <url>)');
            return err('fatal: The current branch ' + r.head + ' has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push -u origin ' + r.head + '\n');
          }
          remote = up.remote; branch = up.branch;
        }
        branch = branch || r.head;
        const url = r.remotes[remote];
        if (!url) return err("fatal: '" + remote + "' does not appear to be a git repository\nfatal: Could not read from remote repository.\n(Did you run git remote add " + remote + ' <url> first?)');
        const key = normUrl(url);
        if (!key || !github[key]) return err('remote: Repository not found.\nfatal: repository \'' + url + '\' not found\n(Check the address, and make the repository on GitHub first.)');
        const local = r.branches[branch];
        if (!local) return err('error: src refspec ' + branch + ' does not match any\nerror: failed to push some refs to \'' + url + '\'\n(There is nothing to push yet: make a commit first, and check the branch name.)');
        const gh = github[key], old = gh.branches[branch];
        if (old && !ancestors(r.commits, local).has(old)) {
          return err(' ! [rejected]        ' + branch + ' -> ' + branch + ' (fetch first)\nerror: failed to push some refs to \'' + url + '\'\nhint: Updates were rejected because GitHub has work that you do not have.\nhint: Use git pull first, then push again.');
        }
        out('To ' + url);
        if (old === local) out('Everything up-to-date');
        else {
          for (const id of ancestors(r.commits, local)) gh.commits[id] = r.commits[id];
          gh.branches[branch] = local;
          out(old ? '   ' + old + '..' + local + '  ' + branch + ' -> ' + branch : ' * [new branch]      ' + branch + ' -> ' + branch);
          if (!old && branch !== 'main' && branch !== gh.defaultBranch) out('remote: Create a pull request for \'' + branch + '\' on GitHub by visiting:\nremote:      ' + key.replace(/\.git$/, '') + '/pull/new/' + branch);
        }
        r.remoteSeen = r.remoteSeen || {}; r.remoteSeen[remote] = { ...(r.remoteSeen[remote] || {}), [branch]: local };
        if (setUp) { r.upstream[branch] = { remote, branch }; out("branch '" + branch + "' set up to track '" + remote + '/' + branch + "'."); }
        if (gh.pages && branch === gh.pagesBranch) out('(GitHub Pages will update your website in a minute: ' + gh.pages + ')');
      },
      fetch(a) {
        const r = needRepo(); if (!r) return;
        const remote = a[0] || 'origin';
        const url = r.remotes[remote];
        if (!url || !github[normUrl(url)]) return err("fatal: '" + remote + "' does not appear to be a git repository");
        const gh = github[normUrl(url)];
        Object.assign(r.commits, gh.commits);
        r.remoteSeen = r.remoteSeen || {}; r.remoteSeen[remote] = { ...gh.branches };
      },
      pull(a) {
        const r = needRepo(); if (!r) return;
        const rest = a.filter((x) => !x.startsWith('-'));
        const up = r.upstream[r.head];
        const remote = rest[0] || up?.remote, branch = rest[1] || up?.branch || r.head;
        if (!remote) return err('There is no tracking information for the current branch.\nPlease say which branch to pull from, like: git pull origin ' + r.head);
        const url = r.remotes[remote];
        if (!url || !github[normUrl(url)]) return err("fatal: '" + remote + "' does not appear to be a git repository");
        const gh = github[normUrl(url)];
        const theirs = gh.branches[branch];
        if (!theirs) return err("fatal: couldn't find remote ref " + branch);
        const s = statusOf(r);
        if (s.staged.length || s.changed.length) return err('error: Your local changes would be overwritten by merge.\nhint: commit your changes first, then pull.');
        Object.assign(r.commits, gh.commits);
        r.remoteSeen = r.remoteSeen || {}; r.remoteSeen[remote] = { ...(r.remoteSeen[remote] || {}), ...gh.branches };
        out('From ' + url);
        doMerge(r, theirs, remote + '/' + branch, "Merge branch '" + branch + "' of " + url.replace(/\.git$/, ''));
      },
      clone(a) {
        const url = a.find((x) => !x.startsWith('-'));
        if (!url) return err('usage: git clone https://github.com/someone/project.git');
        const key = normUrl(url);
        const name = (a.filter((x) => !x.startsWith('-'))[1]) || (key ? key.split('/').pop().replace(/\.git$/, '') : url.split('/').pop().replace(/\.git$/, ''));
        const dest = resolve(name);
        if (isDir(dest) || isFile(dest)) return err("fatal: destination path '" + name + "' already exists and is not an empty directory.");
        out("Cloning into '" + name + "'...");
        if (!key || !github[key]) return err("remote: Repository not found.\nfatal: repository '" + url + "' not found");
        const gh = github[key];
        fs.dirs.add(dest);
        const r = newRepo(dest);
        repos[dest] = r; lastRepoDir = dest;
        Object.assign(r.commits, gh.commits);
        r.remotes.origin = url;
        r.remoteSeen = { origin: { ...gh.branches } };
        const main = gh.defaultBranch || 'main';
        r.head = main;
        if (gh.branches[main]) {
          r.branches[main] = gh.branches[main];
          r.upstream[main] = { remote: 'origin', branch: main };
          const t = treeOf(r, gh.branches[main]);
          r.index = { ...t }; setWorkFromTree(r, {}, t);
        } else err('warning: You appear to have cloned an empty repository.');
        out('done.');
      },
    };

    function checkoutTo(r, name, message) {
      const from = treeOf(r, headId(r)), to = treeOf(r, r.branches[name]), work = workTree(r);
      const blocked = keys({ ...from, ...to }).filter((p) => from[p] !== to[p] && (work[p] !== from[p] || r.index[p] !== from[p]));
      if (blocked.length) return err('error: Your local changes to the following files would be overwritten by switching:\n\t' + blocked.join('\n\t') + '\nPlease commit your changes before you switch branches.');
      const ign = ignoredBy(r);
      for (const p of Object.keys(from)) if (to[p] === undefined) { delete fs.files[r.dir + '/' + p]; delete r.index[p]; }
      for (const [p, t] of Object.entries(to)) { fs.files[r.dir + '/' + p] = t; r.index[p] = t; }
      void ign;
      r.head = name;
      out(message);
    }

    function doMerge(r, theirs, label, message) {
      const mine = headId(r);
      if (!mine) { r.branches[r.head] = theirs; const t = treeOf(r, theirs); r.index = { ...t }; setWorkFromTree(r, {}, t); return out('Fast-forward'); }
      if (ancestors(r.commits, mine).has(theirs)) return out('Already up to date.');
      const before = treeOf(r, mine);
      if (ancestors(r.commits, theirs).has(mine)) {
        const t = treeOf(r, theirs);
        out('Updating ' + mine + '..' + theirs); out('Fast-forward');
        keys({ ...before, ...t }).filter((p) => before[p] !== t[p]).forEach((p) => out(' ' + p + ' | changed'));
        r.branches[r.head] = theirs; r.index = { ...t }; setWorkFromTree(r, before, t);
        return;
      }
      const base = treeOf(r, mergeBase(r.commits, mine, theirs)), other = treeOf(r, theirs);
      const result = {}, conflicts = [];
      for (const p of keys({ ...base, ...before, ...other })) {
        const b = base[p], m = before[p], o = other[p];
        if (m === o) { if (m !== undefined) result[p] = m; }
        else if (m === b) { if (o !== undefined) result[p] = o; }
        else if (o === b) { if (m !== undefined) result[p] = m; }
        else { conflicts.push(p); result[p] = '<<<<<<< HEAD\n' + (m ?? '') + '\n=======\n' + (o ?? '') + '\n>>>>>>> ' + label; }
      }
      keys({ ...before, ...other }).filter((p) => before[p] !== other[p]).forEach((p) => { if (before[p] !== undefined && other[p] !== undefined) out('Auto-merging ' + p); });
      if (conflicts.length) {
        const idx = { ...result };
        conflicts.forEach((p) => { idx[p] = result[p]; });
        r.index = idx;
        setWorkFromTree(r, before, result);
        r.merging = { theirs, conflicts, label };
        conflicts.forEach((p) => err('CONFLICT (content): Merge conflict in ' + p));
        return err('Automatic merge failed; fix conflicts and then commit the result.');
      }
      if (!needName()) return;
      const id = makeCommit(r, message, result, [mine, theirs]);
      r.branches[r.head] = id; r.index = { ...result }; setWorkFromTree(r, before, result);
      out("Merge made by the 'ort' strategy.");
      keys({ ...before, ...result }).filter((p) => before[p] !== result[p]).forEach((p) => out(' ' + p + ' | changed'));
    }

    // ---------- setup-only commands ----------
    function setup(w) {
      const cmd = w[0];
      if (cmd === '@noconfig') { config = {}; return; }
      if (cmd === '@github') {
        const key = normUrl('https://github.com/' + w[1] + '.git');
        const gh = github[key] = { branches: {}, commits: {}, defaultBranch: 'main' };
        if (w[2] !== 'empty') {
          const tmp = newRepo('~/__tmp');
          const name = w[1].split('/')[1];
          const tree = { 'README.md': '# ' + name, 'index.html': '<h1>' + name + '</h1>' };
          const saved = config; config = { 'user.name': w[1].split('/')[0], 'user.email': w[1].split('/')[0] + '@example.com' };
          const id = makeCommit(tmp, 'First commit', tree, []);
          config = saved;
          gh.commits[id] = tmp.commits[id]; gh.branches.main = id;
        }
        return;
      }
      if (cmd === '@fork') {
        // @fork owner/name you  -> you/name, a copy of owner/name
        const from = github[normUrl('https://github.com/' + w[1] + '.git')];
        const to = normUrl('https://github.com/' + w[2] + '/' + w[1].split('/')[1] + '.git');
        github[to] = { branches: { ...from.branches }, commits: { ...from.commits }, defaultBranch: 'main' };
        return;
      }
      if (cmd === '@pages') { const key = normUrl('https://github.com/' + w[1] + '.git'); const [o, n] = w[1].split('/'); github[key].pages = n === o + '.github.io' ? 'https://' + n + '/' : 'https://' + o + '.github.io/' + n + '/'; github[key].pagesBranch = 'main'; return; }
      if (cmd === '@teammate') {
        const key = normUrl('https://github.com/' + w[1] + '.git'), gh = github[key];
        const parent = gh.branches.main, tree = { ...(parent ? gh.commits[parent].tree : {}), [w[2]]: w[3] };
        const tmp = { commits: gh.commits };
        const saved = config; config = { 'user.name': 'Alex', 'user.email': 'alex@example.com' };
        const id = makeCommit(tmp, w[4] || 'Update ' + w[2], tree, parent ? [parent] : []);
        config = saved;
        gh.branches.main = id;
        return;
      }
      err('Unknown setup command ' + cmd);
    }

    // ---------- run one line ----------
    function runOne(line, silent) {
      const parsed = words(line);
      if (parsed.error) return err(parsed.error);
      const w = parsed.words;
      if (!w.length) return;
      if (w[0].startsWith('@')) return setup(w);
      if (!silent) ran.push(line.trim());
      const [cmd, ...args] = w;
      if (cmd === 'git') {
        const sub = args[0];
        if (!sub) { out('usage: git <command>\n(Try git help to see the common commands.)'); return; }
        if (sub === '-v') return git['--version']();
        if (!git[sub]) {
          const close = sub.startsWith('-') ? (lev(sub, '--version') <= 3 ? ['--version'] : []) : GIT_COMMANDS.filter((c) => lev(c, sub) <= 2);
          err("git: '" + sub + "' is not a git command. See 'git help'." + (close.length ? '\n\nThe most similar command is\n\tgit ' + close[0] : ''));
          return;
        }
        return git[sub](args.slice(1));
      }
      if (shell[cmd]) return shell[cmd](args);
      if (cmd.toLowerCase() === 'git') return err(cmd + ': command not found\n(Commands are lowercase: type git in small letters.)');
      if (shell[cmd.toLowerCase()]) return err(cmd + ': command not found\n(Commands are lowercase: try ' + cmd.toLowerCase() + ')');
      err(cmd + ': command not found' + (lev(cmd, 'git') <= 1 ? '\n(Did you mean git?)' : ''));
    }

    function run(text, { silent = false } = {}) {
      const p = prompt();
      lines = [];
      const trimmed = text.trim();
      if (!trimmed || trimmed.startsWith('#')) return { prompt: p, lines: [], skip: true };
      for (const part of trimmed.split('&&')) runOne(part, silent);
      // multi-line outputs arrive as one string with \n: split them for display
      const flat = [];
      for (const l of lines) for (const t of l.text.split('\n')) flat.push({ text: t, level: l.level });
      return { prompt: p, lines: flat };
    }

    // ---------- read-only views for checks ----------
    function repoView(path) {
      const dir = path ? resolve(path) : cwd;
      const r = repoAt(dir) || (lastRepoDir && repos[lastRepoDir]);
      if (!r) return { exists: false, messages: [], log: [], branches: [], staged: [], changed: [], untracked: [], files: {}, committed: {}, remotes: {} };
      const s = statusOf(r);
      const hist = history(r.commits, headId(r));
      return {
        exists: true, dir: r.dir, branch: r.head,
        branches: keys(r.branches).filter((b) => r.branches[b] || b === r.head),
        commits: hist.length,
        log: hist.map((c) => ({ id: c.id, message: c.message, parents: c.parents.slice(), files: c.tree })),
        messages: hist.map((c) => c.message),
        messagesOf: (b) => history(r.commits, r.branches[b]).map((c) => c.message),
        staged: s.staged.map((x) => x.p), changed: s.changed.map((x) => x.p), untracked: s.untracked,
        clean: !s.staged.length && !s.changed.length && !s.untracked.length,
        files: workTree(r), index: { ...r.index }, committed: { ...treeOf(r, headId(r)) },
        remotes: { ...r.remotes }, upstream: Object.fromEntries(Object.entries(r.upstream).map(([b, u]) => [b, u.remote + '/' + u.branch])),
        merging: Boolean(r.merging), conflicts: r.merging ? r.merging.conflicts.slice() : [],
      };
    }
    function githubView(ownerName) {
      const gh = github[normUrl('https://github.com/' + ownerName + '.git')];
      if (!gh) return { exists: false, branches: [], messages: [], files: {} };
      const msgs = (b) => history(gh.commits, gh.branches[b]).map((c) => c.message);
      return {
        exists: true, branches: keys(gh.branches),
        messages: msgs('main'), messagesOf: msgs,
        files: gh.branches.main ? { ...gh.commits[gh.branches.main].tree } : {},
        filesOf: (b) => (gh.branches[b] ? { ...gh.commits[gh.branches[b]].tree } : {}),
      };
    }

    return {
      run,
      prompt,
      ran: () => ran.slice(),
      cwd: () => cwd,
      config: (k) => config[k],
      repo: repoView,
      github: githubView,
      exists: (p) => isFile(resolve(p)) || isDir(resolve(p)),
      isFolder: (p) => isDir(resolve(p)),
      read: (p) => (isFile(resolve(p)) ? fs.files[resolve(p)] : null),
    };
  }

  window.GitSim = { create, words };
})();
