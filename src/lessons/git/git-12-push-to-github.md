---
number: 12
title: Push to GitHub
tagline: Connect your repository to GitHub and send your saves up to the cloud.
status: full
minutes: 40
---

Time to put your project online! You'll make an empty repository on GitHub, connect your computer's repository to it, and **push** your commits up.

## Step 1: Make a new repository on GitHub

On github.com (signed in):

1. Click the **+** at the top right, then **New repository**.
2. Type a **Repository name**, like `my-site`. Use small letters and dashes.
3. Choose **Public** (anyone can see it) or **Private** (only you).
4. Leave **Add a README file** unticked. Your repository on GitHub should start **empty**, because your commits are coming from your computer.
5. Click **Create repository**.

GitHub then shows the repository's address. Copy it. It looks like this:

```
https://github.com/sam/my-site.git
```

> **In this course**, the pretend GitHub already has an empty repository waiting for you in each task. You just connect and push.

```quiz
--- kind
choice
--- question
Where do you make a new repository on GitHub?
--- right
The "+" menu, then New repository
--- wrong
In the terminal with `git new`
In VS Code's settings
```

```quiz
--- kind
choice
--- question
Your local project already has commits. Should the new GitHub repository start with a README?
--- right
No, leave it empty to avoid a clash
--- wrong
Yes, always
It must have three files
```

## Step 2: Connect with git remote add

Your repository needs to know GitHub's address. `git remote add` saves it under a short nickname. Everyone uses the nickname **origin**:

```git run
--- setup
@github sam/my-site empty
mkdir my-site
cd my-site
git init
echo "<h1>My Site</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
git remote add origin https://github.com/sam/my-site.git
git remote -v
```

You only do this **once** per repository.

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
git remote ___ origin https://github.com/sam/my-site.git
--- right
`add`
--- wrong
`connect`
`push`
```

```quiz
--- kind
choice
--- question
Which command shows the remotes you've added?
--- right
`git remote -v`
--- wrong
`git show remote`
`git origin`
```

## Step 3: Push your commits

`git push` sends your commits to GitHub. The first time, tell Git **where** (origin) and **which branch** (main), and add `-u` so Git remembers it for next time:

```git run
--- setup
@github sam/my-site empty
mkdir my-site
cd my-site
git init
echo "<h1>My Site</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/my-site.git
--- commands
git push -u origin main
git status
```

Refresh the GitHub page: your files and your commit are there!

> **Signing in.** On a real computer, the first push asks you to sign in to GitHub, usually in a browser window. That's normal. Never type your GitHub password into a website you don't trust.

> **`git branch -M main`**: GitHub's instructions include this line. It renames your branch to `main` in case your computer called it `master`. Your branch is already called main here, so you can skip it, but it does no harm.

```try
--- lang
git
--- title
Your first push
--- setup
@github sam/pet-facts empty
mkdir pet-facts
cd pet-facts
git init
echo "Cats sleep 15 hours a day" > facts.txt
git add .
git commit -m "Add cat fact"
--- prompt
There's an empty repository waiting on GitHub at `https://github.com/sam/pet-facts.git`.
--- steps
1. Connect your repository to it, using the name `origin`.
2. Push `main` to `origin`, with `-u`.
--- starter
# Type your commands below

--- tests
test("origin points to GitHub", () => expect(repo().remotes.origin).toBe("https://github.com/sam/pet-facts.git"));
test("GitHub has your commit", () => expect(github("sam/pet-facts").messages).toEqual(["Add cat fact"]));
test("main remembers where to push (-u)", () => expect(repo().upstream.main).toBe("origin/main"));
--- hint
`git remote add origin https://github.com/sam/pet-facts.git`, then `git push -u origin main`.
--- solution
git remote add origin https://github.com/sam/pet-facts.git
git push -u origin main
```

```quiz
--- kind
choice
--- question
What does `git push -u origin main` do the first time?
--- right
Sends your commits to GitHub and remembers where to push
--- wrong
Downloads the project
Deletes the remote
```

## Push again and again

After the first `-u` push, Git remembers. From now on, the loop is:

1. Change files
2. `git add` and `git commit`
3. `git push`

```git run
--- setup
@github sam/my-site empty
mkdir my-site
cd my-site
git init
echo "<h1>My Site</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/my-site.git
git push -u origin main
--- commands
echo "<p>Welcome!</p>" >> index.html
git commit -am "Add welcome text"
git status
git push
git status
```

`git status` tells you when you have commits that aren't on GitHub yet: **Your branch is ahead of 'origin/main' by 1 commit**.

```try
--- lang
git
--- title
Push an update
--- setup
@github sam/pet-facts empty
mkdir pet-facts
cd pet-facts
git init
echo "Cats sleep 15 hours a day" > facts.txt
git add .
git commit -m "Add cat fact"
git remote add origin https://github.com/sam/pet-facts.git
git push -u origin main
--- prompt
This repository is already connected and pushed once.
--- steps
1. Add a second line `Dogs can smell 10000 times better than us` to `facts.txt`.
2. Commit it with the message `Add dog fact`.
3. Push it.
--- starter
# Type your commands below

