---
number: 8
title: Ignoring Files
tagline: Tell Git what to skip!
status: full
minutes: 15
---

Some files should **never** be saved.

## Files to skip

| Skip | Why |
| --- | --- |
| Secrets, passwords | Others could read them |
| `node_modules/` | Huge, and easy to download again |
| `.log` files | Messy notes the computer makes |

```quiz
--- kind
choice
--- question
Which file should you never commit?
--- right
A file with passwords
--- wrong
`index.html`
`style.css`
```

```quiz
--- kind
choice
--- question
Why skip some files?
--- right
They are secret, or very big
--- wrong
Git doesn't like them
They are blue
```

## The .gitignore file

Put the names in a file called `.gitignore`. Git skips them!

```git run
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
echo "password" > secret.txt
--- commands
git status
echo "secret.txt" > .gitignore
git status
```

```try
--- lang
git
--- title
Hide the diary
--- setup
mkdir notes
cd notes
git init
echo "Homework" > homework.txt
echo "Dear diary" > diary.txt
--- steps
1. Type `echo "diary.txt" > .gitignore`
2. Type `git status`
--- starter
# Type below

--- tests
test("diary.txt is ignored", () => check(!repo().untracked.includes("diary.txt"), "Put diary.txt in .gitignore"));
--- hint
The file name starts with a dot: `.gitignore`
--- solution
echo "diary.txt" > .gitignore
git status
```

```quiz
--- kind
choice
--- question
What is `.gitignore` for?
--- right
A list of files Git should skip
--- wrong
Your messages
Your password
```

## Patterns

| Line | Skips |
| --- | --- |
| `*.log` | every file ending in `.log` |
| `node_modules/` | the whole folder |

```try
--- lang
git
--- title
Skip all logs
--- setup
mkdir game
cd game
git init
echo "game" > game.js
echo "x" > a.log
echo "y" > b.log
--- steps
1. Type `echo "*.log" > .gitignore`
2. Type `git status`
--- starter
# Type below

--- tests
test("No .log file shows up", () => check(!repo().untracked.some((f) => f.endsWith(".log")), "Use *.log"));
--- hint
The star means "anything".
--- solution
echo "*.log" > .gitignore
git status
```

```quiz
--- kind
choice
--- question
What does `*.log` skip?
--- right
Every file ending in `.log`
--- wrong
Only `star.log`
Nothing
```

## Save the rules

Commit `.gitignore` too, so everyone gets the rules.

```try
--- lang
git
--- title
Save it all
--- setup
mkdir app
cd app
git init
echo "app" > app.js
echo "pw" > secret.txt
echo "secret.txt" > .gitignore
--- steps
1. `git add .`
2. `git commit -m "Add app"`
--- starter
# Type below

--- tests
test("secret.txt was not saved", () => check(repo().commits === 1 && repo().committed["secret.txt"] === undefined, "git add . and commit"));
test(".gitignore was saved", () => check(repo().committed[".gitignore"] !== undefined, "git add ."));
--- hint
Two lines.
--- solution
git add .
git commit -m "Add app"
```

```quiz
--- kind
choice
--- question
Should you commit the `.gitignore` file itself?
--- right
Yes, so the rules are saved too
--- wrong
No, never
Only on Fridays
```

## What you learned

- `.gitignore` lists files to skip.
- `*.log` skips all log files. `node_modules/` skips a folder.
- Commit your `.gitignore`.

```exercise
--- lang
git
--- title
One secret
--- case
Keep a secret out of Git: put `secret.txt` in `.gitignore`.
--- setup
mkdir site
cd site
git init
echo "x" > secret.txt
--- steps
1. Put `secret.txt` in `.gitignore`.
--- starter
# Type below

--- tests
test("secret.txt is ignored", () => check(!repo().untracked.includes("secret.txt"), "echo \"secret.txt\" > .gitignore"));
--- hint
`echo "secret.txt" > .gitignore`
--- solution
echo "secret.txt" > .gitignore
```

```exercise
--- lang
git
--- title
All the logs
--- case
Log files are junk. Skip every `.log` file.
--- setup
mkdir app
cd app
git init
echo "x" > one.log
echo "y" > two.log
--- steps
1. Skip every `.log` file.
--- starter
# Type below

--- tests
test("No .log file shows up", () => check(!repo().untracked.some((f) => f.endsWith(".log")), "Use *.log"));
--- hint
`echo "*.log" > .gitignore`
--- solution
echo "*.log" > .gitignore
```

```exercise
--- lang
git
--- title
A big folder
--- case
The `node_modules/` folder is huge. Skip it.
--- setup
mkdir app
cd app
git init
mkdir node_modules
echo "lib" > node_modules/lib.js
--- steps
1. Skip the `node_modules/` folder.
--- starter
# Type below

--- tests
test("node_modules is ignored", () => check(!repo().untracked.some((f) => f.startsWith("node_modules")), "echo \"node_modules/\" > .gitignore"));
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
Make a `.gitignore` with two rules: `secret.txt` on the first line and `*.log` on the second.
--- setup
mkdir app
cd app
git init
echo "x" > secret.txt
echo "y" > error.log
--- steps
1. `echo "secret.txt" > .gitignore`
2. `echo "*.log" >> .gitignore`
--- starter
# Type below

--- tests
test(".gitignore has both rules", () => expect(read(".gitignore")).toBe("secret.txt\n*.log"));
--- hint
`>` then `>>`.
--- solution
echo "secret.txt" > .gitignore
echo "*.log" >> .gitignore
```

```exercise
--- lang
git
--- title
Fix the name
--- case
The ignore file needs a dot at the start of its name. Fix it.
--- setup
mkdir site
cd site
git init
echo "x" > secret.txt
--- prompt
The name needs a dot at the start. Fix it.
--- starter
echo "secret.txt" > gitignore
--- tests
test("secret.txt is ignored", () => check(!repo().untracked.includes("secret.txt"), "Name it .gitignore"));
--- hint
`.gitignore`
--- solution
echo "secret.txt" > .gitignore
```

```exercise
--- lang
git
--- title
Ignore first!
--- case
The secret `.env` file gets saved because the lines are in the wrong order. Put them in the right order, so `.env` is never saved.
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
echo "pw" > .env
--- prompt
Put the lines in the right order, so `.env` is never saved.
--- starter
git add .
echo ".env" > .gitignore
git commit -m "Add site"
--- tests
test(".env was not saved", () => check(repo().commits === 1 && repo().committed[".env"] === undefined, "Make .gitignore first"));
--- hint
Move the echo line to the top.
--- solution
echo ".env" > .gitignore
git add .
git commit -m "Add site"
```
