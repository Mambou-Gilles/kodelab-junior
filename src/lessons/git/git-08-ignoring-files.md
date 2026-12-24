---
number: 8
title: Ignoring Files
tagline: Tell Git which files to skip, with a .gitignore file.
status: full
minutes: 30
---

Some files should **never** be saved in your repository: secret passwords, huge downloaded folders, or messy files your computer makes by itself. A file called `.gitignore` tells Git to skip them.

## Files to skip

| Kind of file | Examples | Why skip it? |
| --- | --- | --- |
| **Secrets** | `secret.txt`, `.env`, passwords, keys | Anyone who sees your repo could read them |
| **Big downloaded folders** | `node_modules/` | Thousands of files you can download again any time |
| **Junk your computer makes** | `.DS_Store` (Mac), `Thumbs.db` (Windows) | Nothing to do with your project |
| **Logs and temporary files** | `debug.log`, `error.log` | They change all the time and aren't useful to others |

Without a `.gitignore`, these files keep showing up in `git status`, and `git add .` puts them in the box.

```quiz
--- kind
choice
--- question
Which file should you usually **not** commit?
--- right
A file with passwords or secret keys
--- wrong
`index.html`
`style.css`
```

```quiz
--- kind
choice
--- question
Which is another good file to skip?
--- right
Big folders that can be rebuilt, like `node_modules`
--- wrong
Your README
Your main JavaScript file
```

## The .gitignore file

`.gitignore` is a plain text file in the top folder of your repository. Each line is the name of something to skip:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "password: hunter2" > secret.txt
--- commands
git status
echo "secret.txt" > .gitignore
git status
```

After adding `secret.txt` to `.gitignore`, Git acts as if it isn't there. Notice that `.gitignore` itself now shows up: you **should** commit it, so the rule is saved for everyone.

```try
--- lang
git
--- title
Hide the diary
--- setup
mkdir notes
cd notes
git init
echo "Homework list" > homework.txt
echo "Dear diary..." > diary.txt
--- prompt
`diary.txt` is private. It must never go into the repository.
--- steps
1. Make a `.gitignore` file that holds `diary.txt`.
2. Run `git status`: `diary.txt` should be gone from the list.
3. Add everything with `git add .` and commit with the message `Add homework list`.
--- starter
# Type your commands below

--- tests
test(".gitignore holds diary.txt", () => expect(read(".gitignore")).toBe("diary.txt"));
test("diary.txt was never committed", () => check(repo().committed["diary.txt"] === undefined, "Make .gitignore before git add ."));
test("homework.txt and .gitignore are committed", () => check(repo().committed["homework.txt"] && repo().committed[".gitignore"], "git add . then commit"));
--- hint
`echo "diary.txt" > .gitignore`, `git status`, `git add .`, `git commit -m "Add homework list"`.
--- solution
echo "diary.txt" > .gitignore
git status
git add .
git commit -m "Add homework list"
```

```quiz
--- kind
choice
--- question
What goes in a `.gitignore` file?
--- right
Names of files and folders Git should skip
--- wrong
Your commit messages
Your password
```

## Patterns: skip many files at once

You don't have to list every file. A `*` means "anything":

| Line in .gitignore | Skips |
| --- | --- |
| `secret.txt` | That one file, in any folder |
| `*.log` | Every file ending in `.log`: `debug.log`, `error.log`… |
| `node_modules/` | The whole `node_modules` folder (the `/` at the end means "folder") |
| `# my secrets` | Nothing: lines starting with `#` are notes |

```git run
--- setup
mkdir app
cd app
git init
echo "console.log('hi')" > app.js
echo "error at line 3" > error.log
echo "started" > debug.log
mkdir node_modules
echo "lots of code" > node_modules/library.js
--- commands
git status
echo "*.log" > .gitignore
echo "node_modules/" >> .gitignore
cat .gitignore
git status
```

