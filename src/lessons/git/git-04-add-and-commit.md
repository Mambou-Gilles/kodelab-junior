---
number: 4
title: Add and Commit
tagline: Pack the box, then save: your first save points.
status: full
minutes: 40
---

Now the real magic: saving snapshots of your work. Saving in Git takes **two steps**: first `git add`, then `git commit`. Let's see why.

## Three places for your files

```video
--- src
git-staging.mp4
--- title
Why do I need git add?
--- length
1 min 30 s
```

Think of moving house. You don't throw everything into the truck at once. You pack a box, check what's inside, then send it.

| Place | Like… | What happens there |
| --- | --- | --- |
| **Working folder** | Your messy room | You change files here, in your editor |
| **Staging area** | A box you are packing | `git add` puts changes **in the box** |
| **Repository** | The truck that leaves | `git commit` sends the box away as a save point |

The two steps let **you** choose what goes into each save point. Changed three files but only finished one? Add just that one and commit it.

```quiz
--- kind
choice
--- question
What are the three places in Git?
--- right
Working folder, staging area (the box), and the commits
--- wrong
Desktop, downloads and bin
Head, body and footer
```

```quiz
--- kind
choice
--- question
What is the staging area?
--- right
A "box" of changes ready for the next commit
--- wrong
A folder on GitHub
The trash
```

## Untracked files

When you make a new file, Git notices it but doesn't save it. `git status` calls it **untracked**: "I can see this, but I'm not looking after it yet."

```git run
--- setup
mkdir my-site
cd my-site
git init
--- commands
echo "<h1>Hello</h1>" > index.html
git status
```

The red file name means: "changed, but not in the box yet".

```quiz
--- kind
choice
--- question
What does "untracked" mean?
--- right
Git sees the file but isn't saving it yet
--- wrong
The file is broken
The file is on GitHub
```

```quiz
--- kind
choice
--- question
What colour does `git status` usually show untracked files in?
--- right
Red
--- wrong
Green
Blue
```

## git add: put it in the box

`git add` puts a file in the staging area. Run `git status` again: the file is now green, under **Changes to be committed**.

```git run
--- setup
mkdir my-site
cd my-site
git init
--- commands
echo "<h1>Hello</h1>" > index.html
git add index.html
git status
```

```try
--- lang
git
--- title
Pack a file into the box
--- prompt
You're in a new repository called `zoo`.
--- setup
mkdir zoo
cd zoo
git init
--- steps
1. Make `animals.txt` holding `Lion`.
2. Add it to the staging area.
3. Check with `git status`: it should be green.
--- starter
# Type your commands below

--- tests
test("animals.txt holds Lion", () => expect(read("animals.txt")).toBe("Lion"));
test("animals.txt is in the staging area", () => expect(repo().staged).toContain("animals.txt"));
test("You checked with git status", () => check(typed("git status"), "End with git status"));
--- hint
`echo "Lion" > animals.txt`, then `git add animals.txt`, then `git status`.
--- solution
echo "Lion" > animals.txt
git add animals.txt
git status
```

```quiz
--- kind
fill
--- question
Fill in the gap to put `index.html` in the box.
--- code
git ___ index.html
--- right
`add`
--- wrong
`put`
`save`
```

## git commit: save the box

`git commit -m "message"` saves everything in the box as a new save point. The `-m` means **message**: a short note saying what this save point is.

```git run
--- setup
mkdir my-site
cd my-site
git init
--- commands
echo "<h1>Hello</h1>" > index.html
git add index.html
git commit -m "Add home page"
git status
```

After the commit, `git status` says **nothing to commit, working tree clean**: everything is saved. Git also shows a short code like `a37164c`: the commit's **id**. Every save point has its own.

```try
--- lang
git
--- title
Your first commit
--- setup
mkdir zoo
cd zoo
git init
echo "Lion" > animals.txt
--- prompt
`animals.txt` is ready in the `zoo` repository, but not saved yet.
--- steps
1. Add `animals.txt`.
2. Commit it with the message `Add animal list`.
3. Check that the working tree is clean.
--- starter
# Type your commands below

--- tests
test("There is one commit called Add animal list", () => expect(repo().messages).toEqual(["Add animal list"]));
test("Everything is saved (working tree clean)", () => check(repo().clean, "Add and commit everything"));
test("You checked with git status", () => expect(ran()[ran().length - 1]).toBe("git status"));
--- hint
`git add animals.txt`, `git commit -m "Add animal list"`, `git status`.
--- solution
git add animals.txt
git commit -m "Add animal list"
git status
```

