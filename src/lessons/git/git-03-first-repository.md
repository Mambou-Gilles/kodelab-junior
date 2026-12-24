---
number: 3
title: Your First Repository
tagline: Turn a plain folder into a folder that remembers.
status: full
minutes: 30
---

A **repository** (or **repo**) is a project folder that Git looks after. Any folder can become one with a single command: `git init`.

## A project folder

Every project gets its own folder. A website, a game, a school project: one folder each.

```git run
mkdir my-site
cd my-site
pwd
```

Now you're inside `my-site`. Right now it's just a normal folder. Git isn't watching it yet.

```quiz
--- kind
choice
--- question
What is a repository (repo)?
--- right
A project folder that Git watches
--- wrong
A kind of file
A backup on a USB stick
```

```quiz
--- kind
choice
--- question
Where should you make your repository?
--- right
In the folder of one project
--- wrong
In your whole home folder
On the desktop with everything
```

## git init

`git init` means "Git, start looking after this folder". It turns the folder you are **in** into a repository:

```git run
mkdir my-site
cd my-site
git init
```

Look at the prompt after `git init`: it now shows `(main)`. That's the name of the **branch** you're on. You'll learn about branches in Topic 9. For now, `(main)` tells you: "this folder is a Git repository".

```try
--- lang
git
--- title
Make a repository for a game
--- steps
1. Make a folder called `space-game`.
2. Go into it.
3. Turn it into a repository with `git init`.
--- starter
# Type your commands below

--- tests
test("There is a folder called space-game", () => check(isFolder("~/space-game"), "mkdir space-game"));
test("space-game is a repository", () => expect(repo().dir).toBe("~/space-game"));
test("You ran git init inside space-game", () => expect(cwd()).toBe("~/space-game"));
--- hint
`mkdir`, then `cd`, then `git init`. Order matters: go into the folder **before** `git init`.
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
Turns the current folder into a Git repository
--- wrong
Uploads it to GitHub
Deletes the folder
```

## The hidden .git folder

`git init` makes a hidden folder called `.git` inside your project. That's where Git keeps every save point. Names starting with a dot are hidden, so plain `ls` doesn't show it. `ls -a` shows **all** files, hidden ones too:

```git run
mkdir my-site
cd my-site
git init
ls
ls -a
```

> **Don't touch the .git folder!** Never change or delete files inside it. If you delete `.git`, you delete all your saved history. Your files stay, but the save points are gone.

```quiz
--- kind
choice
--- question
Where does Git keep all the history?
--- right
In a hidden folder called `.git`
--- wrong
In your documents
On GitHub only
```

```quiz
--- kind
choice
--- question
Which command shows hidden files like `.git`?
--- right
`ls -a`
--- wrong
`ls`
`cd .git`
```

## Ask Git: git status

`git status` is the command you'll use most. It tells you what Git sees right now. In a brand-new repository it says there are no commits yet:

```git run
mkdir my-site
cd my-site
git init
git status
```

If you run `git status` in a folder that is **not** a repository, Git tells you so:

```
fatal: not a git repository (or any of the parent directories): .git
```

This usually means you forgot to `cd` into your project folder.

```try
--- lang
git
--- title
Peek inside your repository
--- prompt
A folder called `diary` is already waiting for you in your home folder.
--- setup
mkdir diary
--- steps
1. Go into `diary` and make it a repository.
2. Show the hidden files with `ls -a`.
3. Ask Git what it sees with `git status`.
--- starter
# Type your commands below

--- tests
test("diary is a repository", () => expect(repo().dir).toBe("~/diary"));
test("You showed hidden files", () => check(typed("ls -a"), "Type: ls -a"));
test("You asked for the status", () => check(typed("git status"), "Type: git status"));
--- hint
`cd diary`, `git init`, `ls -a`, `git status`.
--- solution
cd diary
git init
ls -a
git status
```

```quiz
--- kind
choice
--- question
What does `git status` tell you?
--- right
Which files are new, changed or ready to commit
--- wrong
Your internet speed
The time
```

## Where NOT to run git init

Run `git init` **inside your project folder**, never in your home folder (`~`). If you do it in your home folder, Git tries to watch every file you own!

Also, don't make a repository inside another repository. Git warns you if you try:

```git run
mkdir club
cd club
git init
mkdir photos
cd photos
git init
```

