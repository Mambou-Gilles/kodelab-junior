---
number: 15
title: "Teamwork: Forks and Pull Requests"
tagline: Build things together!
status: full
minutes: 15
---

Want to help with someone else's project? You **suggest** a change. The owner decides.

## The steps

| Step | What |
| --- | --- |
| 1. **Fork** | Click **Fork** on GitHub: your own copy |
| 2. **Clone** | Get your copy |
| 3. **Branch** | `git switch -c my-idea` |
| 4. **Commit and push** | `git push origin my-idea` |
| 5. **Pull request** | On GitHub: "Please add my change!" |
| 6. **Merge** | The owner says yes 🎉 |

```quiz
--- kind
choice
--- question
What is a pull request?
--- right
Asking to add your changes to someone's project
--- wrong
Pulling a door
Deleting a project
```

```quiz
--- kind
choice
--- question
Who checks a pull request?
--- right
The project's owners
--- wrong
Nobody
A robot, always
```

## Fork

| Theirs | Your fork |
| --- | --- |
| `github.com/kodelab/game` | `github.com/sam/game` |

You can push to **your fork**.

```quiz
--- kind
choice
--- question
What is a fork?
--- right
Your own copy of someone's project on GitHub
--- wrong
A spoon
A branch on your computer
```

## Clone, branch, push

```git run
--- setup
@github kodelab/game
@fork kodelab/game sam
--- commands
git clone https://github.com/sam/game.git
cd game
git switch -c fix-title
echo "# Game" > README.md
git commit -am "Fix title"
git push origin fix-title
```

```try
--- lang
git
--- title
Clone your fork
--- setup
@github kodelab/recipes
@fork kodelab/recipes sam
--- steps
1. `git clone https://github.com/sam/recipes.git`
2. `cd recipes`
--- starter
# Type below

--- tests
test("You cloned your fork", () => expect(repo().remotes.origin).toBe("https://github.com/sam/recipes.git"));
--- hint
The address with **sam**.
--- solution
git clone https://github.com/sam/recipes.git
cd recipes
```

```try
--- lang
git
--- title
Make your change
--- setup
@github kodelab/recipes
@fork kodelab/recipes sam
git clone https://github.com/sam/recipes.git
cd recipes
--- steps
1. `git switch -c add-cake`
2. `echo "Flour, sugar" > cake.txt`
3. `git add .` and commit as `Add cake`.
4. `git push origin add-cake`
--- starter
# Type below

--- tests
test("Your fork has add-cake", () => expect(github("sam/recipes").messagesOf("add-cake")[0]).toBe("Add cake"));
--- hint
Branch → echo → add → commit → push.
--- solution
git switch -c add-cake
echo "Flour, sugar" > cake.txt
git add .
git commit -m "Add cake"
git push origin add-cake
```

```quiz
--- kind
choice
--- question
After forking, what do you do?
--- right
Clone it, make a branch, commit and push
--- wrong
Push to the original project
Delete it
```

## Pull request

On your fork's GitHub page: **Compare & pull request** → write a friendly title → **Create pull request**.

The owner asks for a change? Commit and push to the **same branch**.

```try
--- lang
git
--- title
Fix after review
--- setup
@github kodelab/recipes
@fork kodelab/recipes sam
git clone https://github.com/sam/recipes.git
cd recipes
git switch -c add-cake
echo "Flour, sugar" > cake.txt
git add .
git commit -m "Add cake"
git push origin add-cake
--- prompt
The owner says: "Add eggs!"
--- steps
1. `echo "Eggs" >> cake.txt`
2. `git commit -am "Add eggs"`
3. `git push origin add-cake`
--- starter
# Type below

