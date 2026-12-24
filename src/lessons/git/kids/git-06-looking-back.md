---
number: 6
title: Looking Back
tagline: See your project's story!
status: full
minutes: 15
---

Git remembers every save. Let's read the story!

## git log

`git log` shows all your saves. **Newest first.**

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add colour"
--- commands
git log
```

```quiz
--- kind
choice
--- question
Which command shows all your saves?
--- right
`git log`
--- wrong
`git saves`
`git list`
```

```quiz
--- kind
choice
--- question
Which save does `git log` show first?
--- right
The newest
--- wrong
The oldest
A random one
```

## The short way

`git log --oneline` shows one line per save.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add colour"
--- commands
git log --oneline
```

```try
--- lang
git
--- title
Read the diary
--- setup
mkdir diary
cd diary
git init
echo "Monday" > week.txt
git add .
git commit -m "Add Monday"
echo "Tuesday" >> week.txt
git add .
git commit -m "Add Tuesday"
--- steps
1. Type `git log --oneline`
--- starter
# Type below

--- tests
test("You typed git log --oneline", () => check(typed("git log --oneline"), "Type: git log --oneline"));
--- hint
Two dashes: `--oneline`
--- solution
git log --oneline
```

```quiz
--- kind
choice
--- question
Which shows each save on one line?
--- right
`git log --oneline`
--- wrong
`git log --tiny`
`git short`
```

## git diff

`git diff` shows **what changed**.

| Sign | Colour | Means |
| --- | --- | --- |
| `-` | red | taken away |
| `+` | green | added |

```git run
--- setup
mkdir site
cd site
git init
echo "I like cats" > me.txt
git add .
git commit -m "Add me"
--- commands
echo "I like dogs" > me.txt
git diff
```

```try
--- lang
git
--- title
What changed?
--- setup
mkdir menu
cd menu
git init
echo "Pizza: R80" > prices.txt
git add .
git commit -m "Add prices"
echo "Pizza: R85" > prices.txt
--- steps
1. Type `git diff`
--- starter
# Type below

--- tests
test("You typed git diff", () => check(typed("git diff"), "Type: git diff"));
--- hint
`git diff`
--- solution
git diff
```

```quiz
--- kind
choice
--- question
What does `git diff` show?
--- right
What you changed, line by line
--- wrong
Your friends' code
The time
```

## Commit ids

Every save has its own code, like `a1b2c3d`. `git show HEAD` shows the newest save.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
git show HEAD
```

```quiz
--- kind
choice
--- question
What is a commit id?
--- right
A short code that names one save, like `a1b2c3d`
--- wrong
Your password
A file name
```

```quiz
--- kind
choice
--- question
Which shows what one commit changed?
--- right
`git show` with its id
--- wrong
`git look`
`git id`
```

## What you learned

- `git log` / `git log --oneline` = the story.
- `git diff` = what changed (red `-`, green `+`).
- `git show HEAD` = the newest save.

```exercise
--- lang
git
--- title
The story
--- case
Read the whole story of the project: show the history.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. Type `git log`.
--- starter
# Type below

--- tests
test("You typed git log", () => check(typed("git log"), "Type: git log"));
--- hint
`git log`
--- solution
git log
```

```exercise
--- lang
git
--- title
Short story
--- case
Make the story short: show one line per save.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. Show one line per save.
--- starter
# Type below

--- tests
test("You typed git log --oneline", () => check(typed("git log --oneline"), "Type: git log --oneline"));
--- hint
`git log --oneline`
--- solution
git log --oneline
```

```exercise
--- lang
git
--- title
Spot the change
--- case
Something changed but isn't saved. Show what changed.
--- setup
mkdir poem
cd poem
git init
echo "Roses are red" > poem.txt
git add .
git commit -m "Add poem"
echo "Roses are pink" > poem.txt
--- steps
1. Show what changed.
--- starter
# Type below

--- tests
test("You typed git diff", () => check(typed("git diff"), "Type: git diff"));
--- hint
`git diff`
--- solution
git diff
```

```exercise
--- lang
git
--- title
Newest save
--- case
What did the newest save change? Show it with `HEAD`.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. Type `git show HEAD`.
--- starter
# Type below

--- tests
test("You typed git show HEAD", () => check(typed("git show HEAD"), "Type: git show HEAD"));
--- hint
`git show HEAD`
--- solution
git show HEAD
```

```exercise
--- lang
git
--- title
Look, then save
--- case
Look, then save: show the change, add it, and commit it as `Add bread`.
--- setup
mkdir notes
cd notes
git init
echo "Milk" > list.txt
git add .
git commit -m "Add list"
echo "Bread" >> list.txt
--- steps
1. `git diff`
2. `git add .`
3. `git commit -m "Add bread"`
--- starter
# Type below

--- tests
test("You looked first", () => check(typed("git diff"), "Start with git diff"));
test("You saved Add bread", () => expect(repo().messages[0]).toBe("Add bread"));
--- hint
Three lines.
--- solution
git diff
git add .
git commit -m "Add bread"
```

```exercise
--- lang
git
--- title
Fix it
--- case
The history command is misspelled. Fix it.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- prompt
Fix the spelling.
--- starter
git logs --oneline
--- tests
test("You typed git log --oneline", () => check(typed("git log --oneline"), "It's log, not logs"));
--- hint
`log` not `logs`.
--- solution
git log --oneline
```