--- tests
test("GitHub has both commits", () => expect(github("sam/pet-facts").messages).toEqual(["Add dog fact", "Add cat fact"]));
test("You used plain git push", () => check(typed("git push"), "After -u, git push is enough"));
--- hint
`echo "..." >> facts.txt`, `git commit -am "Add dog fact"`, `git push`.
--- solution
echo "Dogs can smell 10000 times better than us" >> facts.txt
git commit -am "Add dog fact"
git push
```

```quiz
--- kind
choice
--- question
After the first push with `-u`, what do you type next time?
--- right
`git push`
--- wrong
`git push -u origin main` with your password every time
`git init`
```

## When the push is rejected

If GitHub has commits that you **don't** have (maybe you edited a file on the GitHub website, or a friend pushed), Git refuses your push so nothing gets lost:

```git run
--- setup
@github sam/my-site
git clone https://github.com/sam/my-site.git
cd my-site
@teammate sam/my-site about.html "<h1>About</h1>" "Add about page"
--- commands
echo "<p>Hi</p>" >> index.html
git commit -am "Add greeting"
git push
```

The fix is to **pull** GitHub's new commits first, then push. You'll learn `git pull` in the next topic.

```quiz
--- kind
choice
--- question
Your push is rejected because GitHub has commits you don't have. What do you do?
--- right
`git pull` first, then push
--- wrong
Delete GitHub
Push harder with `--force` every time
```

```quiz
--- kind
choice
--- question
Why is `--force` dangerous?
--- right
It can wipe out other people's commits
--- wrong
It is slow
It changes your password
```

## Common mistakes

| Mistake | What you see | Fix |
| --- | --- | --- |
| Pushing before any commit | `src refspec main does not match any` | Make a commit first |
| `git push` the very first time | `has no upstream branch` | `git push -u origin main` |
| A typo in the address | `Repository not found` | Copy the address from GitHub again: `git remote set-url origin <url>` |
| `git remote add` twice | `remote origin already exists` | It's already connected: just push |
| Ticking "Add a README" on GitHub | Your first push is rejected | Start with an empty repository, or pull first |

```quiz
--- kind
choice
--- question
You push but nothing new shows on GitHub. What did you forget?
--- right
To commit your changes before pushing
--- wrong
To refresh your computer
To rename the file
```

## What you learned

- Make an **empty** repository on GitHub and copy its address.
- `git remote add origin <address>` connects your repository (once).
- `git push -u origin main` sends your commits the first time; after that, just `git push`.
- `git status` tells you when you're ahead of GitHub.
- A rejected push means GitHub has commits you don't have: pull first.

Next: getting code **from** GitHub with clone and pull.

```exercise
--- lang
git
--- title
Connect it
--- case
Your notes project is on your computer and an empty repository waits on GitHub. Connect this repository to `https://github.com/sam/notes.git` with the name `origin`.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
--- steps
1. Connect this repository to `https://github.com/sam/notes.git` with the name `origin`.
--- starter
# Type your command below

--- tests
test("origin points to the notes repository", () => expect(repo().remotes.origin).toBe("https://github.com/sam/notes.git"));
--- hint
`git remote add origin https://github.com/sam/notes.git`
--- solution
git remote add origin https://github.com/sam/notes.git
```

```exercise
--- lang
git
--- title
Check the connection
--- case
Make sure the connection is right: show the remote address.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
git remote add origin https://github.com/sam/notes.git
--- steps
1. Show the remote address to check it.
--- starter
# Type your command below

