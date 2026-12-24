---
number: 13
title: Clone and Pull
tagline: Get code from the cloud!
status: full
minutes: 15
---

| Command | Does | How often |
| --- | --- | --- |
| `git clone` | Copy a whole project from GitHub | Once |
| `git pull` | Get the newest changes | Often |
| `git push` | Send your changes | Often |

## Clone

`git clone address` copies a project, with all its history, into a new folder.

```git run
--- setup
@github kodelab/space-game
--- commands
git clone https://github.com/kodelab/space-game.git
cd space-game
ls
```

```try
--- lang
git
--- title
Clone it
--- setup
@github kodelab/weather
--- steps
1. `git clone https://github.com/kodelab/weather.git`
2. `cd weather`
--- starter
# Type below

--- tests
test("You are inside the cloned weather folder", () => check(cwd() === "~/weather" && repo().exists, "Clone, then cd weather"));
--- hint
Two lines.
--- solution
git clone https://github.com/kodelab/weather.git
cd weather
```

```quiz
--- kind
choice
--- question
What does `git clone` do?
--- right
Copies a whole project from GitHub to your computer
--- wrong
Makes a sheep
Deletes a project
```

## Pull

Your friend pushed something new. `git pull` gets it!

```git run
--- setup
@github kodelab/space-game
git clone https://github.com/kodelab/space-game.git
cd space-game
@teammate kodelab/space-game score.js "score = 0" "Add score"
--- commands
git pull
ls
```

```try
--- lang
git
--- title
Get the new page
--- setup
@github kodelab/band
git clone https://github.com/kodelab/band.git
cd band
@teammate kodelab/band tour.html "Tour dates" "Add tour page"
--- steps
1. `git pull`
2. `cat tour.html`
--- starter
# Type below

--- tests
test("You have the tour page", () => expect(read("tour.html")).toBe("Tour dates"));
--- hint
`git pull`
--- solution
git pull
cat tour.html
```

```quiz
--- kind
choice
--- question
What does `git pull` do?
--- right
Gets the newest saves from GitHub
--- wrong
Sends your saves
Pulls the plug
```

## Stay in sync

1. **Pull** before you start.
2. Work, add, commit.
3. **Push** when you finish.

Push rejected? Pull first, then push again!

```try
--- lang
git
--- title
Pull, then push
--- setup
@github kodelab/recipes
git clone https://github.com/kodelab/recipes.git
cd recipes
@teammate kodelab/recipes soup.txt "Soup" "Add soup"
echo "Bread" > bread.txt
git add .
git commit -m "Add bread"
--- prompt
Run it: the push is rejected! Add two lines to fix it.
--- starter
git push
--- tests
test("GitHub has your bread", () => check(github("kodelab/recipes").files["bread.txt"], "git pull, then git push"));
--- hint
Add `git pull` and `git push`.
--- solution
git push
git pull
git push
```

```quiz
--- kind
choice
--- question
What is the good habit?
--- right
Pull when you start, push when you finish
--- wrong
Never pull
Push once a year
```

## What you learned

- `git clone` = copy a project (once).
- `git pull` = get new changes (often).
- Pull first, push last!

```exercise
--- lang
git
--- title
Clone
--- case
Get your own copy of a quiz game: clone `https://github.com/kodelab/quiz.git`.
--- setup
@github kodelab/quiz
--- steps
1. Clone `https://github.com/kodelab/quiz.git`.
--- starter
# Type below

--- tests
test("quiz was cloned", () => check(isFolder("~/quiz") && repo("~/quiz").exists, "git clone ..."));
--- hint
`git clone https://github.com/kodelab/quiz.git`
--- solution
git clone https://github.com/kodelab/quiz.git
```

```exercise
--- lang
git
--- title
Look inside
--- case
Look inside the copy: go into `quiz` and list the files.
--- setup
@github kodelab/quiz
git clone https://github.com/kodelab/quiz.git
--- steps
1. Go into `quiz`.
2. List the files.
--- starter
# Type below

--- tests
test("You are in quiz and listed the files", () => check(cwd() === "~/quiz" && typed("ls"), "cd quiz, then ls"));
--- hint
`cd quiz`, `ls`
--- solution
cd quiz
ls
```

```exercise
--- lang
git
--- title
Pull
--- case
Your friend pushed new work. Get the newest changes.
--- setup
@github kodelab/quiz
git clone https://github.com/kodelab/quiz.git
cd quiz
@teammate kodelab/quiz q.txt "2 + 2?" "Add question"
--- steps
1. Get the newest changes.
--- starter
# Type below

--- tests
test("You have Add question", () => expect(repo().messages[0]).toBe("Add question"));
--- hint
`git pull`
--- solution
git pull
```

```exercise
--- lang
git
--- title
Forgot cd
--- case
`git log` runs in the wrong folder. Add the missing line so it works.
--- setup
@github kodelab/snake
--- prompt
Add the missing line so `git log` works.
--- starter
git clone https://github.com/kodelab/snake.git
git log --oneline
--- tests
test("You went into snake first", () => { const r = ran(); check(r.indexOf("cd snake") > -1 && r.indexOf("cd snake") < r.indexOf("git log --oneline"), "Add cd snake in the middle"); });
--- hint
`cd snake`
--- solution
git clone https://github.com/kodelab/snake.git
cd snake
git log --oneline
```

```exercise
--- lang
git
--- title
Good habit
--- case
Good habit: pull first. Then put `Day 2` in `post2.md`, add it, commit it as `Add post 2`, and push.
--- setup
@github kodelab/blog
git clone https://github.com/kodelab/blog.git
cd blog
@teammate kodelab/blog post1.md "Hi" "Add post 1"
--- steps
1. Pull.
2. `echo "Day 2" > post2.md`, add, commit as `Add post 2`.
3. Push.
--- starter
# Type below

--- tests
test("GitHub has both posts", () => check(github("kodelab/blog").files["post1.md"] && github("kodelab/blog").files["post2.md"], "Pull, commit, push"));
--- hint
pull → echo → add → commit → push.
--- solution
git pull
echo "Day 2" > post2.md
git add post2.md
git commit -m "Add post 2"
git push
```

```exercise
--- lang
git
--- title
Already have it
--- case
You already have this project! Don't clone it again: go into `snake` and pull.
--- setup
@github kodelab/snake
git clone https://github.com/kodelab/snake.git
@teammate kodelab/snake speed.js "speed = 2" "Add speed"
--- prompt
You already cloned it! Don't clone again: go in and pull.
--- starter
git clone https://github.com/kodelab/snake.git
--- tests
test("snake has Add speed", () => expect(repo("~/snake").messages[0]).toBe("Add speed"));
--- hint
`cd snake`, `git pull`
--- solution
cd snake
git pull
```
