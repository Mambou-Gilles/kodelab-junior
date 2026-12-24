---
number: 3
title: Your First Repository
tagline: A folder that remembers!
status: full
minutes: 15
---

A **repository** (or **repo**) is a folder that Git looks after.

## A project folder

One project = one folder.

```git run
mkdir my-site
cd my-site
```

```quiz
--- kind
choice
--- question
What is a repository?
--- right
A project folder that Git watches
--- wrong
A drawer
A type of file
```

```quiz
--- kind
choice
--- question
Where should you make a repository?
--- right
In one project's folder
--- wrong
In your whole computer
In the bin
```

## git init

`git init` turns the folder **you are in** into a repository.

```git run
mkdir my-site
cd my-site
git init
```

See `(main)` in the prompt? That means: this is a repo!

```try
--- lang
git
--- title
Make a repo
--- steps
1. `mkdir space-game`
2. `cd space-game`
3. `git init`
--- starter
# Type below

--- tests
test("space-game is a repository", () => expect(repo().dir).toBe("~/space-game"));
--- hint
Go into the folder **before** `git init`.
--- solution
mkdir space-game
cd space-game
git init
```

```quiz
--- kind
choice
--- question
What does `git init` do?
--- right
Starts Git in this folder
--- wrong
Uploads to GitHub
Deletes the folder
```

## The hidden .git folder

Git keeps your saves in a hidden folder called `.git`.

| Command | Shows |
| --- | --- |
| `ls` | normal files |
| `ls -a` | **all** files, even hidden ones |

**Never** touch the `.git` folder!

```git run
mkdir my-site
cd my-site
git init
ls -a
```

```try
--- lang
git
--- title
Find .git
--- setup
mkdir diary
cd diary
git init
--- steps
1. Type `ls -a`
--- starter
# Type below

--- tests
test("You typed ls -a", () => check(typed("ls -a"), "Type: ls -a"));
--- hint
`ls -a`
--- solution
ls -a
```

```quiz
--- kind
choice
--- question
Where does Git keep its save points?
--- right
In the hidden `.git` folder
--- wrong
On the desktop
In a photo
```

## git status

`git status` tells you what Git sees. You'll use it **a lot**!

```git run
mkdir my-site
cd my-site
git init
git status
```

```try
--- lang
git
--- title
Ask Git
--- setup
mkdir comic
cd comic
git init
--- steps
1. Type `git status`
--- starter
# Type below

--- tests
test("You typed git status", () => check(typed("git status"), "Type: git status"));
--- hint
`git status`
--- solution
git status
```

```quiz
--- kind
choice
--- question
What does `git status` tell you?
--- right
What's new or changed
--- wrong
The weather
The time
```

## Oops!

| Mistake | Fix |
| --- | --- |
| `git init` before `cd` | `cd` into the folder first |
| `not a git repository` | You're in the wrong folder: `cd` into it |

```quiz
--- kind
choice
--- question
`git status` says "not a git repository". What's wrong?
--- right
You didn't run `git init` in this folder
--- wrong
Git is sad
The file is too big
```

```quiz
--- kind
choice
--- question
Should you run `git init` in your home folder?
--- right
No, only in a project folder
--- wrong
Yes, always
Every day
```

## What you learned

- `git init` makes a repository.
- Saves live in the hidden `.git` folder.
- `git status` shows what Git sees.

```exercise
--- lang
git
--- title
Homework repo
--- case
Let Git watch your homework: make a folder called `homework`, go into it, and make it a repository.
--- steps
1. Make a folder `homework`, go in, and `git init`.
--- starter
# Type below

--- tests
test("homework is a repository", () => expect(repo().dir).toBe("~/homework"));
--- hint
`mkdir homework`, `cd homework`, `git init`
--- solution
mkdir homework
cd homework
git init
```

```exercise
--- lang
git
--- title
It's already there
--- case
The folder `poems` is already there. Go into it and make it a repository.
--- setup
mkdir poems
--- steps
1. Go into `poems`.
2. Type `git init`.
--- starter
# Type below

--- tests
test("poems is a repository", () => expect(repo().dir).toBe("~/poems"));
--- hint
`cd poems`, `git init`
--- solution
cd poems
git init
```

```exercise
--- lang
git
--- title
All files
--- case
Git's folder is hidden. Show all the files, even the hidden ones.
--- setup
mkdir robot
cd robot
git init
--- steps
1. Show all files, even hidden ones.
--- starter
# Type below

--- tests
test("You typed ls -a", () => check(typed("ls -a"), "Type: ls -a"));
--- hint
`ls -a`
--- solution
ls -a
```

```exercise
--- lang
git
--- title
Status check
--- case
Ask Git what it sees: check the status.
--- setup
mkdir farm
cd farm
git init
--- steps
1. Type `git status`.
--- starter
# Type below

--- tests
test("You typed git status", () => check(typed("git status"), "Type: git status"));
--- hint
`git status`
--- solution
git status
```

```exercise
--- lang
git
--- title
Wrong order
--- case
These lines are in the wrong order. Put them in the right order, so `band` becomes the repository.
--- prompt
Put the lines in the right order, so `band` becomes the repository.
--- starter
git init
mkdir band
cd band
--- tests
test("band is a repository", () => check(ran().indexOf("git init") > ran().indexOf("cd band") && repo("~/band").dir === "~/band", "git init goes last"));
--- hint
`mkdir`, `cd`, then `git init`.
--- solution
mkdir band
cd band
git init
```

```exercise
--- lang
git
--- title
A repo with a file
--- case
Start a recipe book: make a repository called `recipes`, put `Pizza` into `food.txt` inside it, then check the status.
--- steps
1. Make a repo called `recipes`.
2. Inside it: `echo "Pizza" > food.txt`
3. Type `git status`.
--- starter
# Type below

--- tests
test("recipes is a repository with food.txt", () => check(repo().dir === "~/recipes" && read("~/recipes/food.txt") === "Pizza", "Make the repo, then the file inside it"));
test("You typed git status", () => check(typed("git status"), "End with git status"));
--- hint
`mkdir`, `cd`, `git init`, `echo`, `git status`.
--- solution
mkdir recipes
cd recipes
git init
echo "Pizza" > food.txt
git status
```
