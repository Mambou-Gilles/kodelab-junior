---
number: 7
title: Undoing Mistakes
tagline: Oops? No problem!
status: full
minutes: 15
---

Everyone makes mistakes. Git can fix them!

## Which undo?

| Oops | Command |
| --- | --- |
| I changed a file (not added) | `git restore file` |
| I added the wrong file | `git restore --staged file` |
| I committed a mistake | `git revert HEAD` |

```quiz
--- kind
choice
--- question
You broke a file and didn't add it yet. Which undo?
--- right
`git restore file`
--- wrong
`git revert`
`git push`
```

```quiz
--- kind
choice
--- question
Which undo makes a new commit that cancels an old one?
--- right
`git revert`
--- wrong
`git restore`
`git add`
```

## Undo file changes

`git restore` puts a file back to the last save.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>My Site</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
echo "oops" > index.html
git restore index.html
cat index.html
```

Careful: your changes are gone for ever!

```try
--- lang
git
--- title
Save the recipe
--- setup
mkdir kitchen
cd kitchen
git init
echo "Flour, eggs, milk" > recipe.txt
git add .
git commit -m "Add recipe"
echo "Mud and worms" > recipe.txt
--- steps
1. Type `git restore recipe.txt`
2. Type `cat recipe.txt`
--- starter
# Type below

--- tests
test("The recipe is back", () => expect(read("recipe.txt")).toBe("Flour, eggs, milk"));
--- hint
`git restore recipe.txt`
--- solution
git restore recipe.txt
cat recipe.txt
```

```quiz
--- kind
choice
--- question
What does `git restore index.html` do?
--- right
Puts the file back to the last save
--- wrong
Deletes it forever
Uploads it
```

## Out of the box

`git restore --staged` takes a file **out of the box**. The file stays.

```try
--- lang
git
--- title
Not this one
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "secret" > plans.txt
git add plans.txt
--- steps
1. Type `git restore --staged plans.txt`
--- starter
# Type below

--- tests
test("plans.txt is out of the box", () => check(!repo().staged.includes("plans.txt"), "git restore --staged plans.txt"));
test("plans.txt still exists", () => check(exists("plans.txt"), "Use --staged"));
--- hint
Two dashes: `--staged`
--- solution
git restore --staged plans.txt
```

```quiz
--- kind
choice
--- question
Which takes a file out of the box but keeps your changes?
--- right
`git restore --staged file`
--- wrong
`git restore file`
`git commit`
```

## Undo a commit

`git revert HEAD` makes a **new** save that undoes the newest one. Safe!

```try
--- lang
git
--- title
Undo the commit
--- setup
mkdir game
cd game
git init
echo "lives = 3" > game.js
git add .
git commit -m "Add lives"
echo "lives = 0" > game.js
git add .
git commit -m "Change lives to zero"
--- steps
1. Type `git revert HEAD`
2. Type `cat game.js`
--- starter
# Type below

--- tests
test("lives is 3 again", () => expect(read("game.js")).toBe("lives = 3"));
--- hint
`git revert HEAD`
--- solution
git revert HEAD
cat game.js
```

```quiz
--- kind
choice
--- question
Is `git revert` safe to use?
--- right
Yes: it adds a new commit and keeps history
--- wrong
No, it deletes everything
Only at night
```

## What you learned

- `git restore file` = undo changes.
- `git restore --staged file` = out of the box.
- `git revert HEAD` = undo the newest commit, safely.

```exercise
--- lang
git
--- title
Typo away
--- case
Oops, a typo in `index.html`! Put it back the way it was saved.
--- setup
mkdir site
cd site
git init
echo "Welcome" > index.html
git add .
git commit -m "Add welcome"
echo "Wlecome" > index.html
--- steps
1. Put `index.html` back.
--- starter
# Type below

--- tests
test("index.html says Welcome", () => expect(read("index.html")).toBe("Welcome"));
--- hint
`git restore index.html`
--- solution
git restore index.html
```

```exercise
--- lang
git
--- title
Unstage
--- case
`test.txt` went in the box by mistake. Take it out of the box.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
echo "test" > test.txt
git add test.txt
--- steps
1. Take `test.txt` out of the box.
--- starter
# Type below

--- tests
test("test.txt is not in the box", () => check(!repo().staged.includes("test.txt"), "git restore --staged test.txt"));
--- hint
`git restore --staged test.txt`
--- solution
git restore --staged test.txt
```

```exercise
--- lang
git
--- title
Revert
--- case
The newest save was a mistake. Undo it safely.
--- setup
mkdir site
cd site
git init
echo "white" > colour.txt
git add .
git commit -m "Add colour"
echo "black" > colour.txt
git add .
git commit -m "Make it black"
--- steps
1. Undo the newest commit.
--- starter
# Type below

--- tests
test("colour.txt says white", () => expect(read("colour.txt")).toBe("white"));
--- hint
`git revert HEAD`
--- solution
git revert HEAD
```

```exercise
--- lang
git
--- title
Restore everything
--- case
Both files got broken. Fix them both with one command.
--- setup
mkdir site
cd site
git init
echo "a" > a.txt
echo "b" > b.txt
git add .
git commit -m "Add files"
echo "broken" > a.txt
echo "broken" > b.txt
--- steps
1. Type `git restore .` to fix both.
--- starter
# Type below

--- tests
test("Both files are fixed", () => check(read("a.txt") === "a" && read("b.txt") === "b", "git restore ."));
--- hint
The dot means everything.
--- solution
git restore .
```

```exercise
--- lang
git
--- title
Check first
--- case
Something's wrong in `notes.txt`. Look at the change first, then restore `notes.txt`.
--- setup
mkdir notes
cd notes
git init
echo "Meet at 3" > notes.txt
git add .
git commit -m "Add notes"
echo "asdfgh" > notes.txt
--- steps
1. `git diff` to look.
2. `git restore notes.txt` to fix.
--- starter
# Type below

--- tests
test("You looked with git diff", () => check(typed("git diff"), "Start with git diff"));
test("notes.txt is fixed", () => expect(read("notes.txt")).toBe("Meet at 3"));
--- hint
Two lines.
--- solution
git diff
git restore notes.txt
```

```exercise
--- lang
git
--- title
Out and away
--- case
A bad change to `index.html` is in the box. Take it out, then throw it away.
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
echo "Hmoe" > index.html
git add .
--- prompt
The bad change is in the box. Take it out, then throw it away.
--- starter
# Type below

--- tests
test("index.html says Home", () => expect(read("index.html")).toBe("Home"));
test("Nothing is left to commit", () => check(repo().clean, "Use both restore commands"));
--- hint
`git restore --staged index.html`, then `git restore index.html`.
--- solution
git restore --staged index.html
git restore index.html
```
