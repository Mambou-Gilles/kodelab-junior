---
number: 1
title: What is Git?
tagline: Save points for your code, and the terminal where you use them.
status: full
minutes: 35
---

Have you ever saved a file as `final.html`, then `final-2.html`, then `final-REALLY-final.html`? Then you couldn't remember which one worked? **Git** fixes that problem. Programmers all over the world use it every day.

## Save points for your code

In a video game, you save before a hard level. If things go wrong, you go back to your save point.

**Git does the same for your projects.** Each time you finish a piece of work, you ask Git to take a snapshot of all your files. This snapshot is called a **commit**.

| Without Git | With Git |
| --- | --- |
| Many copies: `site-old.html`, `site-new.html`… | One folder, and Git remembers every version |
| "Which copy worked?" | Every save has a message: "Add contact form" |
| A mistake can ruin your work | Go back to any older save |
| Hard to work with friends | Everyone's changes can be joined together |

```quiz
--- kind
choice
--- question
What is Git?
--- right
A tool that saves versions (save points) of your project
--- wrong
A website for sharing photos
A programming language
```

```quiz
--- kind
choice
--- question
Why is a save point useful?
--- right
You can go back to it if something breaks
--- wrong
It makes your code faster
It deletes old files for you
```

## A history of every change

Git keeps a list of every commit you make: **what** changed, **when**, and **who** did it. You can read this history any time, like a diary of your project.

The folder that Git looks after is called a **repository**, or **repo** for short. You'll make your first one in Topic 3.

> **Git or GitHub?** Git is a program on your computer. GitHub is a website where you can keep a copy of your repositories online and share them. We start with Git, then meet GitHub in Topic 11.

```quiz
--- kind
choice
--- question
What does Git remember for each save?
--- right
What changed, who changed it, when, and a message
--- wrong
Only the date
Nothing: it just copies the folder
```

```quiz
--- kind
choice
--- question
Your code worked yesterday but not today. How can Git help?
--- right
Look at what changed since yesterday, or go back
--- wrong
It fixes bugs by itself
It can't help
```

## The terminal

You use Git by typing **commands** in a **terminal**: a window where you type instructions instead of clicking. It looks a bit like a hacker movie, but it's simple:

1. You type one command.
2. You press Enter.
3. The computer answers (or says nothing if all went well).

The text before your command is called the **prompt**. It shows which folder you're in. `~` means your home folder:

```
~ $ git --version
git version 2.47.0
```

You don't type the `~ $`. It's already there. You only type `git --version`.

> **In this course** you use a pretend terminal right here on the page. Nothing happens on your real computer, so you can't break anything! Type **one command per line**. Lines starting with `#` are notes for humans: the terminal skips them.

Every Git command starts with the word `git`. Here are two to try. `git --version` asks which version of Git you have. `git help` lists the most common commands.

```git run
git --version
git help
```

```try
--- lang
git
--- title
Ask Git two questions
--- steps
1. On the first line, ask Git for its version with `git --version`.
2. On the next line, ask for the list of common commands with `git help`.
3. Press **Run commands** to see the answers, then **Check**.
--- starter
# Type your commands below, one per line

--- tests
test("You asked Git for its version", () => check(typed("git --version"), "Type git --version on its own line."));
test("You asked Git for help", () => check(typed("git help"), "Type git help on its own line."));
--- hint
Each command goes on its own line. Start both with `git`, in small letters.
--- solution
git --version
git help
```

```quiz
--- kind
choice
--- question
What is the terminal?
--- right
A window where you type commands instead of clicking
--- wrong
A part of the keyboard
A web page
```

## Moving around folders

Git works inside folders, so you need a few terminal commands for folders too. They are not Git commands, so they don't start with `git`.

| Command | What it does | Example |
| --- | --- | --- |
| `pwd` | Shows which folder you are in ("print working directory") | `pwd` |
| `ls` | Lists what is inside this folder | `ls` |
| `mkdir name` | Makes a new folder ("make directory") | `mkdir games` |
| `cd name` | Goes into a folder ("change directory") | `cd games` |
| `cd ..` | Goes back up one folder | `cd ..` |

