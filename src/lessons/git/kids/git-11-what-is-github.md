---
number: 11
title: What is GitHub?
tagline: A home for your code online!
status: full
minutes: 15
---

## Git vs GitHub

| Git | GitHub |
| --- | --- |
| A program | A website |
| On your computer | On the internet |
| Saves your history | Keeps a copy online to share |

```quiz
--- kind
choice
--- question
What is GitHub?
--- right
A website that keeps your Git projects online
--- wrong
The same as Git
A game
```

```quiz
--- kind
choice
--- question
Where does Git work?
--- right
On your computer
--- wrong
Only on GitHub
In the sky
```

## Why GitHub?

- **Back-up**: safe if your computer breaks.
- **Share**: send a link.
- **Teamwork**: build with friends.
- **Websites**: free with GitHub Pages!

```quiz
--- kind
choice
--- question
Why put code on GitHub?
--- right
To back it up and share it
--- wrong
To make it slower
To hide it forever
```

```quiz
--- kind
choice
--- question
Which GitHub tool puts a website online for free?
--- right
GitHub Pages
--- wrong
GitHub Music
GitHub TV
```

## Your account

**Under 13?** Ask a grown-up to help. GitHub's rules say you must be 13 or older.

- Pick a fun username, not your real name.
- Never share your address, school or phone.

```quiz
--- kind
choice
--- question
If you're under 13, what should you do before using GitHub?
--- right
Ask a grown-up to help
--- wrong
Make an account alone
Say you're older
```

```quiz
--- kind
choice
--- question
What should your username **not** show?
--- right
Your full name or where you live
--- wrong
A fun word
Your favourite animal
```

## README.md

`README.md` is your project's front page. It uses **Markdown**:

| Type | Get |
| --- | --- |
| `# Title` | big heading |
| `- item` | bullet point |
| `**word**` | **bold** |

```git run
--- setup
mkdir game
cd game
git init
--- commands
echo "# Space Game" > README.md
echo "Dodge the asteroids!" >> README.md
cat README.md
```

```try
--- lang
git
--- title
Write a README
--- setup
mkdir quiz
cd quiz
git init
--- steps
1. `echo "# Quiz App" > README.md`
2. `echo "A fun animal quiz." >> README.md`
--- starter
# Type below

--- tests
test("README.md has the heading and a line", () => expect(read("README.md")).toBe("# Quiz App\nA fun animal quiz."));
--- hint
`>` then `>>`.
--- solution
echo "# Quiz App" > README.md
echo "A fun animal quiz." >> README.md
```

```try
--- lang
git
--- title
Save the README
--- setup
mkdir quiz
cd quiz
git init
echo "# Quiz App" > README.md
--- steps
1. Add `README.md`.
2. Commit as `Add README`.
--- starter
# Type below

--- tests
test("README is saved", () => expect(repo().messages[0]).toBe("Add README"));
--- hint
`git add README.md`, `git commit -m "Add README"`.
--- solution
git add README.md
git commit -m "Add README"
```

```quiz
--- kind
choice
--- question
What is `README.md`?
--- right
The front page that explains your project
--- wrong
A secret file
A virus
```

## Where does it live?

`git remote -v` shows the GitHub address.

```git run
--- setup
@github sam/my-site
git clone https://github.com/sam/my-site.git
cd my-site
--- commands
git remote -v
```

```try
--- lang
git
--- title
Find the address
--- setup
@github kodelab/weather
git clone https://github.com/kodelab/weather.git
cd weather
--- steps
1. Type `git remote -v`
--- starter
# Type below

--- tests
test("You typed git remote -v", () => check(typed("git remote -v"), "Type: git remote -v"));
--- hint
`git remote -v`
--- solution
git remote -v
```

```quiz
--- kind
choice
--- question
What is `origin`?
--- right
The name for your project's address on GitHub
--- wrong
Your first file
A branch
```

```quiz
--- kind
choice
--- question
Which command shows where `origin` points?
--- right
`git remote -v`
--- wrong
`git where`
`git origin?`
```

## What you learned

- Git = program. GitHub = website.
- 13+ for an account, or ask a grown-up.
- `README.md` is the front page.

```exercise
--- lang
git
--- title
Title
--- case
Every GitHub project needs a README. Make `README.md` holding `# My Pets`.
--- setup
mkdir pets
cd pets
git init
--- steps
1. Make `README.md` holding `# My Pets`.
--- starter
# Type below

--- tests
test("README.md says # My Pets", () => expect(read("README.md")).toBe("# My Pets"));
--- hint
`echo "# My Pets" > README.md`
--- solution
echo "# My Pets" > README.md
```

```exercise
--- lang
git
--- title
A bullet
--- case
Add a list item to the README: the line `- A cat called Max`.
--- setup
mkdir pets
cd pets
git init
echo "# My Pets" > README.md
--- steps
1. Add the line `- A cat called Max`.
--- starter
# Type below

--- tests
test("README.md has the bullet", () => expect(read("README.md")).toBe("# My Pets\n- A cat called Max"));
--- hint
Use `>>`.
--- solution
echo "- A cat called Max" >> README.md
```

```exercise
--- lang
git
--- title
Commit it
--- case
Save the README: add it and commit it as `Add README`.
--- setup
mkdir pets
cd pets
git init
echo "# My Pets" > README.md
--- steps
1. Add and commit `README.md` as `Add README`.
--- starter
# Type below

--- tests
test("README is saved", () => expect(repo().messages[0]).toBe("Add README"));
--- hint
`git add README.md`, then commit.
--- solution
git add README.md
git commit -m "Add README"
```

```exercise
--- lang
git
--- title
Show the address
--- case
This project is connected to GitHub. Show the GitHub address.
--- setup
@github sam/art
git clone https://github.com/sam/art.git
cd art
--- steps
1. Show the GitHub address.
--- starter
# Type below

--- tests
test("You typed git remote -v", () => check(typed("git remote -v"), "Type: git remote -v"));
--- hint
`git remote -v`
--- solution
git remote -v
```

```exercise
--- lang
git
--- title
Read it
--- case
Read the README with `cat`.
--- setup
@github sam/art
git clone https://github.com/sam/art.git
cd art
--- steps
1. Show the README with `cat`.
--- starter
# Type below

--- tests
test("You showed README.md", () => check(typed("cat README.md"), "Type: cat README.md"));
--- hint
`cat README.md`
--- solution
cat README.md
```

```exercise
--- lang
git
--- title
Fix the heading
--- case
`#My Art` shows as plain text: a heading needs a space after `#`. Fix it.
--- setup
mkdir art
cd art
git init
--- prompt
A heading needs a space after `#`. Fix it.
--- starter
echo "#My Art" > README.md
--- tests
test("README.md says # My Art", () => expect(read("README.md")).toBe("# My Art"));
--- hint
`"# My Art"`
--- solution
echo "# My Art" > README.md
```
