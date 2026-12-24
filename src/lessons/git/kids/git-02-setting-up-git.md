---
number: 2
title: Setting Up Git
tagline: Get Git ready in 3 steps!
status: full
minutes: 15
---

Three steps, and you only do them **once**.

## Install Git

Get Git free from **git-scm.com**.

| Computer | How |
| --- | --- |
| Windows | Download Git for Windows. It gives you **Git Bash**. |
| Mac | Open **Terminal**, type `git --version`. The Mac offers to install it. |

Ask a grown-up before you install things!

```quiz
--- kind
choice
--- question
Is Git free?
--- right
Yes
--- wrong
No
Only for grown-ups
```

```quiz
--- kind
choice
--- question
Which command checks that Git is there?
--- right
`git --version`
--- wrong
`git hello`
`git yes`
```

## Open the terminal

| Computer | Open |
| --- | --- |
| Windows | **Git Bash** |
| Mac | **Terminal** |
| VS Code | **Terminal → New Terminal** |

Check that Git is there:

```git run
git --version
```

```quiz
--- kind
choice
--- question
Where can you find a terminal while coding?
--- right
In VS Code
--- wrong
In a photo
In the bin
```

```quiz
--- kind
choice
--- question
On Windows, which app has Git in it?
--- right
Git Bash
--- wrong
Paint
Notepad
```

## Tell Git your name

Git writes your name on every save.

```git run
--- setup
@noconfig
--- commands
git config --global user.name "Sam"
git config --global user.email "sam@example.com"
git config user.name
```

Use a **pretend** email, like `sam@example.com`. Keep your real one private!

```try
--- lang
git
--- title
Tell Git your name
--- setup
@noconfig
--- steps
1. Type `git config --global user.name "Zara"` (use your nickname if you like).
2. Type `git config --global user.email "zara@example.com"`
--- starter
# Type below

--- tests
test("Git knows a name", () => check(config("user.name"), "Set user.name"));
test("Git knows an email", () => check((config("user.email") || "").includes("@"), "Set user.email"));
--- hint
Two lines that start with `git config --global`.
--- solution
git config --global user.name "Zara"
git config --global user.email "zara@example.com"
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
git config --global user.___ "Sam"
--- right
`name`
--- wrong
`me`
`who`
```

## Check it

`git config --list` shows what Git saved.

```try
--- lang
git
--- title
Check your settings
--- setup
@noconfig
git config --global user.name "Sam"
git config --global user.email "sam@example.com"
--- steps
1. Type `git config --list`
--- starter
# Type below

--- tests
test("You listed the settings", () => check(typed("git config --list"), "Type: git config --list"));
--- hint
Two dashes: `--list`
--- solution
git config --list
```

```quiz
--- kind
choice
--- question
Which shows the name Git is using?
--- right
`git config user.name`
--- wrong
`git name?`
`git who`
```

## Oops!

| Mistake | Fix |
| --- | --- |
| `-global` | Two dashes: `--global` |
| `username` | Use a dot: `user.name` |
| `Sam Lee` with no quotes | `"Sam Lee"` |

```quiz
--- kind
choice
--- question
Git doesn't know your name. What happens when you commit?
--- right
Git asks you to tell it your name first
--- wrong
It works anyway
It deletes your code
```

```quiz
--- kind
choice
--- question
Why does Git want your name?
--- right
To show who made each save
--- wrong
To call you
To send you gifts
```

## What you learned

- Get Git from **git-scm.com**.
- Open a terminal.
- `git config --global user.name` and `user.email`.

```exercise
--- lang
git
--- title
Is Git there?
--- case
Is Git ready? Ask Git for its version.
--- steps
1. Type `git --version`
--- starter
# Type below

--- tests
test("You checked the version", () => check(typed("git --version"), "Type: git --version"));
--- hint
`git --version`
--- solution
git --version
```

```exercise
--- lang
git
--- title
Name: Mia
--- case
Git signs every save with your name. Set your name to `Mia`.
--- setup
@noconfig
--- steps
1. Set your name to `Mia`.
--- starter
# Type below

--- tests
test("The name is Mia", () => expect(config("user.name")).toBe("Mia"));
--- hint
`git config --global user.name "Mia"`
--- solution
git config --global user.name "Mia"
```

```exercise
--- lang
git
--- title
Email for Mia
--- case
Git needs an email too. Set it to `mia@example.com`.
--- setup
@noconfig
git config --global user.name "Mia"
--- steps
1. Set the email to `mia@example.com`.
--- starter
# Type below

--- tests
test("The email is mia@example.com", () => expect(config("user.email")).toBe("mia@example.com"));
--- hint
Like the name, but `user.email`.
--- solution
git config --global user.email "mia@example.com"
```

```exercise
--- lang
git
--- title
Two names
--- case
Leo has two names. Set the name to `Leo Diaz` (use quotes, so Git keeps both words).
--- setup
@noconfig
--- steps
1. Set your name to `Leo Diaz`. Use quotes!
--- starter
# Type below

--- tests
test("The name is Leo Diaz", () => expect(config("user.name")).toBe("Leo Diaz"));
--- hint
`git config --global user.name "Leo Diaz"`
--- solution
git config --global user.name "Leo Diaz"
```

```exercise
--- lang
git
--- title
What's my name?
--- case
Which name does Git know? Show the saved name.
--- setup
git config --global user.name "Captain Code"
--- steps
1. Type `git config user.name` to see the saved name.
--- starter
# Type below

--- tests
test("You showed the name", () => check(typed(/^git config (--global )?user\.name$/), "Type: git config user.name"));
--- hint
`git config user.name`
--- solution
git config user.name
```

```exercise
--- lang
git
--- title
Fix it
--- case
The command has only one dash, but it needs two. Fix it so the name is set to `Ava`.
--- setup
@noconfig
--- prompt
Fix the dashes so the name is set to `Ava`.
--- starter
git config -global user.name "Ava"
--- tests
test("The name is Ava", () => expect(config("user.name")).toBe("Ava"));
--- hint
Two dashes: `--global`
--- solution
git config --global user.name "Ava"
```