Watch the prompt change after `cd`:

```git run
pwd
mkdir projects
ls
cd projects
pwd
cd ..
pwd
```

```try
--- lang
git
--- title
Make a folder and go into it
--- steps
1. Make a folder called `art` with `mkdir`.
2. Go into it with `cd`.
3. Show where you are with `pwd`.
--- starter
# Type your commands below

--- tests
test("There is a folder called art", () => check(isFolder("~/art"), "Make the folder with: mkdir art"));
test("You are inside the art folder", () => expect(cwd()).toBe("~/art"));
test("You used pwd to see where you are", () => check(typed("pwd"), "Type pwd on its own line at the end."));
--- hint
Three lines: `mkdir art`, then `cd art`, then `pwd`.
--- solution
mkdir art
cd art
pwd
```

```quiz
--- kind
choice
--- question
Which command goes into a folder called `games`?
--- right
`cd games`
--- wrong
`go games`
`ls games`
```

## Making files from the terminal

Usually you write files in a code editor like VS Code. In this pretend terminal there is no editor, so we use two small commands to make and change files:

| Command | What it does |
| --- | --- |
| `touch index.html` | Makes a new, empty file |
| `echo "Hello" > notes.txt` | Puts the text **Hello** into notes.txt (replacing what was there) |
| `echo "More" >> notes.txt` | Adds a new line **More** at the end of notes.txt |
| `cat notes.txt` | Shows what is inside a file |

```git run
mkdir shop
cd shop
echo "Apples" > list.txt
echo "Bananas" >> list.txt
cat list.txt
ls
```

```try
--- lang
git
--- title
Write a little file
--- steps
1. Make a file called `pets.txt` that holds the text `Cat` (use `echo` with `>`).
2. Add a second line `Dog` to the same file (use `>>`).
3. Show the file with `cat`.
--- starter
# Type your commands below

--- tests
test("pets.txt exists", () => check(exists("pets.txt"), "Make it with: echo \"Cat\" > pets.txt"));
test("pets.txt has Cat on the first line and Dog on the second", () => expect(read("pets.txt")).toBe("Cat\nDog"));
test("You showed the file with cat", () => check(typed(/^cat pets\.txt$/), "Finish with: cat pets.txt"));
--- hint
`>` makes (or replaces) the file. `>>` adds a line at the end. Put the text in straight quotes `" "`.
--- solution
echo "Cat" > pets.txt
echo "Dog" >> pets.txt
cat pets.txt
```

```quiz
--- kind
choice
--- question
Which command makes an empty file called `notes.txt`?
--- right
`touch notes.txt`
--- wrong
`make notes.txt`
`cd notes.txt`
```

## Common mistakes

| Mistake | What you see | Fix |
| --- | --- | --- |
| A typo: `git comit` | `'comit' is not a git command` | Read the suggestion Git gives you |
| Capital letters: `Git status` | `command not found` | Commands are lowercase: `git status` |
| Curly quotes `“Hi”` (from a word processor) | an error about quotes | Type straight quotes `"Hi"` |
| Typing the prompt `~ $ ls` | `command not found` | Type only the part after `$` |
| `cd` into a folder that doesn't exist | `No such file or directory` | Check the name with `ls` first |

Git's error messages often tell you exactly what to do. **Always read them!**

```try
--- lang
git
--- title
Fix the broken commands
--- prompt
These commands have mistakes. Press **Run commands** to see the errors, then fix them.
--- steps
1. Fix the spelling of the Git command on line 1.
2. Fix the capital letter on line 2.
--- starter
git --verison
PWD
--- tests
test("You asked Git for its version, spelled correctly", () => check(typed("git --version"), "It's spelled --version: v-e-r-s-i-o-n."));
test("You typed pwd in small letters", () => check(typed("pwd"), "Commands are lowercase: pwd"));
--- hint
`--verison` should be `--version`. `PWD` should be `pwd`.
--- solution
git --version
pwd
```

