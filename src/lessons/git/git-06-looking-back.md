---
number: 6
title: Looking Back
tagline: Read your project's story with git log, git diff and git show.
status: full
minutes: 35
---

Every commit you make is kept, with its message, its author and its own id. Now you'll learn to **read** that history: what happened, when, and exactly which lines changed.

## git log: the list of all your saves

`git log` shows every commit, **newest first**:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add heading colour"
--- commands
git log
```

Each commit shows:

| Part | Example | Meaning |
| --- | --- | --- |
| `commit` + id | `commit 15d73ad` | The commit's own code (real Git shows 40 characters; the first 7 are enough) |
| `(HEAD -> main)` | | "You are here": the newest commit on your branch |
| `Author` | `Sam <sam@example.com>` | Who made it (from `git config`) |
| The message | `Add heading colour` | What changed |

```quiz
--- kind
choice
--- question
Which command lists all your commits?
--- right
`git log`
--- wrong
`git list`
`git history --all-files`
```

```quiz
--- kind
choice
--- question
Which commit does `git log` show first?
--- right
The newest one
--- wrong
The oldest one
A random one
```

## The short version

`git log --oneline` shows one line per commit: just the id and the message. It's the one you'll use most:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add heading colour"
echo "<p>Hi</p>" >> index.html
git add .
git commit -m "Add greeting"
--- commands
git log --oneline
git log --oneline -2
```

Add `-2` (or `-3`, `-5`…) to see only the newest few.

```try
--- lang
git
--- title
Read a project's history
--- setup
mkdir diary
cd diary
git init
echo "Monday: sunny" > week.txt
git add .
git commit -m "Add Monday"
echo "Tuesday: rain" >> week.txt
git add .
git commit -m "Add Tuesday"
echo "Wednesday: wind" >> week.txt
git add .
git commit -m "Add Wednesday"
--- prompt
The `diary` repository already has some commits.
--- steps
1. Show the full history with `git log`.
2. Show it again in short form, one line per commit.
3. Show only the newest **one** commit in short form.
--- starter
# Type your commands below

--- tests
test("You used git log", () => check(typed("git log"), "Type: git log"));
test("You used the short form", () => check(typed("git log --oneline"), "Type: git log --oneline"));
test("You showed only the newest commit", () => check(typed(/^git log --oneline -(1|n 1)$/) || typed(/^git log -1 --oneline$/), "Type: git log --oneline -1"));
--- hint
`git log`, `git log --oneline`, `git log --oneline -1`.
--- solution
git log
git log --oneline
git log --oneline -1
```

```quiz
--- kind
choice
--- question
Which shows each commit on one line?
--- right
`git log --oneline`
--- wrong
`git log --short-please`
`git status -1`
```

## git diff: what changed, line by line

`git log` tells you **that** something changed. `git diff` shows **exactly what**. It compares your files with the last version you added:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Hello</h1>" > index.html
echo "<p>I like cats</p>" >> index.html
git add .
git commit -m "Add home page"
--- commands
echo "<h1>Hello</h1>" > index.html
echo "<p>I like dogs</p>" >> index.html
git diff
```

| Line starts with | Colour | Meaning |
| --- | --- | --- |
| `-` | red | This line was **taken away** |
| `+` | green | This line was **added** |
| a space | white | Didn't change (shown so you can see where you are) |

Changing a line shows as one `-` (old) and one `+` (new).

After `git add`, plain `git diff` shows nothing, because the change is in the box. To see what's **in the box**, use `git diff --staged`:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Hello</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
echo "<h1>Hello, world</h1>" > index.html
git add index.html
git diff
git diff --staged
```

