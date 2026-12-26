---
number: 4
title: Add and Commit
tagline: Pack the box, then save!
status: full
minutes: 15
---

Saving takes **two steps**: `git add`, then `git commit`.

## Three places

```video
--- src
git-staging.mp4
--- title
Why do I need git add?
--- length
1 min 30 s
```

| Place | Like… |
| --- | --- |
| Working folder | Your room |
| Staging area | A box you pack (`git add`) |
| Repository | The box is sent (`git commit`) |

```quiz
--- kind
choice
--- question
What is the "box" in Git called?
--- right
The staging area
--- wrong
The bin
The cloud
```

```quiz
--- kind
choice
--- question
What goes in the box?
--- right
Changes you want in your next save
--- wrong
Every file on your computer
Nothing
```

## A new file

New files show in **red**: Git sees them but doesn't save them yet.

```git run
--- setup
mkdir zoo
cd zoo
git init
--- commands
echo "Lion" > animals.txt
git status
```

```quiz
--- kind
choice
--- question
What colour is a new, untracked file in `git status`?
--- right
Red
--- wrong
Green
Gold
```

```quiz
--- kind
choice
--- question
What does untracked mean?
--- right
Git isn't saving that file yet
--- wrong
The file is lost
The file is on GitHub
```

## git add

`git add` puts the file **in the box**. Now it's **green**.

```git run
--- setup
mkdir zoo
cd zoo
git init
echo "Lion" > animals.txt
--- commands
git add animals.txt
git status
```

```try
--- lang
git
--- title
Into the box
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
--- steps
1. Type `git add barn.txt`
2. Type `git status`. Is it green?
--- starter
# Type below

--- tests
test("barn.txt is in the box", () => expect(repo().staged).toContain("barn.txt"));
--- hint
`git add barn.txt`
--- solution
git add barn.txt
git status
```

```quiz
--- kind
fill
--- question
Fill in the gap to put the file in the box.
--- code
git ___ index.html
--- right
`add`
--- wrong
`put`
`box`
```

## git commit

`git commit -m "message"` saves the box. The message says what you did.

```git run
--- setup
mkdir zoo
cd zoo
git init
echo "Lion" > animals.txt
git add animals.txt
--- commands
git commit -m "Add lion"
git status
```

```try
--- lang
git
--- title
Your first save
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
git add barn.txt
--- steps
1. Type `git commit -m "Add barn"`
--- starter
# Type below

--- tests
test("You made the commit Add barn", () => expect(repo().messages[0]).toBe("Add barn"));
--- hint
Put the message in quotes.
--- solution
git commit -m "Add barn"
```

```quiz
--- kind
fill
--- question
Fill in the gap for the message.
--- code
git commit ___ "Add my page"
--- right
`-m`
--- wrong
`-say`
`-msg`
```

## Again and again

Change → `git add` → `git commit`. Repeat!

`git add .` adds **everything** at once.

```try
--- lang
git
--- title
Save a change
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
git add .
git commit -m "Add barn"
--- steps
1. `echo "Horse" >> barn.txt`
2. `git add .`
3. `git commit -m "Add horse"`
--- starter
# Type below

--- tests
test("You saved Add horse", () => expect(repo().messages[0]).toBe("Add horse"));
test("barn.txt has Cow and Horse", () => expect(repo().committed["barn.txt"]).toBe("Cow\nHorse"));
--- hint
Three lines: echo, add, commit.
--- solution
echo "Horse" >> barn.txt
git add .
git commit -m "Add horse"
```

```quiz
--- kind
choice
--- question
What is the loop?
--- right
Change, add, commit, again
--- wrong
Commit, delete, cry
Init, init, init
```

## Oops!

| Mistake | Fix |
| --- | --- |
| Commit without add | `git add` first |
| No quotes: `-m Add barn` | `-m "Add barn"` |

```quiz
--- kind
choice
--- question
Your new file isn't in your commit. Why?
--- right
You forgot `git add`
--- wrong
Commits hate new files
The file is too small
```

```quiz
--- kind
choice
--- question
Which adds every changed file?
--- right
`git add .`
--- wrong
`git add everything!`
`git all`
```

## What you learned

- `git add` = put in the box.
- `git commit -m "..."` = save the box.
- `git status`: red = not added, green = ready.

```exercise
--- lang
git
--- title
Add it
--- case
You drew a cat. Put `cat.txt` in the box (the staging area).
--- setup
mkdir pets
cd pets
git init
echo "Meow" > cat.txt
--- steps
1. Add `cat.txt`.
--- starter
# Type below

--- tests
test("cat.txt is in the box", () => expect(repo().staged).toContain("cat.txt"));
--- hint
`git add cat.txt`
--- solution
git add cat.txt
```

```exercise
--- lang
git
--- title
Save it
--- case
The cat is in the box. Save it: commit with the message `Add cat`.
--- setup
mkdir pets
cd pets
git init
echo "Meow" > cat.txt
git add cat.txt
--- steps
1. Commit with the message `Add cat`.
--- starter
# Type below

--- tests
test("You saved Add cat", () => expect(repo().messages[0]).toBe("Add cat"));
--- hint
`git commit -m "Add cat"`
--- solution
git commit -m "Add cat"
```

```exercise
--- lang
git
--- title
Add and save
--- case
Save the dog drawing: add `dog.txt`, then commit it as `Add dog`.
--- setup
mkdir pets
cd pets
git init
echo "Woof" > dog.txt
--- steps
1. Add `dog.txt`.
2. Commit it as `Add dog`.
--- starter
# Type below

--- tests
test("You saved Add dog", () => expect(repo().messages[0]).toBe("Add dog"));
--- hint
`git add dog.txt`, then `git commit -m "Add dog"`.
--- solution
git add dog.txt
git commit -m "Add dog"
```

```exercise
--- lang
git
--- title
All at once
--- case
Add all the instrument files at once, then commit them as `Add instruments`.
--- setup
mkdir band
cd band
git init
echo "Drums" > drums.txt
echo "Piano" > piano.txt
--- steps
1. Type `git add .`
2. Commit as `Add instruments`.
--- starter
# Type below

--- tests
test("Both files are saved", () => expect(Object.keys(repo().committed).sort()).toEqual(["drums.txt", "piano.txt"]));
--- hint
`git add .` then commit.
--- solution
git add .
git commit -m "Add instruments"
```

```exercise
--- lang
git
--- title
Why won't it save?
--- case
The save fails, because nothing is in the box! Add the missing line before the commit.
--- setup
mkdir notes
cd notes
git init
echo "Paint" > todo.txt
--- prompt
Run it. It fails! Add the missing line.
--- starter
git commit -m "Add to-do"
--- tests
test("You saved Add to-do", () => expect(repo().messages[0]).toBe("Add to-do"));
--- hint
`git add todo.txt` first.
--- solution
git add todo.txt
git commit -m "Add to-do"
```

```exercise
--- lang
git
--- title
From scratch
--- case
Make a website from nothing: a repository called `site`, a file `index.html` holding `<h1>Hi</h1>`, then add it and commit it as `Add home page`.
--- steps
1. Make a repo called `site`.
2. `echo "<h1>Hi</h1>" > index.html`
3. Add it and commit as `Add home page`.
--- starter
# Type below

--- tests
test("site has the commit Add home page", () => check(repo().dir === "~/site" && repo().messages[0] === "Add home page", "Make the repo, the file, then add and commit"));
--- hint
mkdir, cd, git init, echo, add, commit.
--- solution
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
git add index.html
git commit -m "Add home page"
```