--- tests
test("You used git remote -v", () => check(typed("git remote -v"), "Type: git remote -v"));
--- hint
`git remote -v`
--- solution
git remote -v
```

```exercise
--- lang
git
--- title
First push
--- case
This repository is connected but has never been pushed. Push `main` to `origin` and set it up to remember (`-u`).
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
echo "Remember the milk" > notes.txt
git add .
git commit -m "Add notes"
git remote add origin https://github.com/sam/notes.git
--- prompt
Already connected, never pushed.
--- steps
1. Push `main` to `origin` and set it up to remember (`-u`).
--- starter
# Type your command below

--- tests
test("GitHub has the commit Add notes", () => expect(github("sam/notes").messages).toEqual(["Add notes"]));
test("main tracks origin/main", () => expect(repo().upstream.main).toBe("origin/main"));
--- hint
`git push -u origin main`
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
No upstream yet
--- case
The first push fails because Git doesn't know where `main` should go yet. Run it, read the message, and fix it.
--- setup
@github sam/notes empty
mkdir notes
cd notes
git init
echo "Remember the milk" > notes.txt
git add .
git commit -m "Add notes"
git remote add origin https://github.com/sam/notes.git
--- prompt
The starter's push fails the first time. Run it, read the message, and fix it.
--- starter
git push
--- tests
test("GitHub has the commit", () => expect(github("sam/notes").messages).toEqual(["Add notes"]));
--- hint
Git's message tells you the exact command to use.
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
Commit first
--- case
The starter tries to push, but there's nothing to push yet: the files were never committed. Fix it.
--- setup
@github sam/poems empty
mkdir poems
cd poems
git init
echo "Roses are red" > poem.txt
git remote add origin https://github.com/sam/poems.git
--- prompt
The starter tries to push, but there's nothing to push yet. Fix it.
--- starter
git push -u origin main
--- tests
test("GitHub has a commit with poem.txt", () => check(github("sam/poems").files["poem.txt"] === "Roses are red", "Add and commit poem.txt before pushing"));
--- hint
Add and commit `poem.txt` before the push line.
--- solution
git add poem.txt
git commit -m "Add poem"
git push -u origin main
```

```exercise
--- lang
git
--- title
Push an update
--- case
Your poem grows. Add the line `Violets are blue` to `poem.txt`, commit it with the message `Add second line`, and push it.
--- setup
@github sam/poems empty
mkdir poems
cd poems
git init
echo "Roses are red" > poem.txt
git add .
git commit -m "Add poem"
git remote add origin https://github.com/sam/poems.git
git push -u origin main
--- steps
1. Add the line `Violets are blue` to `poem.txt`.
2. Commit it with the message `Add second line`.
3. Push it.
--- starter
# Type your commands below

--- tests
test("GitHub has Add second line", () => expect(github("sam/poems").messages[0]).toBe("Add second line"));
test("The poem on GitHub has both lines", () => expect(github("sam/poems").files["poem.txt"]).toBe("Roses are red\nViolets are blue"));
--- hint
`>>`, `git commit -am`, `git push`.
--- solution
echo "Violets are blue" >> poem.txt
git commit -am "Add second line"
git push
```

```exercise
--- lang
git
--- title
Ahead of GitHub?
--- case
You made a commit but haven't pushed it. Use `git status` to see that you're ahead, push, then use `git status` again to see you're up to date.
--- setup
@github sam/poems empty
mkdir poems
cd poems
git init
echo "Roses are red" > poem.txt
git add .
git commit -m "Add poem"
git remote add origin https://github.com/sam/poems.git
git push -u origin main
echo "Sugar is sweet" >> poem.txt
git commit -am "Add third line"
--- prompt
You made a commit but haven't pushed it.
--- steps
1. Use `git status` to see that you're ahead.
2. Push.
3. Use `git status` again to see you're up to date.
--- starter
# Type your commands below