```quiz
--- kind
fill
--- question
Fill in the flag for the message.
--- code
git commit ___ "Add the home page"
--- right
`-m`
--- wrong
`-msg`
`--say`
```

## Change, add, commit, again and again

Work with Git always follows the same loop:

1. **Change** files (edit, make new ones).
2. `git status`: see what changed.
3. `git add`: put the finished changes in the box.
4. `git commit -m "..."`: save.

When you change a file Git already looks after, `git status` says **modified**:

```git run
--- setup
mkdir my-site
cd my-site
git init
echo "<h1>Hello</h1>" > index.html
git add index.html
git commit -m "Add home page"
--- commands
echo "<p>Welcome to my site</p>" >> index.html
git status
git add index.html
git commit -m "Add welcome text"
```

```quiz
--- kind
choice
--- question
What is the normal loop?
--- right
Change files, `git add`, `git commit`, repeat
--- wrong
`git commit`, then change files
`git init` every time
```

```quiz
--- kind
choice
--- question
You changed a file after adding it. Is the new change in the box?
--- right
No: add it again
--- wrong
Yes, automatically
Git deletes it
```

## Adding many files at once

Typing every file name gets slow. `git add .` adds **every** change in the folder (the dot means "here"):

```git run
--- setup
mkdir my-site
cd my-site
git init
--- commands
echo "<h1>Hi</h1>" > index.html
echo "h1 { color: tomato; }" > style.css
echo "console.log('hi');" > app.js
git add .
git status
git commit -m "Start the website"
```

> **Check before you add.** `git add .` adds everything, even files you didn't mean to. Run `git status` first, so you know what's going in the box.

```try
--- lang
git
--- title
Choose what to save
--- prompt
You changed two files: `index.html` is finished, but `about.html` is only half done.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add index.html
git commit -m "Add home page"
echo "<p>News!</p>" >> index.html
echo "<h1>About (TODO)</h1>" > about.html
--- steps
1. Look at `git status`.
2. Add **only** `index.html`.
3. Commit it with the message `Add news to home page`.
--- starter
# Type your commands below

--- tests
test("The newest commit is Add news to home page", () => expect(repo().messages[0]).toBe("Add news to home page"));
test("The news is saved in index.html", () => expect(repo().committed["index.html"]).toBe("<h1>Home</h1>\n<p>News!</p>"));
test("about.html was NOT saved yet", () => check(repo().committed["about.html"] === undefined, "Only add index.html this time"));
--- hint
`git add index.html` (not `git add .`), then commit.
--- solution
git status
git add index.html
git commit -m "Add news to home page"
```

```quiz
--- kind
choice
--- question
Which adds every changed file in the folder?
--- right
`git add .`
--- wrong
`git add all files`
`git add *everything*`
```

## Common mistakes

| Mistake | What you see | Fix |
| --- | --- | --- |
| Commit without add | `no changes added to commit` | `git add` the files first |
| Forgot `-m` | Git asks for a message (real Git opens an editor) | `git commit -m "Your message"` |
| Missing quotes: `-m Add page` | Only `Add` becomes the message, or an error | Always quote the message |
| `git add` a file that doesn't exist | `pathspec did not match any files` | Check the name with `ls` |
| `git add .` with half-done files | Unfinished work gets saved | Add files by name, or finish first |

```quiz
--- kind
choice
--- question
You commit but your new file isn't in it. Why?
--- right
You forgot to `git add` it first
--- wrong
Commits can't have new files
The message was too short
```

## What you learned

- Files live in three places: **working folder → staging area → repository**.
- `git add file` puts a change in the box; `git add .` adds everything.
- `git commit -m "message"` saves the box as a save point with an id.
- `git status` shows red (not added) and green (ready to commit).
- The loop: change → status → add → commit.

