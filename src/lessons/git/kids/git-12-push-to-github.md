---
number: 12
title: Push to GitHub
tagline: Send your saves to the cloud!
status: full
minutes: 15
---

Three steps to put your project online.

## 1. New repository on GitHub

On github.com: **+** → **New repository** → type a name → **Create repository**.

Leave **Add a README** unticked. Copy the address, like:

```
https://github.com/sam/my-site.git
```

(Here, the pretend GitHub has it ready for you.)

```quiz
--- kind
choice
--- question
Where do you make a new repository on GitHub?
--- right
The "+" button, then New repository
--- wrong
In the bin
In Paint
```

```quiz
--- kind
choice
--- question
If your project already has commits, should the new GitHub repository be empty?
--- right
Yes, leave it empty
--- wrong
No, fill it with files
It doesn't exist
```

## 2. Connect it

```git run
--- setup
@github sam/my-site empty
mkdir my-site
cd my-site
git init
echo "Hi" > index.html
git add .
git commit -m "Add home page"
--- commands
git remote add origin https://github.com/sam/my-site.git
git remote -v
```

`origin` is the nickname for GitHub.

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
git remote ___ origin https://github.com/sam/site.git
--- right
`add`
--- wrong
`join`
`link`
```

## 3. Push

The first time:

```git run
--- setup
@github sam/my-site empty
mkdir my-site
cd my-site
git init
echo "Hi" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/my-site.git
--- commands
git push -u origin main
```

After that, just `git push`.

```try
--- lang
git
--- title
First push
--- setup
@github sam/facts empty
mkdir facts
cd facts
git init
echo "Cats sleep a lot" > facts.txt
git add .
git commit -m "Add fact"
--- steps
1. `git remote add origin https://github.com/sam/facts.git`
2. `git push -u origin main`
--- starter
# Type below

--- tests
test("GitHub has your commit", () => expect(github("sam/facts").messages).toEqual(["Add fact"]));
--- hint
Two lines.
--- solution
git remote add origin https://github.com/sam/facts.git
git push -u origin main
```

```quiz
--- kind
choice
--- question
What does `git push` do?
--- right
Sends your saves to GitHub
--- wrong
Downloads code
Deletes code
```

## Again and again

Change → add → commit → `git push`.

```try
--- lang
git
--- title
Push an update
--- setup
@github sam/facts empty
mkdir facts
cd facts
git init
echo "Cats sleep a lot" > facts.txt
git add .
git commit -m "Add fact"
git remote add origin https://github.com/sam/facts.git
git push -u origin main
--- steps
1. `echo "Dogs love walks" >> facts.txt`
2. `git commit -am "Add dog fact"`
3. `git push`
--- starter
# Type below

--- tests
test("GitHub has Add dog fact", () => expect(github("sam/facts").messages[0]).toBe("Add dog fact"));
--- hint
Three lines.
--- solution
echo "Dogs love walks" >> facts.txt
git commit -am "Add dog fact"
git push
```

```quiz
--- kind
choice
--- question
You made a new commit. What do you type to send it?
--- right
`git push`
--- wrong
`git init`
`git hello`
```

## Oops!

| Message | Fix |
| --- | --- |
| `has no upstream branch` | `git push -u origin main` |
| `Repository not found` | Check the address |
| `src refspec main does not match` | Commit something first |

```quiz
--- kind
choice
--- question
You pushed but don't see your change on GitHub. Why?
--- right
You forgot to commit first
--- wrong
GitHub is asleep
The file is too short
```

```quiz
--- kind
choice
--- question
Your push is rejected. What do you try first?
--- right
`git pull`, then push again
--- wrong
Delete everything
Cry
```

## What you learned

- `git remote add origin address` = connect (once).
- `git push -u origin main` = first push.
- `git push` = every push after that.

```exercise
--- lang
git
--- title
Connect
--- case
Connect your project to GitHub: add `https://github.com/sam/notes.git` as `origin`.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
--- steps
1. Connect to `https://github.com/sam/notes.git` as `origin`.
--- starter
# Type below

--- tests
test("origin is set", () => expect(repo().remotes.origin).toBe("https://github.com/sam/notes.git"));
--- hint
`git remote add origin https://github.com/sam/notes.git`
--- solution
git remote add origin https://github.com/sam/notes.git
```

```exercise
--- lang
git
--- title
Push it
--- case
Send your work to GitHub for the very first time: push.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
echo "Hi" > notes.txt
git add .
git commit -m "Add notes"
git remote add origin https://github.com/sam/notes.git
--- steps
1. Push for the first time.
--- starter
# Type below

--- tests
test("GitHub has Add notes", () => expect(github("sam/notes").messages).toEqual(["Add notes"]));
--- hint
`git push -u origin main`
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
Read the hint
--- case
The push fails, but Git tells you what to type instead! Run it and do what it says.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
echo "Hi" > notes.txt
git add .
git commit -m "Add notes"
git remote add origin https://github.com/sam/notes.git
--- prompt
Run it. Git tells you what to type instead!
--- starter
git push
--- tests
test("GitHub has Add notes", () => expect(github("sam/notes").messages).toEqual(["Add notes"]));
--- hint
`git push -u origin main`
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
Update
--- case
Your poem grows: add `Violets are blue` as a new line in `poem.txt`, commit it as `Add line two`, and push.
--- setup
@github sam/poem empty
mkdir poem
cd poem
git init
echo "Roses are red" > poem.txt
git add .
git commit -m "Add poem"
git remote add origin https://github.com/sam/poem.git
git push -u origin main
--- steps
1. `echo "Violets are blue" >> poem.txt`
2. Commit as `Add line two`.
3. Push.
--- starter
# Type below

--- tests
test("GitHub has Add line two", () => expect(github("sam/poem").messages[0]).toBe("Add line two"));
--- hint
`git commit -am "Add line two"`, then `git push`.
--- solution
echo "Violets are blue" >> poem.txt
git commit -am "Add line two"
git push
```

```exercise
--- lang
git
--- title
Nothing to push
--- case
There's nothing to push yet: nothing is saved! Add and commit first, then push.
--- setup
@github sam/poem empty
mkdir poem
cd poem
git init
echo "Roses" > poem.txt
git remote add origin https://github.com/sam/poem.git
--- prompt
Run it. There's no commit yet! Add and commit first.
--- starter
git push -u origin main
--- tests
test("GitHub has poem.txt", () => expect(github("sam/poem").files["poem.txt"]).toBe("Roses"));
--- hint
`git add poem.txt` and `git commit -m "Add poem"` before the push.
--- solution
git add poem.txt
git commit -m "Add poem"
git push -u origin main
```

```exercise
--- lang
git
--- title
All the way
--- case
All the way to GitHub: make a repository `hello` with `index.html` holding `Hello!`, commit it as `Add home page`, then connect to `https://github.com/sam/hello.git` and push.
--- setup
@github sam/hello empty
--- steps
1. Make a repo `hello` with `index.html` holding `Hello!`.
2. Add, commit as `Add home page`.
3. Connect to `https://github.com/sam/hello.git` and push.
--- starter
# Type below

--- tests
test("GitHub has index.html", () => expect(github("sam/hello").files["index.html"]).toBe("Hello!"));
--- hint
mkdir, cd, git init, echo, add, commit, remote add, push -u.
--- solution
mkdir hello
cd hello
git init
echo "Hello!" > index.html
git add index.html
git commit -m "Add home page"
git remote add origin https://github.com/sam/hello.git
git push -u origin main
```
