---
number: 15
title: "Teamwork: Forks and Pull Requests"
tagline: Suggest changes to someone else's project, and build things together.
status: full
minutes: 40
---

You found a cool game on GitHub, and you spotted a typo. You can't push to someone else's repository: that would be like writing in their notebook. Instead, you **suggest** your change, and the owner decides. That's what **forks** and **pull requests** are for.

## The big picture

| Step | Where | What happens |
| --- | --- | --- |
| 1. **Fork** | GitHub website | Make your own copy of their project, under your name |
| 2. **Clone** | Terminal | Get your copy onto your computer |
| 3. **Branch** | Terminal | Make a branch for your change |
| 4. **Commit and push** | Terminal | Send the branch to **your** copy on GitHub |
| 5. **Pull request** | GitHub website | Ask the owner: "Please pull my change into your project" |
| 6. **Review and merge** | GitHub website | The owner reads it, maybe asks questions, then merges it |

```quiz
--- kind
choice
--- question
What is a pull request?
--- right
A request to add your changes to someone else's repository
--- wrong
Downloading a repository
Deleting a branch
```

```quiz
--- kind
choice
--- question
Why do projects use pull requests?
--- right
Changes can be checked and discussed before they join
--- wrong
To make code faster
To hide changes
```

## Step 1: Fork

On the project's GitHub page, click **Fork** (top right), then **Create fork**. GitHub makes a copy under your account:

| Original (theirs) | Your fork |
| --- | --- |
| `https://github.com/kodelab/space-game` | `https://github.com/sam/space-game` |

Your fork is yours: you **can** push to it.

```quiz
--- kind
choice
--- question
What is a fork?
--- right
Your own copy of someone else's repository on GitHub
--- wrong
A branch on your computer
A kind of commit
```

```quiz
--- kind
choice
--- question
Can you push to a repository you forked from, if it isn't yours?
--- right
No, that's why you fork it first
--- wrong
Yes, always
Only with a password
```

## Steps 2 to 4: Clone, branch, commit, push

Clone **your fork** (not the original), make a branch with a clear name, make your change, and push the branch:

```git run
--- setup
@github kodelab/space-game
@fork kodelab/space-game sam
--- commands
git clone https://github.com/sam/space-game.git
cd space-game
git switch -c fix-typo
echo "# Space Game" > README.md
git commit -am "Fix title in README"
git push origin fix-typo
```

`git push origin fix-typo` sends the **branch** (not main) to your fork. GitHub even prints the link to open a pull request.

> **Why a branch?** One branch per suggestion keeps things tidy. Your fork's main stays the same as the original, and you can suggest several different changes at once.

```try
--- lang
git
--- title
Prepare a suggestion
--- setup
@github kodelab/recipes
@fork kodelab/recipes sam
--- prompt
You forked `kodelab/recipes`. Your fork is at `https://github.com/sam/recipes.git`.
--- steps
1. Clone your fork and go into it.
2. Make a branch called `add-pancakes`.
3. Make `pancakes.txt` holding `Flour, eggs, milk`. Add and commit it as `Add pancake recipe`.
4. Push the branch to `origin`.
--- starter
# Type your commands below