Next, you'll learn to write commit messages that your future self will thank you for.

```exercise
--- lang
git
--- title
Add one file
--- case
You've drawn a barn and want to save it. First step: put `barn.txt` in the staging area.
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
--- steps
1. Put `barn.txt` in the staging area.
--- starter
# Type your command below

--- tests
test("barn.txt is in the staging area", () => expect(repo().staged).toContain("barn.txt"));
--- hint
`git add barn.txt`
--- solution
git add barn.txt
```

```exercise
--- lang
git
--- title
Commit it
--- case
`barn.txt` is already in the staging area. Make the save point: commit it with the message `Add barn`.
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
git add barn.txt
--- prompt
`barn.txt` is already in the box.
--- steps
1. Commit it with the message `Add barn`.
--- starter
# Type your command below

--- tests
test("There is a commit called Add barn", () => expect(repo().messages[0]).toBe("Add barn"));
--- hint
`git commit -m "Add barn"`
--- solution
git commit -m "Add barn"
```

```exercise
--- lang
git
--- title
From new file to save point
--- case
The farm gets pigs. Make `pigs.txt` holding `Oink`, then add it and commit it with the message `Add pigs`.
--- setup
mkdir farm
cd farm
git init
--- steps
1. Make `pigs.txt` holding `Oink`.
2. Add it and commit it with the message `Add pigs`.
--- starter
# Type your commands below

--- tests
test("pigs.txt holds Oink", () => expect(repo().committed["pigs.txt"]).toBe("Oink"));
test("The commit is called Add pigs", () => expect(repo().messages[0]).toBe("Add pigs"));
--- hint
`echo`, `git add`, `git commit -m`.
--- solution
echo "Oink" > pigs.txt
git add pigs.txt
git commit -m "Add pigs"
```

```exercise
--- lang
git
--- title
Save a change
--- case
A horse moves into the barn. Add a second line `Horse` to `barn.txt`, then add and commit it with the message `Add horse to barn`.
--- setup
mkdir farm
cd farm
git init
echo "Cow" > barn.txt
git add barn.txt
git commit -m "Add barn"
--- steps
1. Add a second line `Horse` to `barn.txt`.
2. Add and commit it with the message `Add horse to barn`.
--- starter
# Type your commands below

--- tests
test("barn.txt is saved with Cow and Horse", () => expect(repo().committed["barn.txt"]).toBe("Cow\nHorse"));
test("There are 2 commits", () => expect(repo().commits).toBe(2));
--- hint
`>>` adds a line. Then `git add barn.txt` and `git commit -m "Add horse to barn"`.
--- solution
echo "Horse" >> barn.txt
git add barn.txt
git commit -m "Add horse to barn"
```

```exercise
--- lang
git
--- title
Everything at once
--- case
Three new instrument files are ready. Add all of them with one command, then commit with the message `Add instruments`.
--- setup
mkdir band
cd band
git init
echo "Drums" > drums.txt
echo "Guitar" > guitar.txt
echo "Piano" > piano.txt
--- prompt
Three new files are ready.
--- steps
1. Add all of them with one command.
2. Commit with the message `Add instruments`.
--- starter
# Type your commands below

--- tests
test("All three files are saved", () => expect(Object.keys(repo().committed).sort()).toEqual(["drums.txt", "guitar.txt", "piano.txt"]));
test("You added them with git add .", () => check(typed("git add .") || typed("git add -A"), "Use git add ."));
--- hint
`git add .` adds everything in the folder.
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
This commit fails because nothing is in the staging area yet. Run it, read the message, and fix it so the to-do list is saved with the message `Add to-do list`.
--- prompt
This commit fails. Run it, read the message, and fix it.
--- setup
mkdir notes
cd notes
git init
echo "Buy paint" > todo.txt
--- starter
git commit -m "Add to-do list"
--- tests
test("The commit Add to-do list was made", () => expect(repo().messages[0]).toBe("Add to-do list"));
test("todo.txt is saved", () => expect(repo().committed["todo.txt"]).toBe("Buy paint"));
--- hint
The file was never added. Put `git add todo.txt` first.
--- solution
git add todo.txt
git commit -m "Add to-do list"
```

