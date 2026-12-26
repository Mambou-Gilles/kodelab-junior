---
number: 10
title: Merging and Conflicts
tagline: Bring a good idea back into main, and fix it when changes clash.
status: full
minutes: 40
---

Your experiment on a branch worked! Now you want it in `main`. **Merging** joins the commits from one branch into another.

## Merge a branch into main

```video
--- src
git-branches.mp4
--- title
Try ideas without breaking main
--- length
1 min 46 s
```

Two steps: go to the branch that should **receive** the work (usually main), then merge the other branch into it.

```git run
--- setup
mkdir site
cd site
git init
echo "h1 { color: black; }" > style.css
git add .
git commit -m "Add styles"
git switch -c new-colors
echo "h1 { color: purple; }" > style.css
git commit -am "Make headings purple"
--- commands
git switch main
git merge new-colors
cat style.css
git log --oneline
```

Git says **Fast-forward**. Main had no new commits of its own, so Git simply moved main forward to include the branch's commits. Easy!

> **Remember the direction:** `git merge new-colors` brings `new-colors` **into the branch you're on**. Always switch to the receiving branch first.

```try
--- lang
git
--- title
Bring the faster player home
--- setup
mkdir game
cd game
git init
echo "speed = 5" > game.js
git add .
git commit -m "Add game"
git switch -c faster-player
echo "speed = 10" > game.js
git commit -am "Make player faster"
--- prompt
You're on `faster-player`. The faster speed works great.
--- steps
1. Switch to `main`.
2. Merge `faster-player` into it.
3. Show `game.js`: it should say `speed = 10`.
--- starter
# Type your commands below

--- tests
test("You are on main", () => expect(repo().branch).toBe("main"));
test("main now has the commit Make player faster", () => expect(repo().messagesOf("main")[0]).toBe("Make player faster"));
test("game.js says speed = 10", () => expect(read("game.js")).toBe("speed = 10"));
--- hint
`git switch main`, `git merge faster-player`, `cat game.js`.
--- solution
git switch main
git merge faster-player
cat game.js
```

```quiz
--- kind
choice
--- question
You want `new-menu`'s work in `main`. What do you do?
--- right
`git switch main`, then `git merge new-menu`
--- wrong
`git merge main` while on `main`
Copy the files by hand
```

## When both branches have new commits