```try
--- lang
git
--- title
Skip the logs and the downloads
--- setup
mkdir game
cd game
git init
echo "let score = 0;" > game.js
echo "crash!" > crash.log
echo "loaded" > load.log
mkdir node_modules
echo "big library" > node_modules/sound.js
--- prompt
This game folder has two log files and a `node_modules` folder that shouldn't be saved.
--- steps
1. Make a `.gitignore` with a line for **all** `.log` files.
2. Add a second line for the `node_modules/` folder.
3. Add everything and commit with the message `Add game`.
--- starter
# Type your commands below

--- tests
test(".gitignore has a pattern for .log files", () => check((read(".gitignore") || "").split("\n").includes("*.log"), "Add the line *.log"));
test(".gitignore has the node_modules folder", () => check((read(".gitignore") || "").split("\n").some((l) => /^\/?node_modules\/?$/.test(l)), "Add the line node_modules/"));
test("Only game.js and .gitignore were committed", () => expect(Object.keys(repo().committed).sort()).toEqual([".gitignore", "game.js"]));
--- hint
`echo "*.log" > .gitignore`, then `echo "node_modules/" >> .gitignore` (two `>` to add a line).
--- solution
echo "*.log" > .gitignore
echo "node_modules/" >> .gitignore
git add .
git commit -m "Add game"
```

```quiz
--- kind
choice
--- question
What does `*.log` in `.gitignore` skip?
--- right
Every file ending in `.log`
--- wrong
Only a file called `*.log`
Every file
```

## Too late? Already committed

`.gitignore` only skips files that Git **isn't tracking yet**. If a file was already committed, adding it to `.gitignore` isn't enough. First tell Git to stop tracking it (but keep the file) with `git rm --cached`:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "debug info" > debug.log
git add .
git commit -m "Add site"
--- commands
echo "*.log" > .gitignore
git rm --cached debug.log
git add .gitignore
git commit -m "Stop tracking log files"
git status
ls
```

`debug.log` is still in your folder, but Git ignores it from now on.

> **Committed a real password?** Removing it in a new commit isn't enough: it's still in the old commits. Change the password straight away, and ask a grown-up or teacher for help.

```quiz
--- kind
choice
--- question
You already committed `secrets.txt`. Adding it to `.gitignore`…
--- right
isn't enough: also run `git rm --cached secrets.txt`
--- wrong
removes it from history by itself
deletes the file from your computer
```

```quiz
--- kind
choice
--- question
What does `git rm --cached file` do?
--- right
Stops Git tracking the file, but keeps it on your computer
--- wrong
Deletes it from your computer
Uploads it
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| Naming it `gitignore` or `.gitignore.txt` | Git doesn't read it | Exactly `.gitignore`, with the dot, no extension |
| Making `.gitignore` after `git add .` | The files are already in the box | `git restore --staged` them, then add again |
| Ignoring a file that's already committed | It's still tracked | `git rm --cached file`, then commit |
| Forgetting to commit `.gitignore` | Teammates don't get the rules | Add and commit it like any file |
| Forcing it in with `git add -f` | The ignored file gets saved after all | Only use `-f` if you really mean it |

```quiz
--- kind
choice
--- question
Your `.gitignore` doesn't work. What is a common reason?
--- right
The file was already tracked before you added the rule
--- wrong
`.gitignore` must be called `gitignore.txt`
Git ignores `.gitignore`
```

## What you learned

- `.gitignore` lists files Git should skip. One rule per line. Commit it.
- `*.log` skips every file ending in `.log`; `node_modules/` skips a whole folder.
- Ignore secrets, big downloaded folders, logs and junk files.
- Already committed? `git rm --cached file`, then commit.

Next: branches, a way to try new ideas without breaking anything.

```exercise
--- lang
git
--- title
Ignore one file
--- case
A secret file must never be saved. Make a `.gitignore` that holds `secret.txt`.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "my secret" > secret.txt
--- steps
1. Make a `.gitignore` that holds `secret.txt`.
--- starter
# Type your command below

--- tests
test(".gitignore holds secret.txt", () => check((read(".gitignore") || "").split("\n").includes("secret.txt"), "echo \"secret.txt\" > .gitignore"));
test("secret.txt is no longer untracked", () => check(!repo().untracked.includes("secret.txt"), "Check the spelling in .gitignore"));
--- hint
`echo "secret.txt" > .gitignore`
--- solution
echo "secret.txt" > .gitignore
```

```exercise
--- lang
git
--- title
Every .log file
--- case
Your game writes lots of log files. Make a `.gitignore` with one line that skips **all** `.log` files.
--- setup
mkdir app
cd app
git init
echo "app" > app.js
echo "a" > a.log
echo "b" > b.log
echo "c" > c.log
--- steps
1. Make a `.gitignore` with one line that skips **all** `.log` files.
--- starter
# Type your command below

--- tests
test("No .log file is untracked any more", () => check(!repo().untracked.some((f) => f.endsWith(".log")), "Use the pattern *.log"));
test("You used one pattern, not three names", () => check((read(".gitignore") || "").includes("*.log"), "Use *.log"));
--- hint
`echo "*.log" > .gitignore`
--- solution
echo "*.log" > .gitignore
```