--- tests
test("You cloned your fork, not the original", () => expect(repo().remotes.origin).toBe("https://github.com/sam/recipes.git"));
test("Your fork on GitHub has the add-pancakes branch", () => expect(github("sam/recipes").branches).toContain("add-pancakes"));
test("The branch has the pancake commit", () => expect(github("sam/recipes").messagesOf("add-pancakes")[0]).toBe("Add pancake recipe"));
test("The original project is unchanged", () => check(!github("kodelab/recipes").branches.includes("add-pancakes"), "Push to your fork (origin), not the original"));
--- hint
`git clone https://github.com/sam/recipes.git`, `cd recipes`, `git switch -c add-pancakes`, echo/add/commit, `git push origin add-pancakes`.
--- solution
git clone https://github.com/sam/recipes.git
cd recipes
git switch -c add-pancakes
echo "Flour, eggs, milk" > pancakes.txt
git add pancakes.txt
git commit -m "Add pancake recipe"
git push origin add-pancakes
```

```quiz
--- kind
choice
--- question
After forking, what do you do?
--- right
Clone your fork, make a branch, commit and push to your fork
--- wrong
Push straight to the original
Delete the original
```

## Step 5: Open a pull request

After pushing, open your fork on GitHub. A yellow box appears: **Compare & pull request**. Click it, then:

1. Check that it goes **from** your branch (`sam:fix-typo`) **to** the original (`kodelab:main`).
2. Write a clear **title**, like your commit message: `Fix title in README`.
3. In the description, say **what** you changed and **why**. Be friendly!
4. Click **Create pull request**.

A good pull request description:

```
The README title was "space-game", so I changed it to "Space Game".
Thanks for making this game!
```

```quiz
--- kind
choice
--- question
Where do you open a pull request?
--- right
On GitHub, from your branch
--- wrong
In your terminal with `git pr`
In the README
```

```quiz
--- kind
choice
--- question
What should a pull request description say?
--- right
What you changed and why
--- wrong
Nothing
Your password
```

## Step 6: Review and merge

The owner can now:

- **Comment**: ask a question or suggest something.
- **Request changes**: you fix them, commit and push to the **same branch**. The pull request updates by itself.
- **Merge**: your change becomes part of their project. 🎉
- **Close**: decide not to use it. That's OK! Ask how you could help instead.

```try
--- lang
git
--- title
The owner asked for a change
--- setup
@github kodelab/recipes
@fork kodelab/recipes sam
git clone https://github.com/sam/recipes.git
cd recipes
git switch -c add-pancakes
echo "Flour, eggs, milk" > pancakes.txt
git add pancakes.txt
git commit -m "Add pancake recipe"
git push origin add-pancakes
--- prompt
You opened a pull request from `add-pancakes`. The owner commented: "Please add sugar to the recipe!"
--- steps
1. Add a second line `Sugar` to `pancakes.txt`.
2. Commit it with the message `Add sugar to pancakes`.
3. Push the same branch again, so the pull request updates.
--- starter
# Type your commands below

--- tests
test("The branch on your fork has the sugar commit", () => expect(github("sam/recipes").messagesOf("add-pancakes")[0]).toBe("Add sugar to pancakes"));
test("pancakes.txt on the branch has two lines", () => expect(github("sam/recipes").filesOf("add-pancakes")["pancakes.txt"]).toBe("Flour, eggs, milk\nSugar"));
--- hint
You're still on `add-pancakes`. `>>`, `git commit -am "..."`, `git push origin add-pancakes`.
--- solution
echo "Sugar" >> pancakes.txt
git commit -am "Add sugar to pancakes"
git push origin add-pancakes
```

```quiz
--- kind
choice
--- question
Who decides whether to merge a pull request?
--- right
The owners of the original repository
--- wrong
Anyone who sees it
GitHub's robot, always
```

## Keep your fork up to date

The original project keeps changing. To get its newest commits, connect it as a second remote, usually called **upstream**, and pull from it:

```git run
--- setup
@github kodelab/space-game
@fork kodelab/space-game sam
git clone https://github.com/sam/space-game.git
cd space-game
@teammate kodelab/space-game levels.js "level = 1" "Add levels"
--- commands
git remote add upstream https://github.com/kodelab/space-game.git
git remote -v
git pull upstream main
git push
```

| Remote | Points to | You use it to… |
| --- | --- | --- |
| `origin` | **Your** fork | push your branches |
| `upstream` | The **original** project | pull the newest changes |

```quiz
--- kind
choice
--- question
How do you get the original project's new commits into your fork?
--- right
Use "Sync fork" on GitHub, then pull
--- wrong
Fork it again every day
You can't
```

```quiz
--- kind
choice
--- question
Why keep your fork up to date?
--- right
So your next changes start from the newest code
--- wrong
To get a badge
To delete old commits
```

## Teamwork without forks

If you're working with friends on **one** shared repository, the owner can add you as a **collaborator** (Settings → Collaborators). Then you can push branches straight to it: no fork needed. Teams still use branches and pull requests, so everyone can look at changes before they go into main.

```quiz
--- kind
choice
--- question
In a team where everyone can push, how do people share work safely?
--- right
Each works on a branch and opens a pull request
--- wrong
Everyone pushes to `main` at once
They email files
```

```quiz
--- kind
choice
--- question
Why not all push to `main` at the same time?
--- right
Changes clash and `main` can break
--- wrong
`main` is read-only
It costs money
```

## Be a good teammate

- Keep pull requests **small**: one idea each.
- Write clear titles and friendly descriptions.
- Say thank you, and be kind in comments, even when you disagree.
- Read the project's README first: many projects say how they like changes to be made.

```quiz
--- kind
choice
--- question
A teammate's pull request has a mistake. What is a kind way to help?
--- right
Leave a friendly comment that explains the fix
--- wrong
Delete their work
Say nothing and merge it
```

```quiz
--- kind
choice
--- question
Which is good pull request manners?
--- right
Small pull requests about one thing
--- wrong
Huge pull requests that change everything
No description
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| Cloning the original instead of your fork | Your push is refused | Clone **your** fork: `github.com/you/project` |
| Making the change on main | Messy pull requests | Always `git switch -c` a branch first |
| `git push` on a new branch | `has no upstream branch` | `git push origin branch-name` |
| A new branch for every fix the owner asks for | Many pull requests | Push again to the **same** branch |
| A huge pull request with many changes | Hard for the owner to review | One idea per pull request |