Sometimes main moves on while you work on a branch. If the two branches changed **different** files (or different parts), Git joins them by itself and makes a **merge commit**:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c add-gallery
echo "<img src=cat.jpg>" > gallery.html
git add .
git commit -m "Add gallery page"
git switch main
echo "<p>Contact us</p>" > contact.html
git add .
git commit -m "Add contact page"
--- commands
git merge add-gallery
ls
git log --oneline
```

The merge commit has **two** parents: one from each branch. Now main has the gallery **and** the contact page.

```quiz
--- kind
choice
--- question
Both branches have new commits. What does Git make when you merge?
--- right
A merge commit that joins them
--- wrong
Two copies of every file
An error, always
```

```quiz
--- kind
choice
--- question
Do both branches keep their history?
--- right
Yes, the merge joins them
--- wrong
No, one is deleted
Only the oldest is kept
```

## Conflicts: when changes clash

What if both branches changed the **same line** of the same file? Git can't guess which one you want, so it stops and asks you. That's a **merge conflict**. It sounds scary, but it's normal and easy to fix.

```git run
--- setup
mkdir site
cd site
git init
echo "h1 { color: black; }" > style.css
git add .
git commit -m "Add styles"
git switch -c blue
echo "h1 { color: blue; }" > style.css
git commit -am "Make headings blue"
git switch main
echo "h1 { color: green; }" > style.css
git commit -am "Make headings green"
--- commands
git merge blue
git status
cat style.css
```

Git wrote **both** versions into the file, with markers around them:

| Marker | Meaning |
| --- | --- |
| `<<<<<<< HEAD` | Start of **your** version (the branch you're on) |
| `=======` | The line between the two versions |
| `>>>>>>> blue` | End of the **other** branch's version |

Notice the prompt says `main|MERGING`: Git is waiting for you to finish.

```quiz
--- kind
choice
--- question
When does a merge conflict happen?
--- right
Both branches changed the same lines differently
--- wrong
Two branches have different names
A file is too long
```

```quiz
--- kind
choice
--- question
What do `<<<<<<<` and `>>>>>>>` mean in a file?
--- right
Git marks the clashing lines, so you can choose
--- wrong
The file is broken forever
It's a comment
```

## Fix a conflict in three steps

1. **Edit the file**: keep the version you want (or mix them), and delete all three marker lines.
2. `git add` the file to say "fixed".
3. `git commit` to finish the merge.

```git run
--- setup
mkdir site
cd site
git init
echo "h1 { color: black; }" > style.css
git add .
git commit -m "Add styles"
git switch -c blue
echo "h1 { color: blue; }" > style.css
git commit -am "Make headings blue"
git switch main
echo "h1 { color: green; }" > style.css
git commit -am "Make headings green"
git merge blue
--- commands
echo "h1 { color: blue; }" > style.css
git add style.css
git commit -m "Merge blue headings"
git log --oneline
```

In a real editor like VS Code, conflicts are highlighted, with buttons like **Accept Current**, **Accept Incoming** or **Accept Both**. Here we use `echo` to write the fixed file.

> **Changed your mind?** `git merge --abort` cancels the merge and puts everything back as it was before.

```try
--- lang
git
--- title
Solve the conflict
--- setup
mkdir party
cd party
git init
echo "Party day: Friday" > plan.txt
git add .
git commit -m "Add party plan"
git switch -c saturday
echo "Party day: Saturday" > plan.txt
git commit -am "Move party to Saturday"
git switch main
echo "Party day: Sunday" > plan.txt
git commit -am "Move party to Sunday"
git merge saturday
--- prompt
A merge of `saturday` into `main` stopped with a conflict in `plan.txt`. Everyone agreed: **Saturday** wins.
--- steps
1. Look at the file with `cat plan.txt`.
2. Replace the whole file with `Party day: Saturday`.
3. Add the file and commit with the message `Merge saturday plan`.
--- starter
# Type your commands below

--- tests
test("plan.txt says Party day: Saturday (no markers left)", () => expect(read("plan.txt")).toBe("Party day: Saturday"));
test("The merge is finished", () => check(!repo().merging, "git add plan.txt, then git commit -m \"Merge saturday plan\""));
test("The newest commit is the merge", () => check(repo().messages[0] === "Merge saturday plan" && repo().log[0].parents.length === 2, "Commit with the message Merge saturday plan"));
--- hint
`cat plan.txt`, `echo "Party day: Saturday" > plan.txt`, `git add plan.txt`, `git commit -m "Merge saturday plan"`.
--- solution
cat plan.txt
echo "Party day: Saturday" > plan.txt
git add plan.txt
git commit -m "Merge saturday plan"
```

```quiz
--- kind
choice
--- question
What are the three steps to fix a conflict?
--- right
Edit the file to the version you want, `git add` it, `git commit`
--- wrong
Delete the file, push, pull
Restart the computer three times
```

## Tidy up after merging

Once a branch is merged, its work is safe in main. Delete the branch so your list stays short:

```git run
--- setup
mkdir site
cd site
git init
echo "x" > x.txt
git add .
git commit -m "Add x"
git switch -c add-y
echo "y" > y.txt
git add .
git commit -m "Add y"
git switch main
git merge add-y
--- commands
git branch -d add-y
git branch
```

```quiz
--- kind
choice
--- question
After merging `new-menu`, what is good to do?
--- right
Delete the branch with `git branch -d new-menu`
--- wrong
Delete `main`
Undo the merge
```

```quiz
--- kind
choice
--- question
Which command gives up on a merge that has conflicts?
--- right
`git merge --abort`
--- wrong
`git stop`
`git undo-merge`
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| Merging while on the wrong branch | Main goes into your branch instead | Switch to the receiving branch first |
| Committing with markers still in the file | Git refuses: "unmerged files" | Delete every `<<<<<<<`, `=======`, `>>>>>>>` line |
| Forgetting `git add` after fixing | Git still sees the conflict | `git add file`, then commit |
| Panicking | | `git merge --abort` puts things back |
| Uncommitted changes before merging | Git refuses to merge | Commit or restore first |