```try
--- lang
git
--- title
What did I change?
--- setup
mkdir menu
cd menu
git init
echo "Pizza: R80" > prices.txt
echo "Juice: R20" >> prices.txt
git add .
git commit -m "Add prices"
echo "Pizza: R85" > prices.txt
echo "Juice: R20" >> prices.txt
--- prompt
Someone changed a price in `prices.txt`, but didn't say which one.
--- steps
1. Use `git diff` to see the change.
2. Add the file, then use `git diff --staged` to see what's in the box.
3. Commit it with a message that says which price changed.
--- starter
# Type your commands below

--- tests
test("You looked at the change with git diff", () => check(typed("git diff"), "Start with: git diff"));
test("You looked in the box with git diff --staged", () => check(typed("git diff --staged") || typed("git diff --cached"), "After git add, use: git diff --staged"));
test("The commit message mentions the pizza price", () => check(/pizza/i.test(repo().messages[0] || "") && repo().commits === 2, "Commit with a message like: Change pizza price to R85"));
--- hint
`git diff`, `git add prices.txt`, `git diff --staged`, then commit.
--- solution
git diff
git add prices.txt
git diff --staged
git commit -m "Change pizza price to R85"
```

```quiz
--- kind
choice
--- question
What does `git diff` show?
--- right
The lines you changed that are not added yet
--- wrong
Your commits on GitHub
The difference between two computers
```

## Commit ids and git show

Every commit has its own id, like `a1b2c3d`. You can use it to look at **one** commit: `git show` plus the id shows its message and exactly what it changed.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add heading colour"
--- commands
git log --oneline
git show HEAD
```

`HEAD` means "the commit you're on now" (the newest one). To look at an older commit, copy its id from `git log --oneline`. You only need the first 4 to 7 characters.

```try
--- lang
git
--- title
Inspect an old commit
--- setup
mkdir zoo
cd zoo
git init
echo "Lion" > animals.txt
git add .
git commit -m "Add lion"
echo "Zebra" >> animals.txt
git add .
git commit -m "Add zebra"
echo "Panda" >> animals.txt
git add .
git commit -m "Add panda"
--- steps
1. Run `git log --oneline` and press **Run commands** to see the ids.
2. Find the id of the commit **Add zebra**.
3. On a new line, type `git show` and that id. Run again to see what it changed.
--- starter
git log --oneline

--- tests
test("You used git show with the id of Add zebra", () => { const id = repo().log.find((c) => c.message === "Add zebra").id; check(ran().some((c) => c.startsWith("git show ") && c.length >= 13 && id.startsWith(c.slice(9))), "Copy the id next to Add zebra (at least 4 characters) after git show"); });
--- hint
The ids are the codes at the start of each line from `git log --oneline`. Copy the one next to "Add zebra".
--- solution
git log --oneline
git show c815e0d
```

```quiz
--- kind
choice
--- question
What does `git show a1b2c3d` do?
--- right
Shows what that commit changed
--- wrong
Deletes that commit
Makes a new branch
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| `git diff` shows nothing | Your changes are already added (in the box) | Use `git diff --staged` |
| `git log` in a new repository | `does not have any commits yet` | Make a commit first |
| Mistyped id in `git show` | `bad revision` | Copy the id from `git log --oneline` |
| Expecting oldest first | `git log` shows the newest at the top | Read from the bottom up to see the story in order |

```quiz
--- kind
choice
--- question
`git diff` shows nothing, but you changed a file. Why?
--- right
You already added it: use `git diff --staged`
--- wrong
The change was deleted
Git can't see changes
```

## What you learned

- `git log` lists every commit, newest first. `git log --oneline` is the short form; `-2` limits it.
- `git diff` shows line-by-line changes: `-` taken away (red), `+` added (green).
- `git diff --staged` shows what's in the box, ready to commit.
- Every commit has an id. `git show <id>` (or `git show HEAD`) shows one commit.

Next: what to do when you make a mistake.

```exercise
--- lang
git
--- title
The full history
--- case
You want to see every save point in this project. Show the full history.
--- setup
mkdir site
cd site
git init
echo "<h1>Hi</h1>" > index.html
git add .
git commit -m "Add home page"
--- steps
1. Show the full history.
--- starter
# Type your command below

--- tests
test("You used git log", () => check(typed("git log"), "Type: git log"));
--- hint
`git log`
--- solution
git log
```