```exercise
--- lang
git
--- title
Skip a whole folder
--- case
The `node_modules` folder is huge and can be downloaded again. Make a `.gitignore` that skips it.
--- setup
mkdir app
cd app
git init
echo "app" > app.js
mkdir node_modules
echo "x" > node_modules/x.js
echo "y" > node_modules/y.js
--- steps
1. Make a `.gitignore` that skips the `node_modules` folder.
--- starter
# Type your command below

--- tests
test("Nothing inside node_modules is untracked any more", () => check(!repo().untracked.some((f) => f.startsWith("node_modules")), "Add node_modules/ to .gitignore"));
--- hint
`echo "node_modules/" > .gitignore`
--- solution
echo "node_modules/" > .gitignore
```

```exercise
--- lang
git
--- title
Two rules
--- case
Your Mac and Windows computers left junk files behind. Make a `.gitignore` with `.DS_Store` on the first line and `Thumbs.db` on the second.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "x" > .DS_Store
echo "x" > Thumbs.db
--- prompt
Your Mac and Windows computers left junk files behind.
--- steps
1. Make a `.gitignore` with `.DS_Store` on the first line.
2. Add `Thumbs.db` on the second line.
--- starter
# Type your commands below

--- tests
test(".gitignore has both lines", () => expect(read(".gitignore")).toBe(".DS_Store\nThumbs.db"));
test("Only index.html and .gitignore are untracked", () => expect(repo().untracked.sort()).toEqual([".gitignore", "index.html"]));
--- hint
`>` for the first line, `>>` for the second.
--- solution
echo ".DS_Store" > .gitignore
echo "Thumbs.db" >> .gitignore
```

```exercise
--- lang
git
--- title
Save the rules
--- case
The `.gitignore` is ready. Save the project: add everything and commit with the message `Add home page and ignore rules`.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "*.log" > .gitignore
echo "oops" > error.log
--- prompt
The `.gitignore` is ready. Save the project.
--- steps
1. Add everything and commit with the message `Add home page and ignore rules`.
--- starter
# Type your commands below

--- tests
test(".gitignore is committed", () => check(repo().committed[".gitignore"] !== undefined, "Use git add ."));
test("error.log is not committed", () => check(repo().committed["error.log"] === undefined, "error.log should stay ignored"));
--- hint
`git add .`, then `git commit -m "Add home page and ignore rules"`.
--- solution
git add .
git commit -m "Add home page and ignore rules"
```

```exercise
--- lang
git
--- title
Fix the file name
--- case
The ignore file has the wrong name (it's missing its dot), so Git doesn't use it and `secret.txt` is still listed. Run it to see, then fix the name.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "key=123" > secret.txt
--- prompt
The starter makes the ignore file with the wrong name, so Git doesn't use it. Run it and see `secret.txt` is still listed. Fix the name.
--- starter
echo "secret.txt" > gitignore
git status
--- tests
test("The file is called .gitignore", () => expect(read(".gitignore")).toBe("secret.txt"));
test("secret.txt is ignored", () => check(!repo().untracked.includes("secret.txt"), "The name needs a dot at the start: .gitignore"));
--- hint
The name starts with a dot: `.gitignore`.
--- solution
echo "secret.txt" > .gitignore
git status
```

```exercise
--- lang
git
--- title
Ignore first, add second
--- case
The starter adds everything **before** making the ignore rule, so the secrets file `.env` goes into the staging area. Fix the order so `.env` stays out of the `Add home page` commit.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "token=abc" > .env
--- prompt
The starter adds everything **before** making the ignore rule, so `.env` (a secrets file) goes in the box. Fix the order.
--- starter
git add .
echo ".env" > .gitignore
git commit -m "Add home page"
--- tests
test(".env was not committed", () => check(repo().committed[".env"] === undefined, "Make .gitignore before git add ."));
test("index.html and .gitignore are committed", () => check(repo().committed["index.html"] && repo().committed[".gitignore"], "Add and commit after making .gitignore"));
--- hint
Move the `echo` line to the top.
--- solution
echo ".env" > .gitignore
git add .
git commit -m "Add home page"
```

