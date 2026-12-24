---
number: 13
title: Clone and Pull
tagline: Get a project from GitHub, and keep it up to date.
status: full
minutes: 35
---

Pushing sends your commits **up** to GitHub. Now it's the other way round: getting code **down** from GitHub to your computer.

| Command | Direction | When |
| --- | --- | --- |
| `git clone` | GitHub → your computer | **Once**, to get a whole project you don't have yet |
| `git pull` | GitHub → your computer | **Often**, to get the newest commits for a project you already have |
| `git push` | Your computer → GitHub | Often, to send your new commits |

## git clone: copy a whole project

On any repository's GitHub page, the green **Code** button shows its address. `git clone` plus that address downloads the whole project, **with all its history**, into a new folder:

```git run
--- setup
@github kodelab/space-game
--- commands
git clone https://github.com/kodelab/space-game.git
ls
cd space-game
ls
git log --oneline
git remote -v
```

Clone does everything for you: makes the folder, runs `git init`, connects `origin` and gets every commit. You don't need `git remote add`.

> **Clone where you want the folder.** `git clone` makes the new folder inside the folder you're in. Don't clone inside another repository.

```try
--- lang
git
--- title
Clone a project
--- setup
@github kodelab/weather-app
--- prompt
A project lives at `https://github.com/kodelab/weather-app.git`.
--- steps
1. Clone it.
2. Go into the new `weather-app` folder.
3. Show its history in short form.
--- starter
# Type your commands below

