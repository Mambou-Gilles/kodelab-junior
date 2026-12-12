---
number: 9
title: Branches
tagline: Try ideas without breaking things!
status: full
minutes: 15
---

A **branch** is a safe copy for trying new ideas. `main` stays safe.

## A safe copy

| Branch | Like… |
| --- | --- |
| `main` | Your finished drawing |
| `new-colors` | A copy you try new colours on |

## See your branches

`git branch` lists them. The `*` shows where you are.

```git run
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
--- commands
git branch
```

(The card shows `- main`. Real Git shows `* main`.)

## Make and switch

`git switch -c name` makes a branch and moves onto it.

```git run
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
--- commands
git switch -c new-colors
git branch
```

Names: small letters and dashes. No spaces!

```try
--- lang
git
--- title
New branch
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
--- steps
1. Type `git switch -c faster`
--- starter
# Type below

--- tests
test("You are on faster", () => expect(repo().branch).toBe("faster"));
--- hint
`git switch -c faster`
--- solution
git switch -c faster
```

## main stays safe

Save on your branch. Then go back to main: it hasn't changed!

```git run
--- setup
mkdir site
cd site
git init
echo "black" > colour.txt
git add .
git commit -m "Add colour"
--- commands
git switch -c pink
echo "pink" > colour.txt
git commit -am "Try pink"
git switch main
cat colour.txt
```

`git commit -am` = add and commit in one go.

```try
--- lang
git
--- title
Try it out
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
--- steps
1. `git switch -c faster`
2. `echo "speed = 10" > game.js`
3. `git commit -am "Make faster"`
4. `git switch main`
--- starter
# Type below

--- tests
test("faster has Make faster", () => expect(repo().messagesOf("faster")[0]).toBe("Make faster"));
test("You are back on main, still speed = 5", () => check(repo().branch === "main" && read("game.js") === "speed = 5", "git switch main at the end"));
--- hint
Four lines, in order.
--- solution
git switch -c faster
echo "speed = 10" > game.js
git commit -am "Make faster"
git switch main
```

## Delete a branch

Bad idea? `git branch -D name` throws it away.

## What you learned

- `git branch` = list. `*` = you are here.
- `git switch -c name` = new branch.
- `git switch name` = go to a branch.

```exercise
--- lang
git
--- title
List
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. List the branches.
--- starter
# Type below

--- tests
test("You typed git branch", () => check(typed("git branch"), "Type: git branch"));
--- hint
`git branch`
--- solution
git branch
```

```exercise
--- lang
git
--- title
Gallery branch
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. Make and switch to `add-gallery`.
--- starter
# Type below

--- tests
test("You are on add-gallery", () => expect(repo().branch).toBe("add-gallery"));
--- hint
`git switch -c add-gallery`
--- solution
git switch -c add-gallery
```

```exercise
--- lang
git
--- title
Back home
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git switch -c dark
--- steps
1. Go back to `main`.
--- starter
# Type below

--- tests
test("You are on main", () => expect(repo().branch).toBe("main"));
--- hint
`git switch main`
--- solution
git switch main
```

```exercise
--- lang
git
--- title
Save on a branch
--- setup
mkdir site
cd site
git init
echo "Home" > index.html
git add .
git commit -m "Add home"
git switch -c footer
--- steps
1. `echo "Bye" >> index.html`
2. Commit as `Add footer` (use `-am`).
--- starter
# Type below

--- tests
test("footer has Add footer", () => expect(repo().messagesOf("footer")[0]).toBe("Add footer"));
--- hint
`git commit -am "Add footer"`
--- solution
echo "Bye" >> index.html
git commit -am "Add footer"
```

```exercise
--- lang
git
--- title
No spaces!
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- prompt
Fix the name: use a dash.
--- starter
git switch -c new menu
--- tests
test("You are on new-menu", () => expect(repo().branch).toBe("new-menu"));
--- hint
`new-menu`
--- solution
git switch -c new-menu
```

```exercise
--- lang
git
--- title
Throw it away
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git switch -c bad-idea
echo "y" > y.txt
git add .
git commit -m "Add y"
git switch main
--- steps
1. Delete `bad-idea` with `git branch -D bad-idea`.
--- starter
# Type below

--- tests
test("bad-idea is gone", () => check(!repo().branches.includes("bad-idea"), "git branch -D bad-idea"));
--- hint
Capital `-D`.
--- solution
git branch -D bad-idea
```