```quiz
--- kind
choice
--- question
You opened a pull request from `main` and it keeps changing when you add commits. How do you avoid that?
--- right
Make a separate branch for each pull request
--- wrong
Never commit
Use forks for nothing
```

## What you learned

- **Fork** = your own copy of someone else's project, on GitHub.
- Clone your fork, **branch**, commit, and `git push origin branch-name`.
- A **pull request** asks the owner to merge your branch. They review, comment and merge.
- Fixes after review: commit and push to the same branch.
- `upstream` = the original project; `git pull upstream main` keeps your fork fresh.

Next: a summary of everything, and where to go from here.

```exercise
--- lang
git
--- title
Clone your fork
--- case
You forked `kodelab/snake`, and your fork is `https://github.com/sam/snake.git`. Clone **your fork**, not the original.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
--- prompt
You forked `kodelab/snake`. Your fork is `https://github.com/sam/snake.git`.
--- steps
1. Clone **your fork**.
--- starter
# Type your command below

--- tests
test("You cloned your fork", () => expect(repo("~/snake").remotes.origin).toBe("https://github.com/sam/snake.git"));
--- hint
The address with **sam** in it.
--- solution
git clone https://github.com/sam/snake.git
```

```exercise
--- lang
git
--- title
A branch for your idea
--- case
Every suggestion gets its own branch. Make and switch to a branch called `faster-snake`.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
--- steps
1. Make and switch to a branch called `faster-snake`.
--- starter
# Type your command below

--- tests
test("You are on faster-snake", () => expect(repo().branch).toBe("faster-snake"));
--- hint
`git switch -c faster-snake`
--- solution
git switch -c faster-snake
```

```exercise
--- lang
git
--- title
Push the branch
--- case
Your idea is ready. Push the `faster-snake` branch to your fork.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
git switch -c faster-snake
echo "speed = 8" > speed.js
git add .
git commit -m "Make snake faster"
--- steps
1. Push `faster-snake` to your fork.
--- starter
# Type your command below