--- tests
test("weather-app was cloned", () => expect(repo("~/weather-app").remotes.origin).toBe("https://github.com/kodelab/weather-app.git"));
test("You are inside weather-app", () => expect(cwd()).toBe("~/weather-app"));
test("You showed the history", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
`git clone https://github.com/kodelab/weather-app.git`, `cd weather-app`, `git log --oneline`.
--- solution
git clone https://github.com/kodelab/weather-app.git
cd weather-app
git log --oneline
```

```quiz
--- kind
choice
--- question
What does `git clone <address>` do?
--- right
Copies a whole repository, with its history, to your computer
--- wrong
Uploads your project
Deletes a repository
```

## Why clone?

- To work on **your own** project on a second computer (school and home).
- To get a project a friend or teacher shared.
- To study how other people built something.

```quiz
--- kind
choice
--- question
When do you clone?
--- right
To get a project onto a new computer, or to work on someone's project
--- wrong
After every commit
To save a file
```

```quiz
--- kind
choice
--- question
After cloning, do you need `git init`?
--- right
No, it is already a repository
--- wrong
Yes, always
Only if it's big
```

## git pull: get the newest commits

You cloned a project last week. Since then, your friend has pushed new commits. Your copy is out of date. `git pull` downloads the new commits and adds them to your branch:

```git run
--- setup
@github kodelab/space-game
git clone https://github.com/kodelab/space-game.git
cd space-game
@teammate kodelab/space-game score.js "let score = 0;" "Add score counter"
--- commands
ls
git pull
ls
git log --oneline
```

Alex's new commit, and the new `score.js` file, are now on your computer too.

```try
--- lang
git
--- title
Get your friend's work
--- setup
@github kodelab/band-site
git clone https://github.com/kodelab/band-site.git
cd band-site
@teammate kodelab/band-site tour.html "<h1>Tour dates</h1>" "Add tour page"
--- prompt
You're in `band-site`. Your friend just pushed a new page to GitHub.
--- steps
1. Pull the new commits.
2. Show `tour.html`.
--- starter
# Type your commands below

--- tests
test("Your main now has Add tour page", () => expect(repo().messages[0]).toBe("Add tour page"));
test("You showed tour.html", () => check(typed("cat tour.html"), "Finish with cat tour.html"));
--- hint
`git pull`, then `cat tour.html`.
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
Gets the newest commits from GitHub and adds them to your branch
--- wrong
Sends your commits to GitHub
Deletes your branch
```

## Stay in sync: pull before you start, push when you finish

When more than one person (or one person on two computers) works on a project, follow this habit:

1. **Pull** before you start working.
2. Make your changes, add, commit.
3. **Push** when you finish.

If you forget to pull and someone else pushed first, your push is rejected (you saw this in Topic 12). Then pull, and push again:

```git run
--- setup
@github kodelab/space-game
git clone https://github.com/kodelab/space-game.git
cd space-game
@teammate kodelab/space-game score.js "let score = 0;" "Add score counter"
--- commands
echo "let ship = 'rocket';" > ship.js
git add ship.js
git commit -m "Add ship"
git push
git pull
git push
git log --oneline
```

Because you and Alex changed **different** files, `git pull` joined the work with a merge commit, just like `git merge` in Topic 10. If you had both changed the same lines, you'd fix a conflict exactly the same way.

```try
--- lang
git
--- title
Rejected? Pull, then push
--- setup
@github kodelab/recipes
git clone https://github.com/kodelab/recipes.git
cd recipes
@teammate kodelab/recipes soup.txt "Tomato soup" "Add soup recipe"
echo "Banana bread" > bread.txt
git add bread.txt
git commit -m "Add bread recipe"
--- prompt
You committed a recipe, but your friend pushed one too while you were working. The starter's push will be rejected. Run it and see.
--- steps
1. Pull your friend's commit.
2. Push again.
--- starter
git push
--- tests
test("GitHub has your bread recipe", () => check(github("kodelab/recipes").messages.includes("Add bread recipe"), "Pull, then push again"));
test("GitHub still has your friend's soup recipe", () => check(github("kodelab/recipes").messages.includes("Add soup recipe"), "Don't lose your friend's work"));
--- hint
Add `git pull` and another `git push` after the starter line.
--- solution
git push
git pull
git push
```

```quiz
--- kind
choice
--- question
What is a good habit when working on two computers?
--- right
Pull before you start, push when you finish
--- wrong
Never pull
Push only once a year
```

## Common mistakes

| Mistake | What happens | Fix |
| --- | --- | --- |
| Cloning a project you already have | `destination path already exists` | `cd` into it and `git pull` instead |
| Forgetting `cd` after clone | Git commands say `not a git repository` | `cd project-name` |
| Pulling with uncommitted changes | Git refuses | Commit (or restore) first, then pull |
| Not pulling before starting | Rejected push later | Pull first, every time |
| Wrong address | `Repository not found` | Copy it from the green **Code** button |

```quiz
--- kind
choice
--- question
You forgot to pull and now have a conflict. What helps next time?
--- right
Pull before you start working
--- wrong
Never commit
Use a different branch name
```

## What you learned

- `git clone <address>` copies a whole project, with its history, into a new folder. Once.
- `git pull` gets the newest commits for a project you already have. Often.
- Habit: **pull** before you start, **push** when you finish.
- A rejected push is fixed by pulling first; conflicts are fixed like in Topic 10.

Next: turning a repository into a real website with GitHub Pages.

```exercise
--- lang
git
--- title
Clone it
--- case
You want your own copy of a drawing app from GitHub. Clone `https://github.com/kodelab/drawing-app.git`.
--- setup
@github kodelab/drawing-app
--- steps
1. Clone `https://github.com/kodelab/drawing-app.git`.
--- starter
# Type your command below

--- tests
test("drawing-app was cloned", () => check(isFolder("~/drawing-app") && repo("~/drawing-app").exists, "git clone https://github.com/kodelab/drawing-app.git"));
--- hint
`git clone` then the address.
--- solution
git clone https://github.com/kodelab/drawing-app.git
```

```exercise
--- lang
git
--- title
Clone and look inside
--- case
Clone `https://github.com/kodelab/quiz.git`, then go into its folder and list the files.
--- setup
@github kodelab/quiz
--- steps
1. Clone `https://github.com/kodelab/quiz.git`.
2. Go into the folder and list the files.
--- starter
# Type your commands below

--- tests
test("You are inside the cloned quiz folder", () => expect(cwd()).toBe("~/quiz"));
test("You listed the files", () => check(typed(/^ls/), "Finish with ls"));
--- hint
`git clone ...`, `cd quiz`, `ls`.
--- solution
git clone https://github.com/kodelab/quiz.git
cd quiz
ls
```

```exercise
--- lang
git
--- title
Get the update
--- case
Your friend pushed new commits to GitHub. Get the newest commits.
--- setup
@github kodelab/quiz
git clone https://github.com/kodelab/quiz.git
cd quiz
@teammate kodelab/quiz questions.txt "What is 2 + 2?" "Add first question"
--- steps
1. Get the newest commits from GitHub.
--- starter
# Type your command below

--- tests
test("Your copy has Add first question", () => expect(repo().messages[0]).toBe("Add first question"));
--- hint
`git pull`
--- solution
git pull
```

```exercise
--- lang
git
--- title
Already up to date
--- case
Pulling when nothing is new is harmless: Git just says so. Pull, then check `git status`.
--- setup
@github kodelab/quiz
git clone https://github.com/kodelab/quiz.git
cd quiz
--- prompt
Pulling when nothing is new is harmless: Git just says so.
--- steps
1. Pull.
2. Check `git status`.
--- starter
# Type your commands below

--- tests
test("You pulled, then checked the status", () => { const r = ran(); check(r.indexOf("git pull") > -1 && r.indexOf("git status") > r.indexOf("git pull"), "git pull, then git status"); });
--- hint
`git pull`, `git status`.
--- solution
git pull
git status
```

```exercise
--- lang
git
--- title
Forgot to cd
--- case
The starter clones the snake game, then runs `git log` in the wrong place. Run it to see the error, then fix it.
--- setup
@github kodelab/snake
--- prompt
The starter clones the project, then runs `git log` in the wrong place. Run it to see the error, and fix it.
--- starter
git clone https://github.com/kodelab/snake.git
git log --oneline
--- tests
test("You went into snake before git log", () => { const r = ran(); check(r.indexOf("cd snake") > -1 && r.indexOf("cd snake") < r.indexOf("git log --oneline"), "Add cd snake before git log"); });
--- hint
Add `cd snake` on the second line.
--- solution
git clone https://github.com/kodelab/snake.git
cd snake
git log --oneline
```

```exercise
--- lang
git
--- title
Pull first, then work
--- case
Practise the good habit of pulling first. Pull before you start, make `post2.md` holding `# Day two` and commit it as `Add second post`, then push.
--- setup
@github kodelab/blog
git clone https://github.com/kodelab/blog.git
cd blog
@teammate kodelab/blog post1.md "# Hello" "Add first post"
--- prompt
Practise the good habit.
--- steps
1. Pull before you start.
2. Make `post2.md` holding `# Day two`. Add and commit it as `Add second post`.
3. Push.
--- starter
# Type your commands below

--- tests
test("You pulled first", () => expect(ran()[0]).toBe("git pull"));
test("GitHub has both posts", () => check(github("kodelab/blog").files["post1.md"] && github("kodelab/blog").files["post2.md"], "Pull, commit post2.md, push"));
--- hint
`git pull`, `echo`, `git add`, `git commit`, `git push`.
--- solution
git pull
echo "# Day two" > post2.md
git add post2.md
git commit -m "Add second post"
git push
```

```exercise
--- lang
git
--- title
Already have it
--- case
You already cloned `snake` last week, so cloning it again fails. Run the starter, then fix it: go into the folder and pull instead.
--- setup
@github kodelab/snake
git clone https://github.com/kodelab/snake.git
@teammate kodelab/snake speed.js "speed = 2" "Add speed"
--- prompt
You already cloned `snake` last week. The starter tries to clone it again, which fails. Run it, then fix it: go into the folder and pull instead.
--- starter
git clone https://github.com/kodelab/snake.git
--- tests
test("Your snake has the newest commit", () => expect(repo("~/snake").messages[0]).toBe("Add speed"));
test("You didn't clone again", () => check(!typed(/^git clone/), "Remove the clone line"));
--- hint
`cd snake`, then `git pull`.
--- solution
cd snake
git pull
```

```exercise
--- lang
git
--- title
Commit, then pull
--- case
You have a change in the staging area and want the newest work from GitHub. Commit it first with the message `Add to-do list`, then pull, then push.
--- setup
@github kodelab/notes
git clone https://github.com/kodelab/notes.git
cd notes
@teammate kodelab/notes ideas.txt "Robot pet" "Add ideas"
echo "Buy batteries" > todo.txt
git add todo.txt
--- prompt
You have a change in the box and want to pull. Commit it first, then pull, then push.
--- steps
1. Commit with the message `Add to-do list`.
2. Pull.
3. Push.
--- starter
# Type your commands below

--- tests
test("GitHub has your to-do list and your friend's ideas", () => check(github("kodelab/notes").files["todo.txt"] && github("kodelab/notes").files["ideas.txt"], "Commit, pull, push"));
--- hint
`git commit -m "Add to-do list"`, `git pull`, `git push`.
--- solution
git commit -m "Add to-do list"
git pull
git push
```

```exercise
--- lang
git
--- title
A conflict from GitHub
--- case
You and your friend both changed `name.txt`, so pulling will cause a conflict. You both agreed on **Team: Rockets**. Pull, write `Team: Rockets` into `name.txt`, add it and commit with the message `Merge team name`, then push.
--- setup
@github kodelab/team-name
git clone https://github.com/kodelab/team-name.git
cd team-name
@teammate kodelab/team-name name.txt "Team: Rockets" "Pick Rockets"
echo "Team: Comets" > name.txt
git add name.txt
git commit -m "Pick Comets"
--- prompt
You and your friend both changed `name.txt`. Pulling will cause a conflict. You both agree on **Team: Rockets**.
--- steps
1. Pull (you'll see the conflict).
2. Write `Team: Rockets` into `name.txt`, add it, and commit with the message `Merge team name`.
3. Push.
--- starter
# Type your commands below

--- tests
test("name.txt on GitHub says Team: Rockets", () => expect(github("kodelab/team-name").files["name.txt"]).toBe("Team: Rockets"));
test("The merge commit is on GitHub", () => expect(github("kodelab/team-name").messages[0]).toBe("Merge team name"));
--- hint
`git pull`, `echo "Team: Rockets" > name.txt`, `git add name.txt`, `git commit -m "Merge team name"`, `git push`.
--- solution
git pull
echo "Team: Rockets" > name.txt
git add name.txt
git commit -m "Merge team name"
git push
```

```exercise
--- lang
git
--- title
Challenge: two computers
--- case
You did homework on the school computer (`~/school/homework`), and now you're at home. In `~/home`, clone `https://github.com/sam/homework.git`. Go into it, make `maths.txt` holding `2 + 2 = 4`, commit it as `Add maths homework`, and push. Then go to the school copy (`cd ~/school/homework`) and pull, so it gets the maths homework too.
--- setup
@github sam/homework
mkdir school
mkdir home
cd school
git clone https://github.com/sam/homework.git
cd ~
--- prompt
You did some homework on the school computer (`~/school/homework`). Now you're at home and want to carry on.
--- steps
1. In `~/home`, clone `https://github.com/sam/homework.git`.
2. Go into it, make `maths.txt` holding `2 + 2 = 4`, add and commit it as `Add maths homework`, and push.
3. Go to the school copy (`cd ~/school/homework`) and pull, so it gets the maths homework too.
--- starter
# Type your commands below

--- tests
test("GitHub has the maths homework", () => expect(github("sam/homework").files["maths.txt"]).toBe("2 + 2 = 4"));
test("The school copy has it too", () => expect(read("~/school/homework/maths.txt")).toBe("2 + 2 = 4"));
--- hint
`cd home`, `git clone ...`, `cd homework`, echo/add/commit/push, then `cd ~/school/homework` and `git pull`.
--- solution
cd home
git clone https://github.com/sam/homework.git
cd homework
echo "2 + 2 = 4" > maths.txt
git add maths.txt
git commit -m "Add maths homework"
git push
cd ~/school/homework
git pull
```