```exercise
--- lang
git
--- title
One line each
--- case
The full history is long. Show it with one line per commit.
--- setup
mkdir site
cd site
git init
echo "a" > a.txt
git add .
git commit -m "Add a"
echo "b" > b.txt
git add .
git commit -m "Add b"
--- steps
1. Show the history with one line per commit.
--- starter
# Type your command below

--- tests
test("You used git log --oneline", () => check(typed("git log --oneline"), "Type: git log --oneline"));
--- hint
`--oneline` with two dashes.
--- solution
git log --oneline
```

```exercise
--- lang
git
--- title
Just the newest two
--- case
You only care about the latest work. Show the newest **two** commits, one line each.
--- setup
mkdir site
cd site
git init
echo "1" > n.txt
git add .
git commit -m "Add one"
echo "2" >> n.txt
git add .
git commit -m "Add two"
echo "3" >> n.txt
git add .
git commit -m "Add three"
--- steps
1. Show only the newest **two** commits, one line each.
--- starter
# Type your command below

--- tests
test("You showed the newest two commits", () => check(typed(/^git log (--oneline -2|-2 --oneline|--oneline -n 2)$/), "Type: git log --oneline -2"));
--- hint
`git log --oneline -2`
--- solution
git log --oneline -2
```

```exercise
--- lang
git
--- title
Spot the difference
--- case
Someone changed one word in `poem.txt`, but nobody saved it yet. Show the change with `git diff`.
--- setup
mkdir poem
cd poem
git init
echo "Roses are red" > poem.txt
echo "Violets are blue" >> poem.txt
git add .
git commit -m "Add poem"
echo "Roses are red" > poem.txt
echo "Violets are purple" >> poem.txt
--- prompt
Someone changed one word in `poem.txt`.
--- steps
1. Show the change with `git diff`.
--- starter
# Type your command below

--- tests
test("You used git diff", () => check(typed("git diff"), "Type: git diff"));
--- hint
`git diff`
--- solution
git diff
```

```exercise
--- lang
git
--- title
What's in the box?
--- case
The change is already in the staging area, so plain `git diff` shows nothing. Show what's in the staging area instead.
--- setup
mkdir poem
cd poem
git init
echo "Roses are red" > poem.txt
git add .
git commit -m "Add poem"
echo "Sugar is sweet" >> poem.txt
git add poem.txt
--- prompt
The change is already added, so plain `git diff` shows nothing.
--- steps
1. Show what's in the staging area.
--- starter
# Type your command below

--- tests
test("You looked at the staged changes", () => check(typed("git diff --staged") || typed("git diff --cached"), "Type: git diff --staged"));
--- hint
`git diff --staged`
--- solution
git diff --staged
```

```exercise
--- lang
git
--- title
Look at the newest commit
--- case
What did the last save point change? Show the newest commit using `HEAD`.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<p>News</p>" >> index.html
git add .
git commit -m "Add news"
--- steps
1. Show what the newest commit changed, using `HEAD`.
--- starter
# Type your command below

--- tests
test("You used git show HEAD", () => check(typed("git show HEAD") || typed("git show"), "Type: git show HEAD"));
--- hint
`git show HEAD`
--- solution
git show HEAD
```

```exercise
--- lang
git
--- title
Find the first commit
--- case
Go back to the very beginning. Use `git log --oneline` to find the id of **Add player** (the oldest commit, at the bottom), then use `git show` with that id.
--- setup
mkdir game
cd game
git init
echo "player" > game.js
git add .
git commit -m "Add player"
echo "enemy" >> game.js
git add .
git commit -m "Add enemy"
echo "score" >> game.js
git add .
git commit -m "Add score"
--- steps
1. Run `git log --oneline` to find the id of **Add player** (the oldest commit, at the bottom).
2. Use `git show` with that id.
--- starter
git log --oneline

--- tests
test("You showed the Add player commit", () => { const id = repo().log.find((c) => c.message === "Add player").id; check(ran().some((c) => c.startsWith("git show ") && c.length >= 13 && id.startsWith(c.slice(9))), "Copy the id next to Add player after git show"); });
--- hint
The oldest commit is the last line of `git log --oneline`.
--- solution
git log --oneline
git show abbd53e
```