```exercise
--- lang
git
--- title
One file at a time
--- case
Make **two** save points, one for each file: commit `index.html` with the message `Add home page`, then `style.css` with the message `Add styles`.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "h1 { color: navy; }" > style.css
--- prompt
Make **two** save points: one for each file.
--- steps
1. Add and commit `index.html` with the message `Add home page`.
2. Add and commit `style.css` with the message `Add styles`.
--- starter
# Type your commands below

--- tests
test("The two commits are there, newest first", () => expect(repo().messages).toEqual(["Add styles", "Add home page"]));
test("The first commit only had index.html", () => expect(Object.keys(repo().log[1].files)).toEqual(["index.html"]));
--- hint
Add one file, commit, then add the other file, commit.
--- solution
git add index.html
git commit -m "Add home page"
git add style.css
git commit -m "Add styles"
```

```exercise
--- lang
git
--- title
Fix the message quotes
--- case
The commit message has no quotes, so Git only sees the first word. Run it, then fix it so the message is `Add score`.
--- prompt
The quotes are missing, so the commit doesn't work as planned. Run it, then fix it.
--- setup
mkdir game
cd game
git init
echo "Score: 0" > score.txt
git add score.txt
--- starter
git commit -m Add score
--- tests
test("The commit message is Add score", () => expect(repo().messages[0]).toBe("Add score"));
--- hint
Put the whole message in straight quotes: `"Add score"`.
--- solution
git commit -m "Add score"
```

```exercise
--- lang
git
--- title
Status at every step
--- case
Watch how `git status` changes as a file moves along. Make `cat.txt` holding `Meow` and run `git status`; add it and run `git status`; then commit with the message `Add cat` and run `git status` again.
--- setup
mkdir pets
cd pets
git init
--- prompt
Watch how `git status` changes. Run it at each step.
--- steps
1. Make `cat.txt` holding `Meow`, then `git status`.
2. Add it, then `git status`.
3. Commit with the message `Add cat`, then `git status`.
--- starter
# Type your commands below

--- tests
test("The cat commit was made", () => expect(repo().messages[0]).toBe("Add cat"));
test("You ran git status 3 times", () => expect(ran().filter((c) => c === "git status").length).toBe(3));
test("Everything is saved", () => check(repo().clean, "The working tree should be clean at the end"));
--- hint
`git status` after the echo, after the add, and after the commit.
--- solution
echo "Meow" > cat.txt
git status
git add cat.txt
git status
git commit -m "Add cat"
git status
```

```exercise
--- lang
git
--- title
Challenge: build and save a website
--- case
Start a website project from nothing and save it in two steps. Make a repository called `my-site`. Make `index.html` holding `<h1>Welcome</h1>`, then add and commit it as `Add home page`. Make `style.css` holding `h1 { color: purple; }`, then add and commit it as `Add purple heading`. Finish with `git status`.
--- prompt
Start a website project from nothing and save it in two steps.
--- steps
1. Make a repository called `my-site`.
2. Make `index.html` holding `<h1>Welcome</h1>`. Add and commit it as `Add home page`.
3. Make `style.css` holding `h1 { color: purple; }`. Add and commit it as `Add purple heading`.
4. Finish with `git status`.
--- starter
# Type your commands below

--- tests
test("my-site is a repository", () => expect(repo().dir).toBe("~/my-site"));
test("The commits are Add purple heading and Add home page", () => expect(repo().messages).toEqual(["Add purple heading", "Add home page"]));
test("Both files are saved with the right text", () => check(repo().committed["index.html"] === "<h1>Welcome</h1>" && repo().committed["style.css"] === "h1 { color: purple; }", "Check the text in both files"));
test("The working tree is clean and you checked it", () => check(repo().clean && ran()[ran().length - 1] === "git status", "End with git status, with nothing left to commit"));
--- hint
`mkdir`, `cd`, `git init`, then two rounds of echo → add → commit.
--- solution
mkdir my-site
cd my-site
git init
echo "<h1>Welcome</h1>" > index.html
git add index.html
git commit -m "Add home page"
echo "h1 { color: purple; }" > style.css
git add style.css
git commit -m "Add purple heading"
git status
```