```quiz
--- kind
choice
--- question
You fixed the conflict markers but Git still says "merging". What did you forget?
--- right
`git add` the file and `git commit`
--- wrong
To shout at Git
To rename the branch
```

## What you learned

- `git merge branch` brings that branch's commits **into the branch you're on**.
- **Fast-forward**: main just moves ahead. Otherwise Git makes a **merge commit**.
- A **conflict** happens when both branches changed the same lines. Git marks both versions.
- Fix it: edit the file and remove the markers → `git add` → `git commit`. Or `git merge --abort`.
- Delete merged branches with `git branch -d`.

Next: GitHub, a home for your repositories on the internet.

```exercise
--- lang
git
--- title
A simple merge
--- case
The About page is finished on its own branch. You're on `main`: merge `add-about` into it.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c add-about
echo "<h1>About</h1>" > about.html
git add .
git commit -m "Add about page"
git switch main
--- prompt
You're on `main`.
--- steps
1. Merge `add-about` into main.
--- starter
# Type your command below

--- tests
test("main has the about page commit", () => expect(repo().messagesOf("main")[0]).toBe("Add about page"));
test("about.html is in your folder", () => check(exists("about.html"), "git merge add-about"));
--- hint
`git merge add-about`
--- solution
git merge add-about
```

```exercise
--- lang
git
--- title
Switch first!
--- case
You're still on `add-shop`, and the starter merges main into the branch, which is backwards. Fix it so the shop page ends up in **main**.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c add-shop
echo "<h1>Shop</h1>" > shop.html
git add .
git commit -m "Add shop page"
--- prompt
You're still on `add-shop`. The starter merges main into the branch, which isn't what you want. Fix it so the shop page ends up in **main**.
--- starter
git merge main
--- tests
test("You are on main", () => expect(repo().branch).toBe("main"));
test("main has the shop page", () => expect(repo().messagesOf("main")[0]).toBe("Add shop page"));
--- hint
Switch to `main` first, then merge `add-shop`.
--- solution
git switch main
git merge add-shop
```

```exercise
--- lang
git
--- title
Merge, then tidy up
--- case
The typo fix is ready. Merge `fix-typo` into main, delete the `fix-typo` branch, and list the branches.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c fix-typo
echo "<h1>Welcome home</h1>" > index.html
git commit -am "Fix heading text"
git switch main
--- steps
1. Merge `fix-typo` into main.
2. Delete the `fix-typo` branch.
3. List the branches.
--- starter
# Type your commands below

--- tests
test("main has the fix", () => expect(read("index.html")).toBe("<h1>Welcome home</h1>"));
test("fix-typo is deleted", () => check(!repo().branches.includes("fix-typo"), "git branch -d fix-typo"));
test("You listed the branches", () => expect(ran()[ran().length - 1]).toBe("git branch"));
--- hint
`git merge fix-typo`, `git branch -d fix-typo`, `git branch`.
--- solution
git merge fix-typo
git branch -d fix-typo
git branch
```

```exercise
--- lang
git
--- title
A merge commit
--- case
Both `main` and `add-faq` have new commits in different files. Merge `add-faq` into main, then show the history in short form to see the merge commit.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
git switch -c add-faq
echo "<h1>FAQ</h1>" > faq.html
git add .
git commit -m "Add FAQ page"
git switch main
echo "<h1>Blog</h1>" > blog.html
git add .
git commit -m "Add blog page"
--- prompt
Both `main` and `add-faq` have new commits, in different files.
--- steps
1. Merge `add-faq` into main.
2. Show the history in short form.
--- starter
# Type your commands below

--- tests
test("main has a merge commit with two parents", () => expect(repo().log[0].parents.length).toBe(2));
test("Both pages are in the folder", () => check(exists("faq.html") && exists("blog.html"), "Merge add-faq into main"));
test("You showed the history", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
`git merge add-faq`, then `git log --oneline`.
--- solution
git merge add-faq
git log --oneline
```

