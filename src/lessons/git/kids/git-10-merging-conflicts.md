---
number: 10
title: Merging and Conflicts
tagline: Bring your ideas back home!
status: full
minutes: 15
---

Your idea worked! **Merge** it into main.

## Merge

```video
--- src
git-branches.mp4
--- title
Try ideas without breaking main
--- length
1 min 46 s
```

1. Go to main: `git switch main`
2. Merge the branch: `git merge branch-name`

```git run
--- setup
mkdir site
cd site
git init
echo "black" > colour.txt
git add .
git commit -m "Add colour"
git switch -c purple
echo "purple" > colour.txt
git commit -am "Make it purple"
--- commands
git switch main
git merge purple
cat colour.txt
```

```try
--- lang
git
--- title
Bring it home
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
git switch -c faster
echo "speed = 10" > game.js
git commit -am "Make faster"
--- steps
1. `git switch main`
2. `git merge faster`
--- starter
# Type below

--- tests
test("main has speed = 10", () => check(repo().branch === "main" && read("game.js") === "speed = 10", "Switch to main, then merge faster"));
--- hint
Two lines.
--- solution
git switch main
git merge faster
```

```quiz
--- kind
choice
--- question
How do you bring `new-idea` into `main`?
--- right
Switch to `main`, then `git merge new-idea`
--- wrong
`git merge main` on `main`
Copy every file by hand
```

## Conflicts

Both branches changed the **same line**? Git asks you to choose. That's a **conflict**.

```git run
--- setup
mkdir site
cd site
git init
echo "black" > colour.txt
git add .
git commit -m "Add colour"
git switch -c blue
echo "blue" > colour.txt
git commit -am "Make it blue"
git switch main
echo "green" > colour.txt
git commit -am "Make it green"
--- commands
git merge blue
cat colour.txt
```

| Marker | Means |
| --- | --- |
| `<<<<<<< HEAD` | your version starts |
| `=======` | the middle |
| `>>>>>>> blue` | the other version ends |

```quiz
--- kind
choice
--- question
What is a conflict?
--- right
Two branches changed the same line differently
--- wrong
Two people arguing
A broken computer
```

```quiz
--- kind
choice
--- question
What do `<<<<<<<` and `>>>>>>>` mean?
--- right
Git shows you the lines that clash
--- wrong
The file is gone
A secret code
```

## Fix it

1. Write the file the way you want (no markers!).
2. `git add` the file.
3. `git commit`.

```try
--- lang
git
--- title
Pick Saturday
--- setup
mkdir party
cd party
git init
echo "Friday" > day.txt
git add .
git commit -m "Add day"
git switch -c sat
echo "Saturday" > day.txt
git commit -am "Pick Saturday"
git switch main
echo "Sunday" > day.txt
git commit -am "Pick Sunday"
git merge sat
--- prompt
There's a conflict. **Saturday** wins!
--- steps
1. `echo "Saturday" > day.txt`
2. `git add day.txt`
3. `git commit -m "Merge sat"`
--- starter
# Type below

--- tests
test("day.txt says Saturday", () => expect(read("day.txt")).toBe("Saturday"));
test("The merge is done", () => check(!repo().merging, "Add and commit"));
--- hint
Three lines.
--- solution
echo "Saturday" > day.txt
git add day.txt
git commit -m "Merge sat"
```

Scared? `git merge --abort` cancels the merge.

```quiz
--- kind
choice
--- question
How do you finish fixing a conflict?
--- right
Choose the lines you want, then `git add` and `git commit`
--- wrong
Delete the file
Turn off the computer
```

## What you learned

- `git merge name` brings a branch **into the one you're on**.
- Conflict? Fix the file → `git add` → `git commit`.
- `git merge --abort` = cancel.

```exercise
--- lang
git
--- title
Merge it
--- case
The About page is ready. Merge `about` into main.
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
git switch -c about
echo "About" > about.html
git add .
git commit -m "Add about"
git switch main
--- steps
1. Merge `about` into main.
--- starter
# Type below

--- tests
test("about.html is on main", () => check(exists("about.html") && repo().branch === "main", "git merge about"));
--- hint
`git merge about`
--- solution
git merge about
```

```exercise
--- lang
git
--- title
Switch first
--- case
You're on the `shop` branch. Go to `main` first, then merge `shop`.
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
git switch -c shop
echo "Shop" > shop.html
git add .
git commit -m "Add shop"
--- prompt
You're on `shop`. Go to main, then merge.
--- starter
# Type below

--- tests
test("main has the shop page", () => check(repo().branch === "main" && repo().messagesOf("main")[0] === "Add shop", "git switch main, git merge shop"));
--- hint
`git switch main`, `git merge shop`.
--- solution
git switch main
git merge shop
```

```exercise
--- lang
git
--- title
Tidy up
--- case
Branch `y` is merged. Tidy up: delete it with `git branch -d y`.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git switch -c y
echo "y" > y.txt
git add .
git commit -m "Add y"
git switch main
git merge y
--- steps
1. Delete the merged branch `y` with `git branch -d y`.
--- starter
# Type below

--- tests
test("y is deleted", () => check(!repo().branches.includes("y"), "git branch -d y"));
--- hint
`git branch -d y`
--- solution
git branch -d y
```

```exercise
--- lang
git
--- title
Keep Birds
--- case
Conflict! Both versions changed the title, and **Birds** wins. Make the file say `Title: Birds`, add it and commit.
--- setup
mkdir site
cd site
git init
echo "Cats" > title.txt
git add .
git commit -m "Add title"
git switch -c dogs
echo "Dogs" > title.txt
git commit -am "Dogs"
git switch main
echo "Birds" > title.txt
git commit -am "Birds"
git merge dogs
--- prompt
Conflict! **Birds** wins.
--- starter
# Type below

--- tests
test("title.txt says Birds and the merge is done", () => check(read("title.txt") === "Birds" && !repo().merging, "echo, add, commit"));
--- hint
`echo "Birds" > title.txt`, `git add title.txt`, `git commit -m "Merge dogs"`.
--- solution
echo "Birds" > title.txt
git add title.txt
git commit -m "Merge dogs"
```

```exercise
--- lang
git
--- title
Cancel!
--- case
You're not ready for this conflict. Cancel the merge.
--- setup
mkdir site
cd site
git init
echo "A" > letter.txt
git add .
git commit -m "Add A"
git switch -c b
echo "B" > letter.txt
git commit -am "B"
git switch main
echo "C" > letter.txt
git commit -am "C"
git merge b
--- steps
1. Cancel the merge.
--- starter
# Type below

--- tests
test("The merge is cancelled", () => check(!repo().merging, "git merge --abort"));
--- hint
`git merge --abort`
--- solution
git merge --abort
```

```exercise
--- lang
git
--- title
You forgot add
--- case
The save fails because the fixed file isn't in the box. Add the missing line before the commit.
--- setup
mkdir site
cd site
git init
echo "red" > theme.txt
git add .
git commit -m "Add theme"
git switch -c blue
echo "blue" > theme.txt
git commit -am "Blue"
git switch main
echo "green" > theme.txt
git commit -am "Green"
git merge blue
echo "blue" > theme.txt
--- prompt
Run it. Fix it by adding the missing line.
--- starter
git commit -m "Merge blue"
--- tests
test("The merge is done", () => check(!repo().merging, "git add theme.txt first"));
--- hint
`git add theme.txt` before the commit.
--- solution
git add theme.txt
git commit -m "Merge blue"
```