One project, one folder, one `git init`.

```quiz
--- kind
choice
--- question
Where should you **not** run `git init`?
--- right
In your home folder, or inside another repository
--- wrong
In a new project folder
In a folder called `my-site`
```

```quiz
--- kind
choice
--- question
Why not run it in your home folder?
--- right
Git would watch every file you own
--- wrong
It would delete your files
It is too fast
```

## Common mistakes

| Mistake | What goes wrong | Fix |
| --- | --- | --- |
| `git init` before `cd my-site` | The wrong folder becomes the repository | `cd` into the project first; check with `pwd` |
| `git init` in your home folder | Git watches everything | Only in a project folder |
| Deleting `.git` | All history is lost | Leave `.git` alone |
| `git status` outside the project | `fatal: not a git repository` | `cd` into the project folder |

```quiz
--- kind
choice
--- question
`git status` says "not a git repository". What is wrong?
--- right
You're in a folder that has no `git init`
--- wrong
Git is broken
Your file is empty
```

## What you learned

- A **repository** is a project folder that Git looks after.
- `git init` turns the folder you're in into a repository. You do it once per project.
- Git keeps everything in the hidden `.git` folder. See it with `ls -a`; never touch it.
- `git status` tells you what Git sees.

Next, you'll make your very first save point.

```exercise
--- lang
git
--- title
A repo for your homework
--- case
You want Git to watch your homework. Make a folder called `homework`, go into it, and make it a repository.
--- steps
1. Make a folder called `homework`, go into it and make it a repository.
--- starter
# Type your commands below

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
An existing folder
--- case
The folder `poems` already has a poem in it. Go into `poems`, make it a repository, and list the files with `ls`.
--- prompt
The folder `poems` already has a file in it. Make it a repository.
--- setup
mkdir poems
echo "Roses are red" > poems/rose.txt
--- steps
1. Go into `poems`.
2. Make it a repository.
3. List the files with `ls`.
--- starter
# Type your commands below

--- tests
test("poems is a repository", () => expect(repo().dir).toBe("~/poems"));
test("You listed the files", () => check(typed(/^ls/), "Finish with ls"));
--- hint
You don't need `mkdir`: the folder is already there.
--- solution
cd poems
git init
ls
```

```exercise
--- lang
git
--- title
Show the hidden folder
--- case
You're inside the `robot` repository, but `ls` doesn't show Git's folder because it's hidden. List **all** files, including hidden ones.
--- setup
mkdir robot
cd robot
git init
--- prompt
You're inside the `robot` repository.
--- steps
1. List **all** files, including hidden ones.
--- starter
# Type your command below

--- tests
test("You listed all files with ls -a", () => check(typed("ls -a"), "Type: ls -a"));
--- hint
`ls` with `-a` for "all".
--- solution
ls -a
```

```exercise
--- lang
git
--- title
What does Git see?
--- case
Ask Git what it sees: show the status of this repository.
--- setup
mkdir comic
cd comic
git init
--- steps
1. Ask Git for the status of this repository.
--- starter
# Type your command below

--- tests
test("You asked for the status", () => check(typed("git status"), "Type: git status"));
--- hint
`git status`
--- solution
git status
```

```exercise
--- lang
git
--- title
Wrong folder!
--- case
Running `git status` here gives an error, because this folder isn't a repository. Run it to see why, then fix it: go into the `quiz` folder first and make **it** a repository.
--- prompt
Running `git status` here gives an error. Run it to see why, then fix it: go into the `quiz` folder first and make **it** a repository.
--- setup
mkdir quiz
--- starter
git status
--- tests
test("quiz is a repository", () => expect(repo().dir).toBe("~/quiz"));
test("Your home folder is NOT a repository", () => check(repo().dir !== "~", "Don't run git init in your home folder"));
test("You ended with git status", () => expect(ran()[ran().length - 1]).toBe("git status"));
--- hint
Add `cd quiz` and `git init` before `git status`.
--- solution
cd quiz
git init
git status
```

