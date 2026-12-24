---
number: 7
title: Undoing Mistakes
tagline: Oops? Git can put things back, safely.
status: full
minutes: 35
---

Everyone makes mistakes: you delete the wrong line, add the wrong file, or commit something that breaks your page. Git has a different "undo" for each situation. The trick is knowing **where** the mistake is.

## Which undo do I need?

| Where is the mistake? | What you want | Command |
| --- | --- | --- |
| You changed a file, **not added** yet | Throw the change away, go back to the last save | `git restore file` |
| You **added** a file to the box by mistake | Take it out of the box (keep your changes) | `git restore --staged file` |
| You already **committed** it | Make a new commit that undoes the old one | `git revert id` |

`git status` tells you where you are, and even suggests the right command. Always start there.

```quiz
--- kind
choice
--- question
You broke a file and haven't added it yet. Which helps?
--- right
`git restore file`
--- wrong
`git revert`
`git push`
```

```quiz
--- kind
choice
--- question
You committed something bad and pushed it. What's the safe undo?
--- right
`git revert` that commit
--- wrong
Delete the `.git` folder
Rename the repository
```

## Undo changes to a file

You were editing `index.html` and made a mess. You haven't added it. `git restore` puts the file back exactly as it was in your last save:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>My Site</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
echo "oops, deleted everything" > index.html
cat index.html
git restore index.html
cat index.html
git status
```

> **Careful!** `git restore file` throws your unsaved changes away **for ever**. There's no undo for the undo. Use `git diff` first if you're not sure.

```try
--- lang
git
--- title
Rescue the recipe
--- setup
mkdir kitchen
cd kitchen
git init
echo "Pancakes: flour, eggs, milk" > recipe.txt
git add .
git commit -m "Add pancake recipe"
echo "Pancakes: mud, worms" > recipe.txt
--- prompt
Your little brother changed `recipe.txt`. It hasn't been added.
--- steps
1. Look at the damage with `git diff`.
2. Put the file back with `git restore`.
3. Show the file with `cat` to check.
--- starter
# Type your commands below

--- tests
test("recipe.txt is back to the saved version", () => expect(read("recipe.txt")).toBe("Pancakes: flour, eggs, milk"));
test("You used git restore", () => check(typed(/^git restore recipe\.txt$/), "Type: git restore recipe.txt"));
test("You checked the file with cat", () => check(typed("cat recipe.txt"), "Finish with: cat recipe.txt"));
--- hint
`git diff`, then `git restore recipe.txt`, then `cat recipe.txt`.
--- solution
git diff
git restore recipe.txt
cat recipe.txt
```

```quiz
--- kind
choice
--- question
What does `git restore index.html` do?
--- right
Puts the file back to how it was at the last commit
--- wrong
Saves it to GitHub
Deletes the file forever
```

## Take a file out of the box

You ran `git add .` and a file went in the box that shouldn't be in this commit. `git restore --staged` takes it **out of the box**, but keeps your changes in the file:

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
echo "<p>Finished news</p>" >> index.html
echo "half-done page" > draft.html
git add .
git status
git restore --staged draft.html
git status
```

`draft.html` is still there, untouched. It's just not going into the next commit.

```try
--- lang
git
--- title
Not this one yet
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<p>New photo</p>" >> index.html
echo "secret plans" > plans.txt
git add .
--- prompt
Both files are in the box, but `plans.txt` shouldn't be saved.
--- steps
1. Take `plans.txt` out of the box.
2. Commit the rest with the message `Add photo to home page`.
--- starter
# Type your commands below

--- tests
test("The commit Add photo to home page was made", () => expect(repo().messages[0]).toBe("Add photo to home page"));
test("plans.txt was not committed", () => check(repo().committed["plans.txt"] === undefined, "Use git restore --staged plans.txt before committing"));
test("plans.txt still exists with its text", () => expect(read("plans.txt")).toBe("secret plans"));
--- hint
`git restore --staged plans.txt`, then `git commit -m "Add photo to home page"`.
--- solution
git restore --staged plans.txt
git commit -m "Add photo to home page"
```

```quiz
--- kind
choice
--- question
Which takes a file out of the staging area, but keeps your changes?
--- right
`git restore --staged file`
--- wrong
`git restore file`
`git rm file`
```

