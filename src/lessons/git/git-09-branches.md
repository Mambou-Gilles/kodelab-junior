---
number: 9
title: Branches
tagline: Try new ideas on a safe copy, while main keeps working.
status: full
minutes: 35
---

You want to try a wild new colour scheme for your website. But what if it looks terrible? With **branches**, you can experiment on a separate line of work, and your working version stays safe.

## A safe copy

So far, all your commits went in a line on one branch: **main**. A new branch is like a copy of your project at this moment, where you can make new commits without touching main.

| Branch | Like… |
| --- | --- |
| `main` | The finished book on the shelf |
| `new-colors` | A notebook where you try out a new chapter |

If the idea works, you join it back into main (that's **merging**, next topic). If it doesn't, you throw the branch away. Main never noticed.

```quiz
--- kind
choice
--- question
What is a branch?
--- right
A separate line of work where you can try ideas safely
--- wrong
A backup on a USB stick
A folder in your computer
```

```quiz
--- kind
choice
--- question
Why try a new feature on a branch?
--- right
`main` stays working while you experiment
--- wrong
Branches make code faster
Git needs at least two branches
```

## See your branches

`git branch` lists your branches. The `*` (and the green colour) shows the one you're on:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
git branch
```

> **The card shows `- main`, but real Git shows `* main`.** The star marks the branch you're on.

```quiz
--- kind
choice
--- question
Which command lists your branches?
--- right
`git branch`
--- wrong
`git list-branches`
`git log --branches-only`
```

```quiz
--- kind
choice
--- question
In the `git branch` list, how do you know which branch you're on?
--- right
It has a `*` next to it
--- wrong
It is in capitals
It is always last
```

## Make a branch and switch to it

`git switch -c name` makes a new branch **and** moves onto it (`-c` means "create"). The prompt shows the branch you're on:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
git switch -c new-colors
git branch
```

Branch names use small letters and dashes, with no spaces: `new-colors`, `fix-menu`, `add-gallery`. Pick a name that says what you're trying.

> **Older tutorials** use `git checkout -b name` instead of `git switch -c name`. Both work; `switch` is the newer, clearer one.

```try
--- lang
git
--- title
Start an experiment
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
--- steps
1. Make a branch called `faster-player` and switch to it.
2. List your branches to check you're on it.
--- starter
# Type your commands below

--- tests
test("There is a branch called faster-player", () => expect(repo().branches).toContain("faster-player"));
test("You are on faster-player", () => expect(repo().branch).toBe("faster-player"));
test("You listed the branches", () => check(typed("git branch"), "Finish with git branch"));
--- hint
`git switch -c faster-player`, then `git branch`.
--- solution
git switch -c faster-player
git branch
```

```quiz
--- kind
fill
--- question
Fill in the gap to make a branch and switch to it.
--- code
git switch ___ new-menu
--- right
`-c`
--- wrong
`-m`
`--go`
```

## Commits on a branch

Commits you make now go on the branch you're on. Main doesn't change. Watch: when you switch back to main, the file goes back to main's version!

```git run
--- setup
mkdir site
cd site
git init
echo "body { color: black; }" > style.css
git add .
git commit -m "Add styles"
--- commands
git switch -c new-colors
echo "body { color: hotpink; }" > style.css
git commit -am "Try pink text"
cat style.css
git switch main
cat style.css
git log --oneline
```

`git commit -am "message"` is a shortcut: it adds every **changed** file Git already tracks, then commits. (New files still need `git add`.)

Git changes the files in your folder to match the branch you switch to. Your pink version isn't lost: it's waiting on the `new-colors` branch.

```try
--- lang
git
--- title
Try it on a branch
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
--- steps
1. Make a branch called `faster-player` and switch to it.
2. Change `game.js` to `speed = 10`, then commit it with the message `Make player faster`.
3. Switch back to `main` and show `game.js`. It should still say `speed = 5`.
--- starter
# Type your commands below

--- tests
test("faster-player has the commit Make player faster", () => expect(repo().messagesOf("faster-player")[0]).toBe("Make player faster"));
test("main does not have that commit", () => check(!repo().messagesOf("main").includes("Make player faster"), "Make the commit while you're on faster-player"));
test("You are back on main and game.js says speed = 5", () => check(repo().branch === "main" && read("game.js") === "speed = 5", "git switch main at the end"));
--- hint
`git switch -c faster-player`, `echo "speed = 10" > game.js`, `git commit -am "Make player faster"`, `git switch main`, `cat game.js`.
--- solution
git switch -c faster-player
echo "speed = 10" > game.js
git commit -am "Make player faster"
git switch main
cat game.js
```

```quiz
--- kind
choice
--- question
You commit on `new-menu`. Does `main` change?
--- right
No, only `new-menu` gets the commit
--- wrong
Yes, both change
`main` is deleted
```

## Switching between branches

`git switch name` (without `-c`) moves to a branch that already exists. Commit or restore your changes before switching: if they'd be overwritten, Git stops you, so nothing gets lost.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c gallery
echo "<h1>Gallery</h1>" > index.html
git commit -am "Change heading on gallery"
git switch main
--- commands
echo "<h1>Home!!</h1>" > index.html
git switch gallery
git restore index.html
git switch gallery
```

```quiz
--- kind
choice
--- question
Which goes back to `main`?
--- right
`git switch main`
--- wrong
`git main`
`git branch -d main`
```

```quiz
--- kind
choice
--- question
You switch branch. What happens to the files in your folder?
--- right
They change to match that branch
--- wrong
Nothing
They're deleted
```

## Delete a branch

Idea didn't work out? Delete the branch with `git branch -d name`. Git only lets you do this if its work is already in your current branch. If you're sure you want to throw unmerged work away, `-D` (capital) forces it.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c bad-idea
echo "<blink>!!!</blink>" > index.html
git commit -am "Add blinking text"
git switch main
--- commands
git branch -d bad-idea
git branch -D bad-idea
git branch
```

```quiz
--- kind
choice
--- question
Which deletes a merged branch called `test`?
--- right
`git branch -d test`
--- wrong
`git delete test`
`git rm test`
```

```quiz
--- kind
choice
--- question
Why delete a branch after merging it?
--- right
To keep the list tidy: its commits are already in `main`
--- wrong
To lose the work
Git requires it
```

## Common mistakes

| Mistake | What you see | Fix |
| --- | --- | --- |
| Committing on main by accident | Your experiment is on main | Check the prompt (or `git branch`) before you start |
| Spaces in the name: `new colors` | Git uses only `new` | Use dashes: `new-colors` |
| `git switch new-colors` before it exists | `invalid reference` | Use `-c` to create it |
| Switching with unsaved changes | `would be overwritten` | Commit or restore first |
| Deleting the branch you're on | `Cannot delete branch` | Switch to main first |

```quiz
--- kind
choice
--- question
You made commits, then realise you were on `main`, not your branch. How could you have avoided it?
--- right
Check with `git status` or `git branch` before you start
--- wrong
Never commit
Use two computers
```

## What you learned

- A **branch** is a separate line of commits for trying ideas. `main` stays safe.
- `git branch` lists branches; `*` marks the one you're on.
- `git switch -c name` makes a branch and moves to it; `git switch name` moves to an existing one.
- Your files change to match the branch you're on.
- `git branch -d name` deletes a branch (`-D` forces it).

Next: bringing a good idea back into main with `git merge`.

```exercise
--- lang
git
--- title
List the branches
--- case
Which versions of this project exist? List the branches.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git branch dark-mode
--- steps
1. List the branches.
--- starter
# Type your command below

--- tests
test("You listed the branches", () => check(typed("git branch"), "Type: git branch"));
--- hint
`git branch`
--- solution
git branch
```

```exercise
--- lang
git
--- title
A new branch
--- case
You want to try a photo gallery without touching the main version. Make a branch called `add-gallery` and switch to it.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- steps
1. Make a branch called `add-gallery` and switch to it.
--- starter
# Type your command below

--- tests
test("You are on add-gallery", () => expect(repo().branch).toBe("add-gallery"));
--- hint
`git switch -c add-gallery`
--- solution
git switch -c add-gallery
```

```exercise
--- lang
git
--- title
Back to main
--- case
You're on the `dark-mode` branch and want to go back to the main version. Switch back to `main`.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git switch -c dark-mode
--- prompt
You're on the `dark-mode` branch.
--- steps
1. Switch back to `main`.
--- starter
# Type your command below

--- tests
test("You are on main", () => expect(repo().branch).toBe("main"));
--- hint
`git switch main`
--- solution
git switch main
```

```exercise
--- lang
git
--- title
Commit on a branch
--- case
Try a footer on its own branch. Make and switch to a branch called `add-footer`, add a line `<footer>Bye!</footer>` to `index.html`, and commit it with the message `Add footer`.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- steps
1. Make and switch to a branch called `add-footer`.
2. Add a line `<footer>Bye!</footer>` to `index.html` and commit it with the message `Add footer`.
--- starter
# Type your commands below

--- tests
test("add-footer has the commit Add footer", () => expect(repo().messagesOf("add-footer")[0]).toBe("Add footer"));
test("main does not have it", () => check(!repo().messagesOf("main").includes("Add footer"), "Commit on add-footer, not main"));
--- hint
`git switch -c add-footer`, `echo "<footer>Bye!</footer>" >> index.html`, `git commit -am "Add footer"`.
--- solution
git switch -c add-footer
echo "<footer>Bye!</footer>" >> index.html
git commit -am "Add footer"
```

```exercise
--- lang
git
--- title
Two versions of one file
--- case
You're on the `blue` branch. Show `style.css`, then switch to `main` and show `style.css` again, to see how one file can differ between branches.
--- setup
mkdir site
cd site
git init
echo "h1 { color: black; }" > style.css
git add .
git commit -m "Add styles"
git switch -c blue
echo "h1 { color: blue; }" > style.css
git commit -am "Make heading blue"
--- prompt
You're on the `blue` branch.
--- steps
1. Show `style.css`.
2. Switch to `main` and show `style.css` again. See the difference?
--- starter
# Type your commands below

--- tests
test("You showed the file twice", () => expect(ran().filter((c) => c === "cat style.css").length).toBe(2));
test("You ended on main", () => expect(repo().branch).toBe("main"));
--- hint
`cat style.css`, `git switch main`, `cat style.css`.
--- solution
cat style.css
git switch main
cat style.css
```

```exercise
--- lang
git
--- title
Fix the branch name
--- case
Branch names can't have spaces. Run the starter to see the problem, then fix it to make the branch `new-menu`.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- prompt
The starter tries to make a branch with a space in its name. Run it to see the problem, then fix it to make `new-menu`.
--- starter
git switch -c new menu
--- tests
test("You are on a branch called new-menu", () => expect(repo().branch).toBe("new-menu"));
--- hint
Use a dash instead of a space.
--- solution
git switch -c new-menu
```

```exercise
--- lang
git
--- title
It doesn't exist yet
--- case
The starter tries to switch to a branch that doesn't exist yet. Fix it so the branch `sounds` is created as you switch.
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
--- prompt
The starter tries to switch to a branch that doesn't exist. Fix it so the branch `sounds` is created.
--- starter
git switch sounds
--- tests
test("You are on sounds", () => expect(repo().branch).toBe("sounds"));
--- hint
Add `-c` to create it.
--- solution
git switch -c sounds
```

```exercise
--- lang
git
--- title
Save before you switch
--- case
You changed `index.html` on main and want to switch, but Git stops you. Run the starter to see why, then commit the change on main with the message `Add greeting` and switch to `about-page`.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c about-page
echo "<h1>About</h1>" > index.html
git commit -am "Change heading to About"
git switch main
echo "<h1>Home</h1><p>Hi</p>" > index.html
--- prompt
You changed `index.html` on main, and now want to switch. Git stops you. Run the starter to see why.
--- steps
1. Commit the change on main with the message `Add greeting`.
2. Then switch to `about-page`.
--- starter
git switch about-page
--- tests
test("main has the commit Add greeting", () => expect(repo().messagesOf("main")[0]).toBe("Add greeting"));
test("You are on about-page", () => expect(repo().branch).toBe("about-page"));
--- hint
`git commit -am "Add greeting"` before `git switch about-page`.
--- solution
git commit -am "Add greeting"
git switch about-page
```

```exercise
--- lang
git
--- title
Throw away a bad idea
--- case
You're on `comic-sans`, and you've decided it's a bad idea. Switch to `main`, force-delete the `comic-sans` branch (it was never merged), and list the branches.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c comic-sans
echo "body { font-family: Comic Sans MS; }" > style.css
git add .
git commit -m "Use Comic Sans everywhere"
--- prompt
You're on `comic-sans`. You've decided it's a bad idea.
--- steps
1. Switch to `main`.
2. Force-delete the `comic-sans` branch (it was never merged).
3. List the branches.
--- starter
# Type your commands below

--- tests
test("comic-sans is deleted", () => check(!repo().branches.includes("comic-sans"), "git branch -D comic-sans"));
test("You are on main", () => expect(repo().branch).toBe("main"));
test("You listed the branches", () => expect(ran()[ran().length - 1]).toBe("git branch"));
--- hint
`git switch main`, `git branch -D comic-sans`, `git branch`.
--- solution
git switch main
git branch -D comic-sans
git branch
```

```exercise
--- lang
git
--- title
Challenge: two experiments
--- case
Try two ideas on two different branches, both started from main. Make the branch `add-photos`; on it, make `photos.html` holding `<img src=cat.jpg>` and commit it as `Add photos page`. Switch back to `main`, make the branch `add-games`, make `games.html` holding `<p>Games</p>` and commit it as `Add games page`. Then switch to `main` and list your branches.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- prompt
Try two ideas on two different branches, both started from main.
--- steps
1. Make branch `add-photos`. On it, make `photos.html` holding `<img src=cat.jpg>`. Add and commit it as `Add photos page`.
2. Switch back to `main`.
3. Make branch `add-games`. On it, make `games.html` holding `<p>Games</p>`. Add and commit it as `Add games page`.
4. Switch to `main` and list your branches.
--- starter
# Type your commands below

--- tests
test("add-photos has only the photos commit on top of main", () => expect(repo().messagesOf("add-photos")).toEqual(["Add photos page", "Add home page"]));
test("add-games has only the games commit on top of main", () => expect(repo().messagesOf("add-games")).toEqual(["Add games page", "Add home page"]));
test("main has neither", () => expect(repo().messagesOf("main")).toEqual(["Add home page"]));
test("You ended on main", () => expect(repo().branch).toBe("main"));
--- hint
Remember to `git switch main` **before** making the second branch, so it starts from main.
--- solution
git switch -c add-photos
echo "<img src=cat.jpg>" > photos.html
git add photos.html
git commit -m "Add photos page"
git switch main
git switch -c add-games
echo "<p>Games</p>" > games.html
git add games.html
git commit -m "Add games page"
git switch main
git branch
```