--- tests
test("GitHub has Add third line", () => expect(github("sam/poems").messages[0]).toBe("Add third line"));
test("You checked the status before and after pushing", () => { const r = ran(); const p = r.indexOf("git push"); check(r.indexOf("git status") > -1 && r.indexOf("git status") < p && r.lastIndexOf("git status") > p, "git status, git push, git status"); });
--- hint
`git status`, `git push`, `git status`.
--- solution
git status
git push
git status
```

```exercise
--- lang
git
--- title
Fix the address
--- case
The remote address has a typo (`spce-game`), so the push fails. Run the starter to see the error, fix the address with `git remote set-url origin https://github.com/sam/space-game.git`, then push with `-u`.
--- setup
@github sam/space-game empty
mkdir space-game
cd space-game
git init
echo "fly()" > game.js
git add .
git commit -m "Add game"
git remote add origin https://github.com/sam/spce-game.git
--- prompt
The remote address has a typo (`spce-game`), so the push fails. Run the starter to see the error.
--- steps
1. Fix the address with `git remote set-url origin https://github.com/sam/space-game.git`.
2. Push with `-u`.
--- starter
git push -u origin main
--- tests
test("origin points to the right address", () => expect(repo().remotes.origin).toBe("https://github.com/sam/space-game.git"));
test("GitHub has the game", () => expect(github("sam/space-game").messages).toEqual(["Add game"]));
--- hint
Put the `set-url` line **before** the push.
--- solution
git remote set-url origin https://github.com/sam/space-game.git
git push -u origin main
```

```exercise
--- lang
git
--- title
From nothing to GitHub
--- case
An empty repository `https://github.com/sam/hello-world.git` is waiting on GitHub, and you're in your home folder. Make a repository called `hello-world`, make `index.html` holding `<h1>Hello, world!</h1>` and commit it as `Add home page`, then connect to GitHub and push with `-u`.
--- setup
@github sam/hello-world empty
--- prompt
An empty repository `https://github.com/sam/hello-world.git` is waiting on GitHub. You're in your home folder.
--- steps
1. Make a repository called `hello-world` on your computer.
2. Make `index.html` holding `<h1>Hello, world!</h1>`, add it and commit it as `Add home page`.
3. Connect to GitHub and push with `-u`.
--- starter
# Type your commands below

--- tests
test("GitHub has the commit Add home page", () => expect(github("sam/hello-world").messages).toEqual(["Add home page"]));
test("GitHub has index.html with the heading", () => expect(github("sam/hello-world").files["index.html"]).toBe("<h1>Hello, world!</h1>"));
--- hint
`mkdir`, `cd`, `git init`, `echo`, `git add`, `git commit`, `git remote add origin ...`, `git push -u origin main`.
--- solution
mkdir hello-world
cd hello-world
git init
echo "<h1>Hello, world!</h1>" > index.html
git add index.html
git commit -m "Add home page"
git remote add origin https://github.com/sam/hello-world.git
git push -u origin main
```

```exercise
--- lang
git
--- title
Challenge: three commits, one push
--- case
You can make several commits and push them all at once. Make `menu.html` holding `<p>Bread R20</p>` and commit it as `Add menu page`; make `contact.html` holding `<p>Call us</p>` and commit it as `Add contact page`; make `README.md` holding `# Bakery` and commit it as `Add README`. Then push once.
--- setup
@github sam/bakery empty
mkdir bakery
cd bakery
git init
echo "<h1>Bakery</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/bakery.git
git push -u origin main
--- prompt
You can make several commits and push them all at once.
--- steps
1. Make `menu.html` holding `<p>Bread R20</p>`: add and commit as `Add menu page`.
2. Make `contact.html` holding `<p>Call us</p>`: add and commit as `Add contact page`.
3. Make `README.md` holding `# Bakery`: add and commit as `Add README`.
4. Push once.
--- starter
# Type your commands below

--- tests
test("GitHub has all four commits", () => expect(github("sam/bakery").messages).toEqual(["Add README", "Add contact page", "Add menu page", "Add home page"]));
test("You pushed only once at the end", () => check(ran().filter((c) => c.startsWith("git push")).length === 1 && ran()[ran().length - 1].startsWith("git push"), "Push once, after all three commits"));
--- hint
Three rounds of echo → add → commit, then a single `git push`.
--- solution
echo "<p>Bread R20</p>" > menu.html
git add menu.html
git commit -m "Add menu page"
echo "<p>Call us</p>" > contact.html
git add contact.html
git commit -m "Add contact page"
echo "# Bakery" > README.md
git add README.md
git commit -m "Add README"
git push
```