```quiz
--- kind
choice
--- question
You type `cd Games` but the folder is called `games`. What happens?
--- right
An error: names care about capital letters
--- wrong
It works anyway
It makes a new folder
```

## What you learned

- **Git** saves snapshots of your project called **commits**, so you can go back in time.
- The folder Git looks after is a **repository** (repo).
- You use Git by typing commands in a **terminal**, one per line.
- `pwd`, `ls`, `mkdir`, `cd` move around folders. `touch`, `echo` and `cat` make and show files.
- Read error messages: they usually tell you the fix.

Next, you'll set Git up on your own computer.

```exercise
--- lang
git
--- title
Which version?
--- case
Before you start with Git, check that it's ready on this computer: ask Git which version it is.
--- steps
1. Ask Git which version it is.
--- starter
# Type your command below

--- tests
test("You asked Git for its version", () => check(typed("git --version"), "Type: git --version"));
--- hint
It starts with `git`, then two dashes and the word version.
--- solution
git --version
```

```exercise
--- lang
git
--- title
Where am I?
--- case
You've just opened the terminal and don't know where you are. Show which folder you're in, then list what's inside it.
--- steps
1. Show which folder you are in.
2. List what is inside it.
--- setup
mkdir music
mkdir photos
--- starter
# Type your commands below

--- tests
test("You showed where you are with pwd", () => check(typed("pwd"), "Type: pwd"));
test("You listed the folder with ls", () => check(typed(/^ls/), "Type: ls"));
--- hint
`pwd` shows where you are. `ls` shows what's inside.
--- solution
pwd
ls
```

```exercise
--- lang
git
--- title
A home for your games
--- case
Your games need a home. Make a folder called `games` and go into it.
--- steps
1. Make a folder called `games`.
2. Go into it.
--- starter
# Type your commands below

--- tests
test("There is a folder called games", () => check(isFolder("~/games"), "Make it with: mkdir games"));
test("You are inside games", () => expect(cwd()).toBe("~/games"));
--- hint
`mkdir games`, then `cd games`.
--- solution
mkdir games
cd games
```

```exercise
--- lang
git
--- title
Two folders
--- case
Keep school and fun apart: make a folder called `school`, then one called `fun`, then list the folders with `ls`.
--- steps
1. Make a folder called `school`.
2. Make a folder called `fun`.
3. List the folders with `ls`.
--- starter
# Type your commands below

--- tests
test("There is a folder called school", () => check(isFolder("~/school"), "mkdir school"));
test("There is a folder called fun", () => check(isFolder("~/fun"), "mkdir fun"));
test("You listed them with ls", () => check(typed(/^ls/), "Finish with ls"));
--- hint
One `mkdir` for each folder, then `ls`.
--- solution
mkdir school
mkdir fun
ls
```

```exercise
--- lang
git
--- title
In and out
--- case
You're in your home folder, and a folder called `homework` is already there. Go into `homework`, make a folder called `maths` inside it, then go back up one folder with `cd ..`.
--- prompt
You are in your home folder. A folder called `homework` is already there.
--- steps
1. Go into `homework`.
2. Make a folder called `maths` inside it.
3. Go back up one folder with `cd ..`.
--- setup
mkdir homework
--- starter
# Type your commands below

--- tests
test("There is a maths folder inside homework", () => check(isFolder("~/homework/maths"), "Go into homework first, then mkdir maths"));
test("You are back in your home folder", () => expect(cwd()).toBe("~"));
--- hint
`cd homework`, `mkdir maths`, `cd ..`
--- solution
cd homework
mkdir maths
cd ..
```

```exercise
--- lang
git
--- title
An empty web page
--- case
Start a website: make a folder called `website` and go into it, make an empty file called `index.html` with `touch`, and list the files with `ls`.
--- steps
1. Make a folder called `website` and go into it.
2. Make an empty file called `index.html` with `touch`.
3. List the files with `ls`.
--- starter
# Type your commands below

--- tests
test("index.html is inside the website folder", () => check(exists("~/website/index.html"), "Go into website, then: touch index.html"));
test("You listed the files with ls", () => check(typed(/^ls/), "Finish with ls"));
--- hint
`mkdir website`, `cd website`, `touch index.html`, `ls`
--- solution
mkdir website
cd website
touch index.html
ls
```