```exercise
--- lang
git
--- title
Check, then commit
--- case
Always look before you save. Check the change with `git diff`, add it and commit it with the message `Add bread to list`, then show the history in short form.
--- setup
mkdir notes
cd notes
git init
echo "Buy milk" > list.txt
git add .
git commit -m "Add list"
echo "Buy bread" >> list.txt
--- steps
1. Look at the change with `git diff`.
2. Add it and commit it with the message `Add bread to list`.
3. Show the history in short form.
--- starter
# Type your commands below

--- tests
test("You checked the change first", () => check(ran().indexOf("git diff") > -1 && ran().indexOf("git diff") < ran().findIndex((c) => c.startsWith("git commit")), "Use git diff before committing"));
test("The newest commit is Add bread to list", () => expect(repo().messages[0]).toBe("Add bread to list"));
test("You showed the history", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
`git diff`, `git add list.txt`, `git commit -m "Add bread to list"`, `git log --oneline`.
--- solution
git diff
git add list.txt
git commit -m "Add bread to list"
git log --oneline
```

```exercise
--- lang
git
--- title
Fix the history commands
--- case
These history commands have mistakes: one command has an extra letter and one flag is missing a dash. Run them, read the errors, and fix them.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- prompt
These commands have mistakes. Run them, read the errors, fix them.
--- starter
git logs --oneline
git diff -staged
--- tests
test("You showed the short history", () => check(typed("git log --oneline"), "It's git log, not git logs"));
test("You showed the staged changes", () => check(typed("git diff --staged"), "Two dashes: --staged"));
--- hint
`log` not `logs`, and two dashes before `staged`.
--- solution
git log --oneline
git diff --staged
```

```exercise
--- lang
git
--- title
Challenge: detective work
--- case
Be a detective at the shop. Show the short history, then use `git show` with the id of **Update opening hours** to see what it changed. Someone has also changed the phone number without saving it: show that with `git diff`, then add and commit it with a message that mentions the phone number.
--- setup
mkdir shop
cd shop
git init
echo "Open: 9 to 5" > info.txt
git add .
git commit -m "Add shop info"
echo "Open: 9 to 5" > info.txt
echo "Phone: 555 0101" >> info.txt
git add .
git commit -m "Add phone number"
echo "Open: 8 to 6" > info.txt
echo "Phone: 555 0101" >> info.txt
git add .
git commit -m "Update opening hours"
echo "Open: 8 to 6" > info.txt
echo "Phone: 555 0199" >> info.txt
--- prompt
The opening hours changed at some point, and someone has just changed the phone number without saving it.
--- steps
1. Show the short history.
2. Use `git show` with the id of **Update opening hours** to see what it changed.
3. Use `git diff` to see the unsaved change.
4. Add and commit the unsaved change with a message mentioning the **phone**.
--- starter
# Type your commands below

--- tests
test("You showed the short history", () => check(typed("git log --oneline"), "Start with git log --oneline"));
test("You inspected Update opening hours", () => { const id = repo().log.find((c) => c.message === "Update opening hours").id; check(ran().some((c) => c.startsWith("git show ") && c.length >= 13 && id.startsWith(c.slice(9))), "git show with the id of Update opening hours"); });
test("You used git diff", () => check(typed("git diff"), "Use git diff to see the unsaved change"));
test("The phone change is committed", () => check(/phone/i.test(repo().messages[0]) && repo().committed["info.txt"].includes("0199"), "Add info.txt and commit with a message about the phone number"));
--- hint
Run `git log --oneline` first and copy the id next to "Update opening hours".
--- solution
git log --oneline
git show 25bb5eb
git diff
git add info.txt
git commit -m "Change phone number"
```