--- tests
test("add-cake has Add eggs", () => expect(github("sam/recipes").messagesOf("add-cake")[0]).toBe("Add eggs"));
--- hint
Same branch, three lines.
--- solution
echo "Eggs" >> cake.txt
git commit -am "Add eggs"
git push origin add-cake
```

```quiz
--- kind
choice
--- question
What should your pull request say?
--- right
What you changed and why
--- wrong
Nothing
Your password
```

## Be kind!

Small changes. Clear titles. Say thank you. 😊

```quiz
--- kind
choice
--- question
A friend's pull request has a small mistake. What do you do?
--- right
Leave a kind comment that helps
--- wrong
Laugh at it
Delete it
```

```quiz
--- kind
choice
--- question
Which is good teamwork?
--- right
Small pull requests about one thing
--- wrong
One giant change of everything
No messages
```

## What you learned

- **Fork** = your copy on GitHub.
- Branch → commit → `git push origin branch`.
- **Pull request** = ask the owner to add your change.

```exercise
--- lang
git
--- title
Clone the fork
--- case
You made your own copy (a fork) of the snake game. Clone your fork: `https://github.com/sam/snake.git`.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
--- steps
1. Clone `https://github.com/sam/snake.git`.
--- starter
# Type below

--- tests
test("You cloned your fork", () => expect(repo("~/snake").remotes.origin).toBe("https://github.com/sam/snake.git"));
--- hint
`git clone https://github.com/sam/snake.git`
--- solution
git clone https://github.com/sam/snake.git
```

```exercise
--- lang
git
--- title
A branch
--- case
Every idea gets its own branch. Make and switch to `faster-snake`.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
--- steps
1. Make and switch to `faster-snake`.
--- starter
# Type below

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
Send your idea to your fork: push `faster-snake` to `origin`.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
git switch -c faster-snake
echo "speed = 8" > speed.js
git add .
git commit -m "Make faster"
--- steps
1. Push `faster-snake` to `origin`.
--- starter
# Type below

--- tests
test("Your fork has faster-snake", () => expect(github("sam/snake").branches).toContain("faster-snake"));
--- hint
`git push origin faster-snake`
--- solution
git push origin faster-snake
```

```exercise
--- lang
git
--- title
Read the hint
--- case
The push fails, but Git suggests a command. Run it, then fix it with that command.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
git clone https://github.com/sam/snake.git
cd snake
git switch -c colours
echo "green" > colours.js
git add .
git commit -m "Add colours"
--- prompt
Run it. Fix it with the command Git suggests.
--- starter
git push
--- tests
test("Your fork has colours", () => expect(github("sam/snake").branches).toContain("colours"));
--- hint
`git push -u origin colours`
--- solution
git push -u origin colours
```

```exercise
--- lang
git
--- title
Wrong address
--- case
You can't push to kodelab's project. Fix it: clone **your** fork (sam), not kodelab's.
--- setup
@github kodelab/snake
@fork kodelab/snake sam
--- prompt
Fix it: clone **your** fork (sam), not kodelab's.
--- starter
git clone https://github.com/kodelab/snake.git
--- tests
test("You cloned your fork", () => expect(repo("~/snake").remotes.origin).toBe("https://github.com/sam/snake.git"));
--- hint
Change `kodelab` to `sam`.
--- solution
git clone https://github.com/sam/snake.git
```

```exercise
--- lang
git
--- title
The whole thing
--- case
Suggest a joke: clone `https://github.com/sam/jokes.git` and go in, make a branch `add-joke`, make `joke.txt` holding `Knock knock`, commit it as `Add joke`, and push the branch.
--- setup
@github kodelab/jokes
@fork kodelab/jokes sam
--- steps
1. Clone `https://github.com/sam/jokes.git` and go in.
2. Branch `add-joke`, make `joke.txt` holding `Knock knock`, add, commit as `Add joke`.
3. Push the branch.
--- starter
# Type below

--- tests
test("Your fork has add-joke", () => expect(github("sam/jokes").messagesOf("add-joke")[0]).toBe("Add joke"));
--- hint
clone → cd → switch -c → echo → add → commit → push origin add-joke.
--- solution
git clone https://github.com/sam/jokes.git
cd jokes
git switch -c add-joke
echo "Knock knock" > joke.txt
git add joke.txt
git commit -m "Add joke"
git push origin add-joke
```