--- tests
test("Your fork has the faster-snake branch", () => expect(github("sam/snake").branches).toContain("faster-snake"));
--- hint
`git push origin faster-snake`
--- solution
git push origin faster-snake
```

```exercise
--- lang
git
--- title
No upstream branch
--- case
The push fails because GitHub doesn't know this branch yet. Run it, read the message, and fix it.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
git switch -c new-colours
echo "colour = green" > colours.js
git add .
git commit -m "Add colours"
--- prompt
The starter's push fails. Run it, read the message, and fix it.
--- starter
git push
--- tests
test("Your fork has the new-colours branch", () => expect(github("sam/snake").branches).toContain("new-colours"));
--- hint
Say where and which branch: `origin new-colours`. Adding `-u` is fine too.
--- solution
git push -u origin new-colours
```

```exercise
--- lang
git
--- title
The whole suggestion
--- case
Suggest a joke to `kodelab/jokes`; your fork is at `https://github.com/sam/jokes.git`. Clone your fork and go into it, make a branch called `add-joke`, make `joke.txt` holding `Why was the computer cold? It left its Windows open.` and commit it as `Add computer joke`, then push the branch.
--- setup
@github kodelab/jokes
@fork kodelab/jokes sam
--- prompt
Your fork of `kodelab/jokes` is at `https://github.com/sam/jokes.git`.
--- steps
1. Clone your fork and go into it.
2. Make a branch called `add-joke`.
3. Make `joke.txt` holding `Why was the computer cold? It left its Windows open.` Add and commit it as `Add computer joke`.
4. Push the branch.
--- starter
# Type your commands below

--- tests
test("Your fork has add-joke with the joke commit", () => expect(github("sam/jokes").messagesOf("add-joke")[0]).toBe("Add computer joke"));
test("Your fork's main didn't change", () => expect(github("sam/jokes").messages).toEqual(["First commit"]));
--- hint
clone → cd → `git switch -c add-joke` → echo/add/commit → `git push origin add-joke`.
--- solution
git clone https://github.com/sam/jokes.git
cd jokes
git switch -c add-joke
echo "Why was the computer cold? It left its Windows open." > joke.txt
git add joke.txt
git commit -m "Add computer joke"
git push origin add-joke
```

```exercise
--- lang
git
--- title
Fix after review
--- case
The owner reviewed your pull request and says: "The answer is missing!" Add the line `It left its Windows open.` to `joke.txt`, commit it as `Add joke answer`, and push to the same branch.
--- setup
@github kodelab/jokes
@fork kodelab/jokes sam
git clone https://github.com/sam/jokes.git
cd jokes
git switch -c add-joke
echo "Why was the computer cold?" > joke.txt
git add joke.txt
git commit -m "Add computer joke"
git push origin add-joke
--- prompt
The owner says: "The answer is missing!"
--- steps
1. Add the line `It left its Windows open.` to `joke.txt`.
2. Commit as `Add joke answer` and push to the same branch.
--- starter
# Type your commands below

--- tests
test("The add-joke branch on your fork has the answer", () => expect(github("sam/jokes").filesOf("add-joke")["joke.txt"]).toBe("Why was the computer cold?\nIt left its Windows open."));
test("No extra branch was made", () => expect(github("sam/jokes").branches.sort()).toEqual(["add-joke", "main"]));
--- hint
Stay on `add-joke`: `>>`, `git commit -am "Add joke answer"`, `git push origin add-joke`.
--- solution
echo "It left its Windows open." >> joke.txt
git commit -am "Add joke answer"
git push origin add-joke
```

```exercise
--- lang
git
--- title
Connect upstream
--- case
Stay connected to the original project: add `https://github.com/kodelab/snake.git` as a remote called `upstream`, then show all your remotes.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
--- steps
1. Add the original project `https://github.com/kodelab/snake.git` as a remote called `upstream`.
2. Show all your remotes.
--- starter
# Type your commands below

