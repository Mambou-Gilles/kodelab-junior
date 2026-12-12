---
number: 1
title: What is Git?
tagline: Save points for your code!
status: full
minutes: 15
---

**Git** saves your projects, like save points in a game. Mess up? Go back!

## Save points

| In a game | In Git |
| --- | --- |
| Save point | **Commit** |
| Your saved game file | **Repository** (repo) |
| Load an old save | Go back to an old commit |

Every save remembers **what** changed and **when**.

## The terminal

You talk to Git by **typing commands** in a **terminal**.

- Type one command.
- Press Enter.
- The computer answers.

This page has a **pretend terminal**. You can't break anything!

Type **one command per line**. Every Git command starts with `git`.

```git run
git --version
git help
```

```try
--- lang
git
--- title
Say hi to Git
--- steps
1. Type `git --version`
2. Press **Run commands**, then **Check**.
--- starter
# Type below

--- tests
test("You asked Git for its version", () => check(typed("git --version"), "Type: git --version"));
--- hint
Two dashes: `--version`
--- solution
git --version
```

## Folders

| Command | Means |
| --- | --- |
| `pwd` | Where am I? |
| `ls` | What's here? |
| `mkdir games` | Make a folder called games |
| `cd games` | Go into games |
| `cd ..` | Go back out |

```git run
mkdir games
ls
cd games
pwd
```

```try
--- lang
git
--- title
Make a folder
--- steps
1. Type `mkdir art`
2. Type `cd art`
--- starter
# Type below

--- tests
test("There is an art folder", () => check(isFolder("~/art"), "Type: mkdir art"));
test("You are inside art", () => expect(cwd()).toBe("~/art"));
--- hint
Two lines: `mkdir art` then `cd art`.
--- solution
mkdir art
cd art
```

## Files

| Command | Means |
| --- | --- |
| `echo "Hi" > a.txt` | Put **Hi** in a.txt |
| `echo "Bye" >> a.txt` | Add a line **Bye** |
| `cat a.txt` | Show a.txt |

```git run
echo "Cat" > pets.txt
echo "Dog" >> pets.txt
cat pets.txt
```

```try
--- lang
git
--- title
Write a file
--- steps
1. Type `echo "Pizza" > food.txt`
2. Type `cat food.txt`
--- starter
# Type below

--- tests
test("food.txt says Pizza", () => expect(read("food.txt")).toBe("Pizza"));
test("You showed it with cat", () => check(typed("cat food.txt"), "Type: cat food.txt"));
--- hint
Use straight quotes `" "`.
--- solution
echo "Pizza" > food.txt
cat food.txt
```

## Oops!

| Mistake | Fix |
| --- | --- |
| `git comit` | Check the spelling |
| `PWD` | Small letters: `pwd` |

Read the red messages. They help!

## What you learned

- Git makes **save points** called **commits**.
- You type commands in a **terminal**.
- `mkdir`, `cd`, `ls`, `pwd`, `echo`, `cat`.

```exercise
--- lang
git
--- title
Git version
--- steps
1. Type `git --version`
--- starter
# Type below

--- tests
test("You asked for the version", () => check(typed("git --version"), "Type: git --version"));
--- hint
`git --version`
--- solution
git --version
```

```exercise
--- lang
git
--- title
Where am I?
--- steps
1. Type `pwd`
--- starter
# Type below

--- tests
test("You typed pwd", () => check(typed("pwd"), "Type: pwd"));
--- hint
`pwd`
--- solution
pwd
```

```exercise
--- lang
git
--- title
A music folder
--- steps
1. Type `mkdir music`
2. Type `cd music`
--- starter
# Type below

--- tests
test("You are inside music", () => expect(cwd()).toBe("~/music"));
--- hint
`mkdir music` then `cd music`.
--- solution
mkdir music
cd music
```

```exercise
--- lang
git
--- title
Look around
--- setup
mkdir toys
mkdir books
--- steps
1. Type `ls` to see the folders.
--- starter
# Type below

--- tests
test("You typed ls", () => check(typed("ls"), "Type: ls"));
--- hint
`ls`
--- solution
ls
```

```exercise
--- lang
git
--- title
Two lines
--- steps
1. Type `echo "Red" > colours.txt`
2. Type `echo "Blue" >> colours.txt`
--- starter
# Type below

--- tests
test("colours.txt has Red and Blue", () => expect(read("colours.txt")).toBe("Red\nBlue"));
--- hint
One `>` then two `>>`.
--- solution
echo "Red" > colours.txt
echo "Blue" >> colours.txt
```

```exercise
--- lang
git
--- title
Fix it
--- prompt
Fix the spelling so you make a folder called `robots`.
--- starter
mkdri robots
--- tests
test("There is a robots folder", () => check(isFolder("~/robots"), "It's mkdir"));
--- hint
`mkdir`, not `mkdri`.
--- solution
mkdir robots
```