```exercise
--- lang
git
--- title
See the conflict
--- case
The `dogs` branch and main both changed the same line. Merge `dogs` into main (it will conflict), use `git status` to find the file with the conflict, and show that file with `cat`.
--- setup
mkdir site
cd site
git init
echo "Title: Cats" > title.txt
git add .
git commit -m "Add title"
git switch -c dogs
echo "Title: Dogs" > title.txt
git commit -am "Change title to Dogs"
git switch main
echo "Title: Birds" > title.txt
git commit -am "Change title to Birds"
--- steps
1. Merge `dogs` into main (it will conflict).
2. Use `git status` to see which file has the conflict.
3. Show that file with `cat`.
--- starter
# Type your commands below

--- tests
test("A merge is in progress with a conflict in title.txt", () => check(repo().merging && repo().conflicts.includes("title.txt"), "git merge dogs"));
test("You looked at the status and the file", () => check(typed("git status") && typed("cat title.txt"), "Use git status and cat title.txt"));
--- hint
`git merge dogs`, `git status`, `cat title.txt`.
--- solution
git merge dogs
git status
cat title.txt
```

```exercise
--- lang
git
--- title
Keep your own version
--- case
The merge stopped with a conflict, and you decide main's version, **Birds**, wins. Write `Title: Birds` into `title.txt`, then add it and commit with the message `Merge dogs, keep birds`.
--- setup
mkdir site
cd site
git init
echo "Title: Cats" > title.txt
git add .
git commit -m "Add title"
git switch -c dogs
echo "Title: Dogs" > title.txt
git commit -am "Change title to Dogs"
git switch main
echo "Title: Birds" > title.txt
git commit -am "Change title to Birds"
git merge dogs
--- prompt
The merge stopped with a conflict. You decide main's version, **Birds**, wins.
--- steps
1. Write `Title: Birds` into `title.txt`.
2. Add it and commit with the message `Merge dogs, keep birds`.
--- starter
# Type your commands below

--- tests
test("title.txt says Title: Birds", () => expect(read("title.txt")).toBe("Title: Birds"));
test("The merge is finished", () => check(!repo().merging && repo().messages[0] === "Merge dogs, keep birds", "git add, then git commit -m \"Merge dogs, keep birds\""));
--- hint
`echo "Title: Birds" > title.txt`, `git add title.txt`, then commit.
--- solution
echo "Title: Birds" > title.txt
git add title.txt
git commit -m "Merge dogs, keep birds"
```

```exercise
--- lang
git
--- title
Keep both
--- case
Both branches added a new food, and you want **both** on the menu. Write `food.txt` with three lines, `Pizza`, `Salad` and `Pasta`, then add it and commit with the message `Merge pasta and salad`.
--- setup
mkdir menu
cd menu
git init
echo "Pizza" > food.txt
git add .
git commit -m "Add food"
git switch -c add-pasta
echo "Pizza" > food.txt
echo "Pasta" >> food.txt
git commit -am "Add pasta"
git switch main
echo "Pizza" > food.txt
echo "Salad" >> food.txt
git commit -am "Add salad"
git merge add-pasta
--- prompt
Both branches added a new food. You want **both** on the menu.
--- steps
1. Write `food.txt` with three lines: `Pizza`, `Salad`, `Pasta`.
2. Add it and commit with the message `Merge pasta and salad`.
--- starter
# Type your commands below

--- tests
test("food.txt holds Pizza, Salad and Pasta", () => expect(read("food.txt")).toBe("Pizza\nSalad\nPasta"));
test("No markers are left and the merge is done", () => check(!repo().merging && !read("food.txt").includes("<<<"), "Add and commit to finish"));
--- hint
One `>` line, two `>>` lines, then `git add food.txt` and commit.
--- solution
echo "Pizza" > food.txt
echo "Salad" >> food.txt
echo "Pasta" >> food.txt
git add food.txt
git commit -m "Merge pasta and salad"
```