--- tests
test("upstream points to the original", () => expect(repo().remotes.upstream).toBe("https://github.com/kodelab/snake.git"));
test("origin still points to your fork", () => expect(repo().remotes.origin).toBe("https://github.com/sam/snake.git"));
test("You showed the remotes", () => check(typed("git remote -v"), "Finish with git remote -v"));
--- hint
`git remote add upstream https://github.com/kodelab/snake.git`, then `git remote -v`.
--- solution
git remote add upstream https://github.com/kodelab/snake.git
git remote -v
```

```exercise
--- lang
git
--- title
Catch up with the original
--- case
The original project has a new commit that your fork doesn't. Pull `main` from `upstream`, then push so your fork on GitHub catches up too.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
git remote add upstream https://github.com/kodelab/snake.git
@teammate kodelab/snake walls.js "walls = true" "Add walls"
--- prompt
The original project has a new commit. Your fork doesn't.
--- steps
1. Pull `main` from `upstream`.
2. Push, so your fork on GitHub catches up too.
--- starter
# Type your commands below

--- tests
test("Your computer has Add walls", () => expect(repo().messages[0]).toBe("Add walls"));
test("Your fork on GitHub has Add walls", () => expect(github("sam/snake").messages[0]).toBe("Add walls"));
--- hint
`git pull upstream main`, then `git push`.
--- solution
git pull upstream main
git push
```

```exercise
--- lang
git
--- title
Wrong repository
--- case
The starter clones the **original** project, and you can't push there. Fix the first line so you clone your fork, `https://github.com/sam/snake.git`, instead.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
--- prompt
The starter clones the **original** project. You can't push there. Fix the first line so you clone your fork instead.
--- starter
git clone https://github.com/kodelab/snake.git
cd snake
git switch -c add-sound
--- tests
test("origin is your fork", () => expect(repo("~/snake").remotes.origin).toBe("https://github.com/sam/snake.git"));
test("You are on add-sound", () => expect(repo("~/snake").branch).toBe("add-sound"));
--- hint
Change `kodelab` to `sam` in the address.
--- solution
git clone https://github.com/sam/snake.git
cd snake
git switch -c add-sound
```

```exercise
--- lang
git
--- title
Challenge: your first contribution
--- case
Contribute a fact to `kodelab/fun-facts`; your fork is behind. Clone your fork `https://github.com/sam/fun-facts.git` and go into it. Add `https://github.com/kodelab/fun-facts.git` as `upstream`, pull its `main`, and push to update your fork. Make a branch `add-ocean-fact`, make `ocean.txt` holding `Octopuses have three hearts` and commit it as `Add ocean fact`. Then push the branch to your fork.
--- setup
@github kodelab/fun-facts
@fork kodelab/fun-facts sam
@teammate kodelab/fun-facts space.txt "The Sun is a star" "Add space fact"
--- prompt
Contribute a fact to `kodelab/fun-facts`. You forked it a while ago, so your fork is behind.
--- steps
1. Clone your fork `https://github.com/sam/fun-facts.git` and go into it.
2. Add `https://github.com/kodelab/fun-facts.git` as `upstream`, pull its `main`, and push to update your fork.
3. Make a branch `add-ocean-fact`. Make `ocean.txt` holding `Octopuses have three hearts`, add and commit it as `Add ocean fact`.
4. Push the branch to your fork.
--- starter
# Type your commands below

--- tests
test("Your fork's main has caught up with Add space fact", () => expect(github("sam/fun-facts").messages[0]).toBe("Add space fact"));
test("Your fork has add-ocean-fact with your commit", () => expect(github("sam/fun-facts").messagesOf("add-ocean-fact")[0]).toBe("Add ocean fact"));
test("The branch includes the space fact too (it started from the fresh main)", () => check(github("sam/fun-facts").filesOf("add-ocean-fact")["space.txt"], "Pull from upstream before making the branch"));
--- hint
Order: clone → cd → remote add upstream → pull upstream main → push → switch -c → echo/add/commit → push origin add-ocean-fact.
--- solution
git clone https://github.com/sam/fun-facts.git
cd fun-facts
git remote add upstream https://github.com/kodelab/fun-facts.git
git pull upstream main
git push
git switch -c add-ocean-fact
echo "Octopuses have three hearts" > ocean.txt
git add ocean.txt
git commit -m "Add ocean fact"
git push origin add-ocean-fact
```