```exercise
--- lang
git
--- title
Check before you init
--- case
Before you make a repository, always check where you are. Make a folder called `blog` and go into it, check with `pwd`, then make it a repository.
--- steps
1. Make a folder called `blog` and go into it.
2. Use `pwd` to check where you are.
3. Make it a repository.
--- starter
# Type your commands below

--- tests
test("blog is a repository", () => expect(repo().dir).toBe("~/blog"));
test("You checked with pwd before git init", () => { const r = ran(); check(r.indexOf("pwd") > -1 && r.indexOf("pwd") < r.indexOf("git init"), "Put pwd before git init"); });
--- hint
`mkdir blog`, `cd blog`, `pwd`, `git init`.
--- solution
mkdir blog
cd blog
pwd
git init
```

```exercise
--- lang
git
--- title
Two projects
--- case
Cats and dogs get their own projects. Make two repositories side by side in your home folder: `cats` and `dogs`. Go back up with `cd ..` between them, so one isn't inside the other.
--- steps
1. Make two repositories side by side in your home folder: `cats` and `dogs`.
--- prompt
Go back up with `cd ..` between them, so one isn't inside the other.
--- starter
# Type your commands below

--- tests
test("cats is a repository", () => expect(repo("~/cats").dir).toBe("~/cats"));
test("dogs is a repository", () => expect(repo("~/dogs").dir).toBe("~/dogs"));
test("dogs is next to cats, not inside it", () => check(isFolder("~/dogs") && !isFolder("~/cats/dogs"), "Use cd .. before making dogs"));
--- hint
`mkdir cats`, `cd cats`, `git init`, `cd ..`, then the same for dogs.
--- solution
mkdir cats
cd cats
git init
cd ..
mkdir dogs
cd dogs
git init
```

```exercise
--- lang
git
--- title
A repo with a first file
--- case
Start a recipe collection. Make a repository called `recipes`, and inside it make `pizza.txt` holding `Dough, tomato, cheese`. Then ask Git for the status (the file will show as "untracked").
--- steps
1. Make a repository called `recipes`.
2. Inside it, make `pizza.txt` holding `Dough, tomato, cheese`.
3. Ask Git for the status. (The file shows as "untracked": you'll learn what that means next.)
--- starter
# Type your commands below

--- tests
test("recipes is a repository", () => expect(repo().dir).toBe("~/recipes"));
test("pizza.txt is inside recipes", () => expect(read("~/recipes/pizza.txt")).toBe("Dough, tomato, cheese"));
test("You asked for the status at the end", () => expect(ran()[ran().length - 1]).toBe("git status"));
--- hint
Use `echo "Dough, tomato, cheese" > pizza.txt` inside the folder.
--- solution
mkdir recipes
cd recipes
git init
echo "Dough, tomato, cheese" > pizza.txt
git status
```

```exercise
--- lang
git
--- title
Fix the order
--- case
These commands are in the wrong order, so the home folder becomes the repository instead of `band`. Put them in the right order.
--- prompt
These commands are in the wrong order, so the home folder becomes the repository. Put them in the right order.
--- starter
git init
mkdir band
cd band
--- tests
test("band is a repository", () => expect(repo("~/band").dir).toBe("~/band"));
test("Your home folder is not a repository", () => check(ran().indexOf("git init") > ran().indexOf("cd band"), "git init must come after cd band"));
--- hint
Make the folder, go in, **then** `git init`.
--- solution
mkdir band
cd band
git init
```

```exercise
--- lang
git
--- title
Challenge: a website project
--- case
Set up a portfolio website project. Make a repository called `portfolio`. Inside it, make `index.html` holding `<h1>My work</h1>` and an empty `style.css`. Then show all files (hidden ones too), and then the status.
--- steps
1. Make a repository called `portfolio`.
2. Inside it, make `index.html` holding `<h1>My work</h1>` and an empty `style.css`.
3. Show all files (hidden ones too), then the status.
--- starter
# Type your commands below

--- tests
test("portfolio is a repository", () => expect(repo().dir).toBe("~/portfolio"));
test("index.html and style.css are there", () => check(read("~/portfolio/index.html") === "<h1>My work</h1>" && exists("~/portfolio/style.css"), "Check both files and the text in index.html"));
test("You used ls -a and git status", () => check(typed("ls -a") && typed("git status"), "Finish with ls -a and git status"));
--- hint
`mkdir`, `cd`, `git init`, `echo ... > index.html`, `touch style.css`, `ls -a`, `git status`.
--- solution
mkdir portfolio
cd portfolio
git init
echo "<h1>My work</h1>" > index.html
touch style.css
ls -a
git status
```