```exercise
--- lang
git
--- title
You forgot to add
--- case
You fixed the conflict in `theme.txt`, but the commit fails because the fixed file isn't in the staging area. Run it, read the message, and fix it so the commit `Merge blue theme` works.
--- setup
mkdir site
cd site
git init
echo "Colour: red" > theme.txt
git add .
git commit -m "Add theme"
git switch -c blue
echo "Colour: blue" > theme.txt
git commit -am "Make theme blue"
git switch main
echo "Colour: green" > theme.txt
git commit -am "Make theme green"
git merge blue
echo "Colour: blue" > theme.txt
--- prompt
You fixed `theme.txt`, but the commit in the starter fails. Run it, read the message, and fix it.
--- starter
git commit -m "Merge blue theme"
--- tests
test("The merge is finished", () => check(!repo().merging, "Add the fixed file before committing"));
test("theme.txt says Colour: blue", () => expect(repo().committed["theme.txt"]).toBe("Colour: blue"));
--- hint
Put `git add theme.txt` before the commit.
--- solution
git add theme.txt
git commit -m "Merge blue theme"
```

```exercise
--- lang
git
--- title
Abort!
--- case
A merge conflict appeared, and you're not ready to deal with it. Cancel the merge, then check with `git status`.
--- setup
mkdir site
cd site
git init
echo "A" > letter.txt
git add .
git commit -m "Add letter"
git switch -c b
echo "B" > letter.txt
git commit -am "Change to B"
git switch main
echo "C" > letter.txt
git commit -am "Change to C"
git merge b
--- prompt
A merge conflict appeared and you're not ready to deal with it.
--- steps
1. Cancel the merge.
2. Check with `git status`.
--- starter
# Type your commands below

--- tests
test("The merge was cancelled", () => check(!repo().merging, "git merge --abort"));
test("letter.txt is back to C", () => expect(read("letter.txt")).toBe("C"));
test("You checked with git status", () => expect(ran()[ran().length - 1]).toBe("git status"));
--- hint
`git merge --abort`, then `git status`.
--- solution
git merge --abort
git status
```

```exercise
--- lang
git
--- title
Challenge: the whole branch story
--- case
Try an idea on a branch while main changes too, then bring them together. Make the branch `orange`, change `style.css` to `h1 { color: orange; }` and commit as `Make headings orange`. Switch to main, change `style.css` to `h1 { color: red; }` and commit as `Make headings red`. Merge `orange` into main, fix the conflict so `style.css` is `h1 { color: orange; }`, and commit as `Merge orange headings`. Then delete the `orange` branch.
--- setup
mkdir site
cd site
git init
echo "h1 { color: black; }" > style.css
git add .
git commit -m "Add styles"
--- prompt
Try an idea on a branch, while main changes too, then bring them together.
--- steps
1. Make branch `orange` and on it change `style.css` to `h1 { color: orange; }`. Commit as `Make headings orange`.
2. Switch to main, change `style.css` to `h1 { color: red; }` and commit as `Make headings red`.
3. Merge `orange` into main. Fix the conflict so `style.css` is `h1 { color: orange; }`, then add and commit as `Merge orange headings`.
4. Delete the `orange` branch.
--- starter
# Type your commands below

--- tests
test("style.css on main is orange", () => expect(repo().committed["style.css"]).toBe("h1 { color: orange; }"));
test("The newest commit is the merge, with two parents", () => check(repo().messages[0] === "Merge orange headings" && repo().log[0].parents.length === 2, "Finish the merge with git add and git commit"));
test("main includes both coloured commits", () => check(repo().messages.includes("Make headings orange") && repo().messages.includes("Make headings red"), "Commit on both branches before merging"));
test("The orange branch is deleted", () => check(!repo().branches.includes("orange"), "git branch -d orange"));
--- hint
Branch → commit → switch main → commit → merge (conflict) → echo the orange line → add → commit → `git branch -d orange`.
--- solution
git switch -c orange
echo "h1 { color: orange; }" > style.css
git commit -am "Make headings orange"
git switch main
echo "h1 { color: red; }" > style.css
git commit -am "Make headings red"
git merge orange
echo "h1 { color: orange; }" > style.css
git add style.css
git commit -m "Merge orange headings"
git branch -d orange
```