```exercise
--- lang
git
--- title
Stop tracking a committed file
--- case
`debug.log` was committed by mistake. Add `*.log` to a new `.gitignore`, stop tracking `debug.log` with `git rm --cached`, then add `.gitignore` and commit with the message `Stop tracking logs`.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "debug" > debug.log
git add .
git commit -m "Add site"
--- prompt
`debug.log` was committed by mistake.
--- steps
1. Add `*.log` to a new `.gitignore`.
2. Stop tracking `debug.log` with `git rm --cached`.
3. Add `.gitignore` and commit with the message `Stop tracking logs`.
--- starter
# Type your commands below

--- tests
test("debug.log is no longer in the newest commit", () => check(repo().committed["debug.log"] === undefined, "Use git rm --cached debug.log, then commit"));
test("debug.log is still in your folder", () => check(exists("debug.log"), "Use --cached so the file stays"));
test("The newest commit is Stop tracking logs", () => expect(repo().messages[0]).toBe("Stop tracking logs"));
--- hint
`echo "*.log" > .gitignore`, `git rm --cached debug.log`, `git add .gitignore`, commit.
--- solution
echo "*.log" > .gitignore
git rm --cached debug.log
git add .gitignore
git commit -m "Stop tracking logs"
```

```exercise
--- lang
git
--- title
A note in the rules
--- case
Notes in `.gitignore` help your team understand the rules. Make a `.gitignore` with the note `# secrets` on the first line and `passwords.txt` on the second, then show it with `cat`.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
echo "pw" > passwords.txt
--- prompt
Notes in `.gitignore` help your team understand the rules.
--- steps
1. Make `.gitignore` with the note `# secrets` on the first line.
2. Add `passwords.txt` on the second line.
3. Show the file with `cat`.
--- starter
# Type your commands below

--- tests
test(".gitignore has the note, then the rule", () => expect(read(".gitignore")).toBe("# secrets\npasswords.txt"));
test("passwords.txt is ignored", () => check(!repo().untracked.includes("passwords.txt"), "Put passwords.txt on its own line"));
test("You showed the file", () => check(typed("cat .gitignore"), "Finish with cat .gitignore"));
--- hint
Put the note in quotes: `echo "# secrets" > .gitignore`.
--- solution
echo "# secrets" > .gitignore
echo "passwords.txt" >> .gitignore
cat .gitignore
```

```exercise
--- lang
git
--- title
Challenge: a clean game project
--- case
Set up a clean space game project so only the real game files are saved. Make a `.gitignore` with four rules: `.env`, `*.log`, `.DS_Store` and `node_modules/`. Check with `git status` that only `game.js`, `index.html` and `.gitignore` are left, then add everything and commit with the message `Add space game`.
--- setup
mkdir space-game
cd space-game
git init
echo "let ship;" > game.js
echo "<canvas></canvas>" > index.html
echo "API_KEY=xyz" > .env
echo "boom" > crash.log
echo "x" > .DS_Store
mkdir node_modules
echo "lib" > node_modules/phaser.js
--- prompt
Set up the ignore rules so only the real game files are saved.
--- steps
1. Make a `.gitignore` with four rules: `.env`, `*.log`, `.DS_Store` and `node_modules/`.
2. Check with `git status` that only `game.js`, `index.html` and `.gitignore` are left.
3. Add everything and commit with the message `Add space game`.
--- starter
# Type your commands below

--- tests
test("Exactly the right files were committed", () => expect(Object.keys(repo().committed).sort()).toEqual([".gitignore", "game.js", "index.html"]));
test(".gitignore has the four rules", () => { const lines = (read(".gitignore") || "").split("\n"); check([".env", "*.log", ".DS_Store"].every((r) => lines.includes(r)) && lines.some((l) => /^\/?node_modules\/?$/.test(l)), "Add .env, *.log, .DS_Store and node_modules/ on four lines"); });
test("You checked the status before adding", () => { const r = ran(); check(r.indexOf("git status") > -1 && r.indexOf("git status") < r.indexOf("git add ."), "Run git status before git add ."); });
--- hint
One `>` line, then three `>>` lines. Then `git status`, `git add .` and commit.
--- solution
echo ".env" > .gitignore
echo "*.log" >> .gitignore
echo ".DS_Store" >> .gitignore
echo "node_modules/" >> .gitignore
git status
git add .
git commit -m "Add space game"
```