## Undo a commit safely: git revert

What if you already committed the mistake? `git revert` makes a **new** commit that does the opposite of the old one. The old commit stays in the history (that's the safe part), and the new one undoes it.

To use it, you need the id of the commit you want to undo. Find it with `git log --oneline`:

```git run
--- setup
mkdir site
cd site
git init
echo "h1 { color: navy; }" > style.css
git add .
git commit -m "Add heading colour"
echo "h1 { color: yellow; }" > style.css
git add .
git commit -m "Change heading to yellow"
--- commands
git log --oneline
git revert HEAD
git log --oneline
cat style.css
```

`HEAD` means the newest commit. For an older one, use its id: `git revert 1a2b3c4`.

> **Why not just delete the commit?** Once you share your work (on GitHub, Topic 12), others may already have it. Deleting history causes big problems for them. Reverting adds to history, so it's always safe.

```try
--- lang
git
--- title
Undo the broken commit
--- setup
mkdir game
cd game
git init
echo "lives = 3" > game.js
git add .
git commit -m "Add lives"
echo "lives = 0" > game.js
git add .
git commit -m "Change lives to zero"
--- prompt
Oops: the newest commit set lives to 0, so the game ends at once!
--- steps
1. Look at the history with `git log --oneline`.
2. Undo the newest commit with `git revert`.
3. Show `game.js` to check that lives is back to 3.
--- starter
# Type your commands below

--- tests
test("The newest commit reverts Change lives to zero", () => expect(repo().messages[0]).toBe('Revert "Change lives to zero"'));
test("game.js says lives = 3 again", () => expect(read("game.js")).toBe("lives = 3"));
test("The old commits are still in the history", () => expect(repo().commits).toBe(3));
--- hint
`git revert HEAD` undoes the newest commit.
--- solution
git log --oneline
git revert HEAD
cat game.js
```

```quiz
--- kind
choice
--- question
What does `git revert` do?
--- right
Makes a new commit that undoes an old one
--- wrong
Deletes the old commit from history
Restarts Git
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| `git restore` on a file you wanted | The changes are gone for ever | Check with `git diff` first |
| `git restore` on a brand-new file | `did not match any file(s) known to git` | Git has no old version of it. Delete it with `rm` if you don't want it |
| `git restore --staged` expecting the file to go back | It only leaves the box; your changes stay | Use plain `git restore` too if you want to throw them away |
| `git revert` with uncommitted changes | Git refuses | Commit or restore your changes first |
| Wrong id in `git revert` | `bad revision` | Copy it from `git log --oneline` |

```quiz
--- kind
choice
--- question
Why be careful with `git restore file`?
--- right
Your unsaved changes to that file are gone for good
--- wrong
It uploads the file
It renames the file
```

## What you learned

- Start with `git status` to see **where** the mistake is.
- `git restore file`: throw away unsaved changes (careful, there's no undo).
- `git restore --staged file`: take a file out of the box, keep the changes.
- `git revert id`: a new commit that undoes an old one; history stays safe.

Next: telling Git to ignore some files completely.

```exercise
--- lang
git
--- title
Throw away a change
--- case
You made a typo in `index.html` and want the saved version back. Restore `index.html` to its last saved version.
--- setup
mkdir site
cd site
git init
echo "<h1>Welcome</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<h1>Wlecome</h1>" > index.html
--- prompt
You made a typo in `index.html` and want the saved version back.
--- steps
1. Put `index.html` back to its last saved version.
--- starter
# Type your command below

--- tests
test("index.html is back to <h1>Welcome</h1>", () => expect(read("index.html")).toBe("<h1>Welcome</h1>"));
--- hint
`git restore index.html`
--- solution
git restore index.html
```

```exercise
--- lang
git
--- title
Out of the box
--- case
`test.txt` went into the staging area by mistake. Take it out of the staging area, without losing the file.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "test test" > test.txt
git add test.txt
--- steps
1. Take `test.txt` out of the staging area.
--- starter
# Type your command below

--- tests
test("test.txt is no longer staged", () => check(!repo().staged.includes("test.txt"), "git restore --staged test.txt"));
test("test.txt still exists", () => check(exists("test.txt"), "Use --staged so the file stays"));
--- hint
`git restore --staged test.txt`
--- solution
git restore --staged test.txt
```

```exercise
--- lang
git
--- title
Revert the newest commit
--- case
The newest commit was a mistake. Undo it the safe way, with a new commit that reverses it.
--- setup
mkdir site
cd site
git init
echo "body { background: white; }" > style.css
git add .
git commit -m "Add background"
echo "body { background: black; }" > style.css
git add .
git commit -m "Make background black"
--- steps
1. Undo the newest commit safely.
--- starter
# Type your command below

--- tests
test("The background is white again", () => expect(read("style.css")).toBe("body { background: white; }"));
test("A revert commit was made", () => expect(repo().messages[0]).toBe('Revert "Make background black"'));
--- hint
`git revert HEAD`
--- solution
git revert HEAD
```

```exercise
--- lang
git
--- title
Check first, then restore
--- case
Something went wrong in `notes.txt`. Use `git status` to see what changed, `git diff` to see the change, then restore `notes.txt`.
--- setup
mkdir notes
cd notes
git init
echo "Meeting at 3" > notes.txt
git add .
git commit -m "Add notes"
echo "Meeting at 3" > notes.txt
echo "asdfghjkl" >> notes.txt
--- steps
1. Use `git status` to see what changed.
2. Use `git diff` to see the change.
3. Restore `notes.txt`.
--- starter
# Type your commands below

--- tests
test("notes.txt is back to the saved version", () => expect(read("notes.txt")).toBe("Meeting at 3"));
test("You checked with status and diff before restoring", () => { const r = ran(); const i = r.findIndex((c) => c.startsWith("git restore")); check(r.indexOf("git status") > -1 && r.indexOf("git diff") > -1 && r.indexOf("git diff") < i, "Use git status and git diff before git restore"); });
--- hint
`git status`, `git diff`, `git restore notes.txt`.
--- solution
git status
git diff
git restore notes.txt
```

```exercise
--- lang
git
--- title
Restore everything
--- case
Both files got broken. Restore them both with **one** command.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "h1 { color: red; }" > style.css
git add .
git commit -m "Add site"
echo "broken" > index.html
echo "broken" > style.css
--- prompt
Both files got broken. Restore them both with **one** command.
--- starter
# Type your command below

--- tests
test("index.html is restored", () => expect(read("index.html")).toBe("<h1>Home</h1>"));
test("style.css is restored", () => expect(read("style.css")).toBe("h1 { color: red; }"));
--- hint
The dot means "everything here": `git restore .`
--- solution
git restore .
```

```exercise
--- lang
git
--- title
Revert an older commit
--- case
The flashing banner was a bad idea, but the contact page after it is good. Find the id of **Add flashing banner** with `git log --oneline`, and revert only that commit using its id.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<marquee>SALE</marquee>" > banner.html
git add .
git commit -m "Add flashing banner"
echo "<p>Contact us</p>" > contact.html
git add .
git commit -m "Add contact page"
--- prompt
The flashing banner was a bad idea, but the contact page after it is good. Undo only the banner commit.
--- steps
1. Find the id of **Add flashing banner** with `git log --oneline`.
2. Revert that commit using its id.
--- starter
git log --oneline

--- tests
test("banner.html is gone", () => check(!exists("banner.html"), "Revert the Add flashing banner commit"));
test("contact.html is still there", () => check(exists("contact.html"), "Only undo the banner, not the contact page"));
test("The newest commit reverts the banner", () => expect(repo().messages[0]).toBe('Revert "Add flashing banner"'));
--- hint
Copy the id next to "Add flashing banner" and type `git revert` then the id.
--- solution
git log --oneline
git revert 265866c
```

```exercise
--- lang
git
--- title
Unstage, then throw away
--- case
A bad change to `index.html` is already in the staging area. Get rid of it completely: take `index.html` out of the staging area, throw the change away, and check that `git status` says the working tree is clean.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<h1>Hmoe</h1>" > index.html
git add index.html
--- prompt
A bad change to `index.html` is already in the box. Get rid of it completely.
--- steps
1. Take `index.html` out of the box.
2. Throw away the change.
3. Check that `git status` says the working tree is clean.
--- starter
# Type your commands below

--- tests
test("index.html is back to <h1>Home</h1>", () => expect(read("index.html")).toBe("<h1>Home</h1>"));
test("Nothing is left to commit", () => check(repo().clean, "Use git restore --staged, then git restore"));
test("You ended with git status", () => expect(ran()[ran().length - 1]).toBe("git status"));
--- hint
`git restore --staged index.html`, then `git restore index.html`, then `git status`.
--- solution
git restore --staged index.html
git restore index.html
git status
```

```exercise
--- lang
git
--- title
Why won't it restore?
--- case
`junk.txt` is a brand-new file you don't want, and `git restore` can't help because Git has no saved version of it. Run the starter to see the error, then remove the file with `rm` instead.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "junk" > junk.txt
--- prompt
`junk.txt` is a brand-new file you don't want. `git restore` can't help: Git has no saved version of it. Run the starter to see the error, then remove the file with `rm` instead.
--- starter
git restore junk.txt
--- tests
test("junk.txt is gone", () => check(!exists("junk.txt"), "Use: rm junk.txt"));
test("The working tree is clean", () => check(repo().clean, "Remove junk.txt"));
--- hint
Replace the line with `rm junk.txt`.
--- solution
rm junk.txt
```

```exercise
--- lang
git
--- title
Commit first, then revert
--- case
You want to revert **Update to v2**, but Git refuses because there are changes in the staging area. First commit `todo.txt` with the message `Add to-do list`, then revert **Update to v2** using its id.
--- setup
mkdir site
cd site
git init
echo "v1" > version.txt
git add .
git commit -m "Add version"
echo "v2-broken" > version.txt
git add .
git commit -m "Update to v2"
echo "TODO" > todo.txt
git add .
--- prompt
You want to revert **Update to v2**, but Git refuses because there are changes in the box. Run the starter to see the error.
--- steps
1. First commit `todo.txt` with the message `Add to-do list`.
2. Then revert **Update to v2** using its id.
--- starter
git revert HEAD
--- tests
test("todo.txt is committed", () => check(repo().messages.includes("Add to-do list"), "Commit todo.txt first"));
test("version.txt is back to v1", () => expect(read("version.txt")).toBe("v1"));
test("The newest commit reverts Update to v2", () => expect(repo().messages[0]).toBe('Revert "Update to v2"'));
--- hint
After committing the to-do list, HEAD is the to-do commit, so use the id of "Update to v2" from `git log --oneline`.
--- solution
git commit -m "Add to-do list"
git log --oneline
git revert bd76c77
```

```exercise
--- lang
git
--- title
Challenge: three mistakes, three fixes
--- case
Three things went wrong at once: a committed wrong price, a typo in `index.html` that isn't added, and a password file in the staging area. Take `password.txt` out of the staging area and remove it with `rm`; throw away the typo in `index.html`; and revert the **Update apple price** commit.
--- setup
mkdir shop
cd shop
git init
echo "Apples R5" > prices.txt
echo "<h1>Shop</h1>" > index.html
git add .
git commit -m "Add shop"
echo "Apples R500" > prices.txt
git add .
git commit -m "Update apple price"
echo "<h1>Shpo</h1>" > index.html
echo "my password is 1234" > password.txt
git add password.txt
--- prompt
Three things went wrong: a committed wrong price, a typo in `index.html` (not added), and a password file in the box.
--- steps
1. Take `password.txt` out of the box, then remove it with `rm`.
2. Throw away the typo in `index.html`.
3. Revert the **Update apple price** commit.
--- starter
# Type your commands below

--- tests
test("password.txt is gone and was never committed", () => check(!exists("password.txt") && !repo().log.some((c) => c.files["password.txt"]), "Unstage it, then rm password.txt"));
test("index.html says <h1>Shop</h1>", () => expect(read("index.html")).toBe("<h1>Shop</h1>"));
test("prices.txt is back to Apples R5", () => expect(read("prices.txt")).toBe("Apples R5"));
test("The newest commit reverts the price", () => expect(repo().messages[0]).toBe('Revert "Update apple price"'));
--- hint
Order matters: clean up the box and the typo first, **then** revert (revert needs a clean working tree).
--- solution
git restore --staged password.txt
rm password.txt
git restore index.html
git revert HEAD
```
