---
number: 16
title: What Next?
tagline: You are a Git explorer now!
status: full
minutes: 15
---

You did it! 🎉 Here's everything in one place.

## Your cheat sheet

| I want to… | Type |
| --- | --- |
| See changes | `git status` |
| Put in the box | `git add .` |
| Save | `git commit -m "Add …"` |
| See the story | `git log --oneline` |
| Get new changes | `git pull` |
| Send my changes | `git push` |
| Try an idea | `git switch -c idea` |
| Bring it home | `git merge idea` |

The daily six: **status, add, commit, log, pull, push**.

```quiz
--- kind
choice
--- question
Which three commands do you use most?
--- right
`git add`, `git commit`, `git push`
--- wrong
`git yes`, `git no`, `git maybe`
`cd`, `cd`, `cd`
```

```quiz
--- kind
choice
--- question
Which command tells you what's going on?
--- right
`git status`
--- wrong
`git hello`
`git what`
```

## Your day

1. **Pull**
2. Change → **add** → **commit**
3. **Push**

```git run
--- setup
@github sam/diary
git clone https://github.com/sam/diary.git
cd diary
--- commands
git pull
echo "Sunny" > monday.txt
git status
git add .
git commit -m "Add Monday"
git push
```

```try
--- lang
git
--- title
A day of work
--- setup
@github sam/diary
git clone https://github.com/sam/diary.git
cd diary
--- steps
1. `git pull`
2. `echo "Rainy" > tuesday.txt`
3. `git add .` and commit as `Add Tuesday`.
4. `git push`
--- starter
# Type below

--- tests
test("GitHub has tuesday.txt", () => expect(github("sam/diary").files["tuesday.txt"]).toBe("Rainy"));
test("You pulled first", () => expect(ran()[0]).toBe("git pull"));
--- hint
Five lines.
--- solution
git pull
echo "Rainy" > tuesday.txt
git add .
git commit -m "Add Tuesday"
git push
```

```quiz
--- kind
choice
--- question
What do you do first when you start working?
--- right
`git pull`
--- wrong
`git init`
Delete a branch
```

## Good habits

- Commit often.
- Clear messages: **Add, Fix, Change**.
- Pull first, push last.
- A branch for every new idea.

```quiz
--- kind
choice
--- question
Which is a good habit?
--- right
Commit small changes often with clear messages
--- wrong
Commit once a year
Never write messages
```

```quiz
--- kind
choice
--- question
What should you never commit?
--- right
Passwords
--- wrong
Your HTML
A README
```

## On a real computer

- Write files in **VS Code** instead of `echo`.
- VS Code has a **Source Control** button: it does Git with clicks.
- The first push asks you to sign in.

```quiz
--- kind
choice
--- question
Where can you use Git for real?
--- right
In VS Code or a terminal on your computer
--- wrong
Only in this course
On a calculator
```

```quiz
--- kind
choice
--- question
Which VS Code panel lets you commit by clicking?
--- right
Source Control
--- wrong
Extensions
Settings
```

## Where next?

- Use Git for **every** project you build!
- Put your websites on **GitHub Pages**.
- Play **Learn Git Branching** (learngitbranching.js.org).

```quiz
--- kind
choice
--- question
What is a good next step?
--- right
Use Git for all your projects
--- wrong
Forget Git
Only read about it
```

```quiz
--- kind
choice
--- question
Which free game teaches branches?
--- right
Learn Git Branching
--- wrong
Pac-Man
Chess
```

## What you learned

Save points, branches, merging, GitHub, Pages and teamwork. Well done! 🚀

```exercise
--- lang
git
--- title
The daily six
--- case
Do the daily six: pull; put `Robot` in `idea.txt` and check the status; add it, commit it as `Add idea`, and show the short history; then push.
--- setup
@github sam/notes
git clone https://github.com/sam/notes.git
cd notes
--- steps
1. `git pull`
2. `echo "Robot" > idea.txt`, then `git status`
3. `git add .`, commit as `Add idea`, then `git log --oneline`
4. `git push`
--- starter
# Type below

--- tests
test("You used all six", () => check(["git pull", "git status", "git add", "git commit", "git log", "git push"].every((c) => ran().some((r) => r.startsWith(c))), "Use all six commands"));
test("GitHub has idea.txt", () => expect(github("sam/notes").files["idea.txt"]).toBe("Robot"));
--- hint
Follow the steps in order.
--- solution
git pull
echo "Robot" > idea.txt
git status
git add .
git commit -m "Add idea"
git log --oneline
git push
```