```exercise
--- lang
git
--- title
A shopping list
--- case
Write a shopping list from the terminal. Put `Milk` into a file called `shopping.txt`, add `Eggs` and then `Bread` as new lines, then show the file.
--- steps
1. Put `Milk` into a file called `shopping.txt`.
2. Add `Eggs` and then `Bread` as new lines.
3. Show the file.
--- starter
# Type your commands below

--- tests
test("shopping.txt holds Milk, Eggs and Bread on three lines", () => expect(read("shopping.txt")).toBe("Milk\nEggs\nBread"));
test("You showed the file with cat", () => check(typed(/^cat shopping\.txt$/), "Finish with: cat shopping.txt"));
--- hint
Use `>` for the first line and `>>` for the others.
--- solution
echo "Milk" > shopping.txt
echo "Eggs" >> shopping.txt
echo "Bread" >> shopping.txt
cat shopping.txt
```

```exercise
--- lang
git
--- title
Fix the folder commands
--- case
These commands have three mistakes: a misspelled command, a command in capitals, and a prompt pasted in by accident. Run them to see the errors, then fix them so you end up inside a folder called `robots`.
--- prompt
These commands have three mistakes. Run them to see the errors, then fix them so you end up inside a folder called `robots`.
--- starter
mkdri robots
CD robots
~ $ pwd
--- tests
test("There is a folder called robots", () => check(isFolder("~/robots"), "It's mkdir, not mkdri."));
test("You are inside robots", () => expect(cwd()).toBe("~/robots"));
test("You typed pwd (without the prompt)", () => check(typed("pwd"), "Don't type the ~ $ part: just pwd"));
--- hint
`mkdri` should be `mkdir`. `CD` should be `cd`. Remove `~ $ ` from the last line.
--- solution
mkdir robots
cd robots
pwd
```

```exercise
--- lang
git
--- title
Replace, don't add
--- case
`motto.txt` holds an old motto. Replace it (don't add to it) with `Keep coding`, then show the file.
--- prompt
`motto.txt` already holds an old motto. Replace it with a new one.
--- steps
1. Put `Keep coding` into `motto.txt`, replacing what was there.
2. Show the file.
--- setup
echo "Old motto" > motto.txt
--- starter
# Type your commands below

--- tests
test("motto.txt now holds only Keep coding", () => expect(read("motto.txt")).toBe("Keep coding"));
test("You showed the file", () => check(typed(/^cat motto\.txt$/), "Finish with: cat motto.txt"));
--- hint
A single `>` replaces the whole file. `>>` would add a line instead.
--- solution
echo "Keep coding" > motto.txt
cat motto.txt
```

```exercise
--- lang
git
--- title
Challenge: start a project
--- case
Set up the start of a website project, all from the terminal. Make a folder called `my-site` and go into it. Make `index.html` holding `<h1>My site</h1>` and an empty `style.css`. Then list the files and show what's in `index.html`.
--- prompt
Set up the start of a website project, all from the terminal.
--- steps
1. Make a folder called `my-site` and go into it.
2. Make `index.html` holding `<h1>My site</h1>`.
3. Make an empty `style.css`.
4. List the files, then show what is in `index.html`.
--- starter
# Type your commands below

--- tests
test("my-site/index.html holds <h1>My site</h1>", () => expect(read("~/my-site/index.html")).toBe("<h1>My site</h1>"));
test("my-site/style.css exists", () => check(exists("~/my-site/style.css"), "touch style.css"));
test("You listed the files and showed index.html", () => check(typed(/^ls/) && typed(/^cat index\.html$/), "Use ls, then cat index.html"));
--- hint
Put the HTML in quotes: `echo "<h1>My site</h1>" > index.html`
--- solution
mkdir my-site
cd my-site
echo "<h1>My site</h1>" > index.html
touch style.css
ls
cat index.html
```