```exercise
--- lang
git
--- title
New project
--- case
Start a comic: make a repository `comic`, put `# Comic` in `README.md`, add it and commit it as `Add README`.
--- steps
1. Make a repo `comic`.
2. `echo "# Comic" > README.md`, add, commit as `Add README`.
--- starter
# Type below

--- tests
test("comic has Add README", () => check(repo().dir === "~/comic" && repo().messages[0] === "Add README", "mkdir, cd, git init, echo, add, commit"));
--- hint
mkdir, cd, git init, echo, add, commit.
--- solution
mkdir comic
cd comic
git init
echo "# Comic" > README.md
git add README.md
git commit -m "Add README"
```

```exercise
--- lang
git
--- title
Branch and merge
--- case
Make a hero on a branch: switch to a new branch `hero`, put `Captain Pixel` in `hero.txt`, commit it as `Add hero`, then go back to `main` and merge `hero`.
--- setup
mkdir comic
cd comic
git init
echo "# Comic" > README.md
git add .
git commit -m "Add README"
--- steps
1. `git switch -c hero`
2. `echo "Captain Pixel" > hero.txt`, add, commit as `Add hero`.
3. `git switch main`, then `git merge hero`.
--- starter
# Type below

--- tests
test("main has hero.txt", () => check(repo().branch === "main" && exists("hero.txt"), "Merge hero into main"));
--- hint
Branch → commit → switch → merge.
--- solution
git switch -c hero
echo "Captain Pixel" > hero.txt
git add .
git commit -m "Add hero"
git switch main
git merge hero
```

```exercise
--- lang
git
--- title
Oops fix
--- case
`game.js` is a mess, and the change isn't saved. Put `game.js` back.
--- setup
mkdir game
cd game
git init
echo "lives = 3" > game.js
git add .
git commit -m "Add game"
echo "oops" > game.js
--- steps
1. Put `game.js` back.
--- starter
# Type below

--- tests
test("game.js says lives = 3", () => expect(read("game.js")).toBe("lives = 3"));
--- hint
`git restore game.js`
--- solution
git restore game.js
```

```exercise
--- lang
git
--- title
Rejected!
--- case
The push gets rejected because GitHub has new work you don't have. Fix it!
--- setup
@github sam/club
git clone https://github.com/sam/club.git
cd club
@teammate sam/club rules.txt "Be kind" "Add rules"
echo "Fridays" > meet.txt
git add .
git commit -m "Add meeting day"
--- prompt
The push gets rejected. Fix it!
--- starter
git push
--- tests
test("GitHub has your meeting day", () => check(github("sam/club").files["meet.txt"], "Pull, then push"));
--- hint
`git pull`, then `git push`.
--- solution
git pull
git push
```

```exercise
--- lang
git
--- title
Launch day!
--- case
Launch day! Make a repository `portfolio` with `index.html` holding `<h1>My work</h1>`, commit it as `Add portfolio`, then connect to `https://github.com/sam/portfolio.git` and push.
--- setup
@github sam/portfolio empty
@pages sam/portfolio
--- steps
1. Make a repo `portfolio` with `index.html` holding `<h1>My work</h1>`.
2. Add, commit as `Add portfolio`.
3. Connect to `https://github.com/sam/portfolio.git` and push.
--- starter
# Type below

--- tests
test("Your portfolio is on GitHub", () => expect(github("sam/portfolio").files["index.html"]).toBe("<h1>My work</h1>"));
--- hint
mkdir, cd, git init, echo, add, commit, remote add, push -u.
--- solution
mkdir portfolio
cd portfolio
git init
echo "<h1>My work</h1>" > index.html
git add index.html
git commit -m "Add portfolio"
git remote add origin https://github.com/sam/portfolio.git
git push -u origin main
```
