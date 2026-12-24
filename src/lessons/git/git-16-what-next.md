---
number: 16
title: What Next?
tagline: Your Git cheat sheet, good habits, and where to go from here.
status: full
minutes: 35
---

You made it! You can save your work with Git, try ideas on branches, share on GitHub, publish websites and work in a team. This last topic gathers it all in one place, with practice that uses everything.

## Your cheat sheet

| I want to… | Command |
| --- | --- |
| See what changed | `git status` |
| See exactly which lines changed | `git diff` (or `git diff --staged`) |
| Put changes in the box | `git add file` or `git add .` |
| Save a save point | `git commit -m "Add something"` |
| See the history | `git log --oneline` |
| Throw away a change | `git restore file` |
| Take a file out of the box | `git restore --staged file` |
| Undo a commit safely | `git revert id` |
| Start a new idea | `git switch -c branch-name` |
| Go to another branch | `git switch branch-name` |
| Bring a branch into this one | `git merge branch-name` |
| Get a project from GitHub | `git clone address` |
| Get the newest commits | `git pull` |
| Send my commits to GitHub | `git push` |
| Start a brand-new project | `git init`, then `git remote add origin address` |

Six of these you'll type every single day: **status, add, commit, log, pull, push**.

```quiz
--- kind
choice
--- question
Which three commands do you use the most?
--- right
`git add`, `git commit`, `git push`
--- wrong
`git init`, `git init`, `git init`
`cd`, `ls`, `pwd`
```

```quiz
--- kind
choice
--- question
Which command tells you what is going on right now?
--- right
`git status`
--- wrong
`git log --graph --all --decorate`
`git config`
```

## Your daily workflow

```git run
--- setup
@github sam/my-site
git clone https://github.com/sam/my-site.git
cd my-site
@teammate sam/my-site news.html "<h1>News</h1>" "Add news page"
--- commands
git pull
git switch -c add-contact
echo "<h1>Contact me</h1>" > contact.html
git status
git add .
git commit -m "Add contact page"
git switch main
git merge add-contact
git push
git branch -d add-contact
git log --oneline
```

1. **Pull** to start fresh.
2. **Branch** for your idea.
3. **Change → add → commit**, as often as you like.
4. **Merge** into main when it works.
5. **Push** to share (and update your website).

```quiz
--- kind
choice
--- question
Which is a good daily workflow?
--- right
Pull, make a branch, commit small changes, push, open a pull request
--- wrong
Write all day and commit once a month
Push without committing
```

```quiz
--- kind
choice
--- question
What should you do at the start of a work session?
--- right
`git pull`
--- wrong
`git init`
Delete old branches you still need
```

## Good habits

| Habit | Why |
| --- | --- |
| Commit **often**, in small steps | Easy to understand, easy to undo |
| Write **clear** messages: Add, Fix, Change… | Future you will understand the history |
| `git status` before `git add .` | No surprises in the box |
| **Pull** before you start, **push** when you finish | No rejected pushes, fewer conflicts |
| A **branch** for every new idea | main always works |
| `.gitignore` secrets on day one | They never reach GitHub |
| Read Git's error messages | They usually tell you the fix |

```try
--- lang
git
--- title
A day of work
--- setup
@github sam/diary
git clone https://github.com/sam/diary.git
cd diary
@teammate sam/diary monday.txt "Sunny" "Add Monday"
--- prompt
Follow the daily workflow, without a branch this time.
--- steps
1. Pull to start fresh.
2. Make `tuesday.txt` holding `Rainy`.
3. Check the status, add the file, and commit it as `Add Tuesday`.
4. Push.
--- starter
# Type your commands below

--- tests
test("You pulled first", () => expect(ran()[0]).toBe("git pull"));
test("You checked the status before adding", () => { const r = ran(); check(r.indexOf("git status") > -1 && r.indexOf("git status") < r.findIndex((c) => c.startsWith("git add")), "git status before git add"); });
test("GitHub has Monday and Tuesday", () => check(github("sam/diary").files["monday.txt"] && github("sam/diary").files["tuesday.txt"] === "Rainy", "Commit tuesday.txt and push"));
--- hint
`git pull`, `echo "Rainy" > tuesday.txt`, `git status`, `git add tuesday.txt`, `git commit -m "Add Tuesday"`, `git push`.
--- solution
git pull
echo "Rainy" > tuesday.txt
git status
git add tuesday.txt
git commit -m "Add Tuesday"
git push
```

```quiz
--- kind
choice
--- question
Which is a good habit?
--- right
Commit small changes often, with clear messages
--- wrong
One giant commit per project
Never write messages
```

## Git on your real computer

Everything you typed here works the same in a real terminal. A few things are different:

- You edit files in a **code editor** (like VS Code) instead of using `echo`.
- The first `git push` asks you to **sign in** to GitHub.
- **VS Code** has a **Source Control** panel (the branch icon on the left). It shows changed files, lets you stage them with **+**, and has a box for your commit message and a **Commit** button. Under the hood it runs the same Git commands. Knowing the commands helps you understand what the buttons do!

```quiz
--- kind
choice
--- question
Where can you use Git for real?
--- right
In a terminal or VS Code on your own computer
--- wrong
Only in this course
Only on phones
```

```quiz
--- kind
choice
--- question
What does VS Code's Source Control panel do?
--- right
Lets you add, commit and push by clicking
--- wrong
Writes your code for you
Deletes Git
```

## Where to go next

- **Use Git for every project** you build in the HTML, CSS and JavaScript courses. Publish them on GitHub Pages and you have a portfolio.
- **Learn Git Branching** (learngitbranching.js.org): a free, visual game about branches.
- **GitHub Skills** (skills.github.com): free hands-on courses inside GitHub.
- **Pro Git** (git-scm.com/book): the free official Git book, for when you want to go deeper.
- **Team up**: build a website with a friend, using branches and pull requests.

```quiz
--- kind
choice
--- question
What is a good next step after this course?
--- right
Use Git for every project you make
--- wrong
Never use Git again
Learn only by reading
```

```quiz
--- kind
choice
--- question
Where can you practise branching in a visual way?
--- right
Learn Git Branching (a free online game)
--- wrong
A calculator
Your email
```

## Common mistakes to remember

| If you see… | It usually means… | Do this |
| --- | --- | --- |
| `not a git repository` | You're in the wrong folder | `cd` into your project |
| `nothing added to commit` | You forgot `git add` | `git add file` |
| `has no upstream branch` | First push of this branch | `git push -u origin branch-name` |
| `rejected … fetch first` | GitHub has new commits | `git pull`, then `git push` |
| `CONFLICT` | Two changes to the same lines | Fix the file, `git add`, `git commit` |
| `would be overwritten` | Uncommitted changes in the way | Commit or restore first |

```quiz
--- kind
choice
--- question
Which is the most common Git mistake to avoid?
--- right
Committing passwords or secret keys
--- wrong
Writing a README
Pulling before you start
```

## What you learned in this course

- Git saves **commits** in a **repository**: add → commit, again and again.
- You can read history (`log`, `diff`, `show`) and undo mistakes (`restore`, `revert`).
- **Branches** let you try ideas; **merging** brings them back, conflicts and all.
- **GitHub** keeps your work online: `push`, `clone`, `pull`, and free websites with **Pages**.
- **Forks** and **pull requests** let you build things with other people.

Well done, Git explorer! 🎉

```exercise
--- lang
git
--- title
The daily six
--- case
Use all six everyday commands in one go: `git pull`; make `idea.txt` holding `Robot dog` and run `git status`; add it, commit it as `Add idea` and run `git log --oneline`; then `git push`.
--- setup
@github sam/notes
git clone https://github.com/sam/notes.git
cd notes
--- prompt
Use all six everyday commands in one go.
--- steps
1. `git pull`.
2. Make `idea.txt` holding `Robot dog`, then `git status`.
3. Add it, commit it as `Add idea`, then `git log --oneline`.
4. `git push`.
--- starter
# Type your commands below

--- tests
test("You used pull, status, add, commit, log and push", () => check(["git pull", "git status", "git add", "git commit", "git log", "git push"].every((c) => ran().some((r) => r.startsWith(c))), "Use all six commands"));
test("GitHub has idea.txt", () => expect(github("sam/notes").files["idea.txt"]).toBe("Robot dog"));
--- hint
Follow the steps in order.
--- solution
git pull
echo "Robot dog" > idea.txt
git status
git add idea.txt
git commit -m "Add idea"
git log --oneline
git push
```

```exercise
--- lang
git
--- title
Brand-new project
--- case
Start a comic project from nothing and put it on GitHub at `https://github.com/sam/comic.git`. Make a repository folder called `comic`, make `README.md` holding `# My Comic` and commit it as `Add README`, then connect to GitHub and push with `-u`.
--- setup
@github sam/comic empty
--- prompt
Start a project from nothing and put it on GitHub at `https://github.com/sam/comic.git`.
--- steps
1. Make a repository folder called `comic`.
2. Make `README.md` holding `# My Comic`. Add and commit it as `Add README`.
3. Connect to GitHub and push with `-u`.
--- starter
# Type your commands below

--- tests
test("GitHub has the README", () => expect(github("sam/comic").files["README.md"]).toBe("# My Comic"));
test("main tracks origin/main", () => expect(repo().upstream.main).toBe("origin/main"));
--- hint
`mkdir`, `cd`, `git init`, echo/add/commit, `git remote add origin ...`, `git push -u origin main`.
--- solution
mkdir comic
cd comic
git init
echo "# My Comic" > README.md
git add README.md
git commit -m "Add README"
git remote add origin https://github.com/sam/comic.git
git push -u origin main
```

```exercise
--- lang
git
--- title
Branch, merge, push
--- case
Add a hero on a branch, then bring it home. Make a branch `add-hero`, make `hero.txt` holding `Captain Pixel` and commit it as `Add hero`. Switch to main, merge `add-hero`, push, then delete the branch.
--- setup
@github sam/comic
git clone https://github.com/sam/comic.git
cd comic
--- steps
1. Make a branch `add-hero`.
2. Make `hero.txt` holding `Captain Pixel`. Add and commit it as `Add hero`.
3. Switch to main, merge `add-hero`, push, then delete the branch.
--- starter
# Type your commands below

--- tests
test("GitHub's main has hero.txt", () => expect(github("sam/comic").files["hero.txt"]).toBe("Captain Pixel"));
test("The add-hero branch is deleted", () => check(!repo().branches.includes("add-hero"), "git branch -d add-hero"));
--- hint
`git switch -c add-hero` … `git switch main`, `git merge add-hero`, `git push`, `git branch -d add-hero`.
--- solution
git switch -c add-hero
echo "Captain Pixel" > hero.txt
git add hero.txt
git commit -m "Add hero"
git switch main
git merge add-hero
git push
git branch -d add-hero
```

```exercise
--- lang
git
--- title
Oops, then fix
--- case
Two problems in the game: an unsaved mess in `game.js`, and a committed change to 300 lives that was a mistake. Throw away the unsaved change, revert the newest commit, then show `game.js`.
--- setup
mkdir game
cd game
git init
echo "lives = 3" > game.js
git add .
git commit -m "Add game"
echo "lives = 300" > game.js
git commit -am "Change lives"
echo "oops" > game.js
--- prompt
Two problems: an unsaved mess in `game.js`, and a committed change to 300 lives that was a mistake.
--- steps
1. Throw away the unsaved change.
2. Revert the newest commit.
3. Show `game.js`.
--- starter
# Type your commands below

--- tests
test("game.js says lives = 3", () => expect(read("game.js")).toBe("lives = 3"));
test("The newest commit is the revert", () => expect(repo().messages[0]).toBe('Revert "Change lives"'));
--- hint
`git restore game.js`, `git revert HEAD`, `cat game.js`.
--- solution
git restore game.js
git revert HEAD
cat game.js
```

```exercise
--- lang
git
--- title
Read the story
--- case
Read the project's story: show the short history, then show what the commit **Add styles** changed, using its id.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "h1 { color: red; }" > style.css
git add .
git commit -m "Add styles"
echo "<p>Hi</p>" >> index.html
git add .
git commit -m "Add greeting"
--- steps
1. Show the short history.
2. Show what the commit **Add styles** changed, using its id.
--- starter
git log --oneline

--- tests
test("You showed Add styles", () => { const id = repo().log.find((c) => c.message === "Add styles").id; check(ran().some((c) => c.startsWith("git show ") && c.length >= 13 && id.startsWith(c.slice(9))), "git show with the id of Add styles"); });
--- hint
Copy the id next to "Add styles".
--- solution
git log --oneline
git show 8e2e61b
```

```exercise
--- lang
git
--- title
Ignore and save
--- case
Keep secrets and logs out, then save. Make a `.gitignore` with `.env` and `*.log` on two lines, then add everything and commit as `Add app`.
--- setup
mkdir app
cd app
git init
echo "start()" > app.js
echo "password=1" > .env
echo "log" > run.log
--- steps
1. Make a `.gitignore` with `.env` and `*.log` on two lines.
2. Add everything and commit as `Add app`.
--- starter
# Type your commands below

--- tests
test("Only app.js and .gitignore are committed", () => expect(Object.keys(repo().committed).sort()).toEqual([".gitignore", "app.js"]));
--- hint
`>` then `>>` for the two lines, then `git add .` and commit.
--- solution
echo ".env" > .gitignore
echo "*.log" >> .gitignore
git add .
git commit -m "Add app"
```

```exercise
--- lang
git
--- title
Rejected!
--- case
Your push will be rejected, because GitHub has work you don't have yet. Fix the order of the commands so you get that work first, then push.
--- setup
@github sam/club
git clone https://github.com/sam/club.git
cd club
@teammate sam/club rules.txt "Be kind" "Add club rules"
echo "Meet on Fridays" > meetings.txt
git add .
git commit -m "Add meeting day"
--- prompt
Your push will be rejected. Fix the order of the commands.
--- starter
git push
--- tests
test("GitHub has both the rules and your meeting day", () => check(github("sam/club").files["rules.txt"] && github("sam/club").files["meetings.txt"], "Pull, then push"));
--- hint
Pull first, then push.
--- solution
git pull
git push
```

```exercise
--- lang
git
--- title
Fix the conflict
--- case
You and a friend both picked a club colour, so pulling will conflict. The club voted for **blue**. Pull, make `colour.txt` say `Club colour: blue`, commit it as `Merge club colour`, and push.
--- setup
@github sam/club
git clone https://github.com/sam/club.git
cd club
@teammate sam/club colour.txt "Club colour: blue" "Pick blue"
echo "Club colour: red" > colour.txt
git add .
git commit -m "Pick red"
--- prompt
You and a friend both picked a club colour. Pulling will conflict. The club voted for **blue**.
--- steps
1. Pull.
2. Make `colour.txt` say `Club colour: blue`, add it, and commit as `Merge club colour`.
3. Push.
--- starter
# Type your commands below

--- tests
test("GitHub's colour.txt says blue", () => expect(github("sam/club").files["colour.txt"]).toBe("Club colour: blue"));
test("The merge is on GitHub", () => expect(github("sam/club").messages[0]).toBe("Merge club colour"));
--- hint
pull → echo → add → commit → push.
--- solution
git pull
echo "Club colour: blue" > colour.txt
git add colour.txt
git commit -m "Merge club colour"
git push
```

```exercise
--- lang
git
--- title
Contribute to a friend's project
--- case
Your friend Alex has a project `alex/space-art`, and you forked it: your fork is `https://github.com/sam/space-art.git`. Clone your fork and go in, make a branch `add-moon`, make `moon.txt` holding `A full moon` and commit it as `Add moon drawing`, then push the branch to your fork.
--- setup
@github alex/space-art
@fork alex/space-art sam
--- prompt
Your friend Alex has a project `alex/space-art`. You forked it: your fork is `https://github.com/sam/space-art.git`.
--- steps
1. Clone your fork and go in.
2. Make a branch `add-moon`, make `moon.txt` holding `A full moon`, add and commit it as `Add moon drawing`.
3. Push the branch to your fork.
--- starter
# Type your commands below

--- tests
test("Your fork has add-moon with your commit", () => expect(github("sam/space-art").messagesOf("add-moon")[0]).toBe("Add moon drawing"));
--- hint
clone → cd → `git switch -c add-moon` → echo/add/commit → `git push origin add-moon`.
--- solution
git clone https://github.com/sam/space-art.git
cd space-art
git switch -c add-moon
echo "A full moon" > moon.txt
git add moon.txt
git commit -m "Add moon drawing"
git push origin add-moon
```

```exercise
--- lang
git
--- title
Final challenge: launch day
--- case
Launch day: build and publish a portfolio with everything you've learned. Make a repository folder `my-portfolio` with a `.gitignore` holding `*.log`, an `index.html` holding `<h1>My Portfolio</h1>` and a `README.md` holding `# My Portfolio`, and commit them as `Add portfolio`. Connect to `https://github.com/sam/my-portfolio.git` and push with `-u`. Make a branch `add-projects`, make `projects.html` holding `<h1>My projects</h1>` and commit it as `Add projects page`. Switch to main, merge `add-projects`, push, and delete the branch.
--- setup
@github sam/my-portfolio empty
@pages sam/my-portfolio
--- prompt
Build and publish a portfolio website using everything you've learned.
--- steps
1. Make a repository folder `my-portfolio` with a `.gitignore` holding `*.log`, an `index.html` holding `<h1>My Portfolio</h1>` and a `README.md` holding `# My Portfolio`. Add and commit them as `Add portfolio`.
2. Connect to `https://github.com/sam/my-portfolio.git` and push with `-u`.
3. Make a branch `add-projects`. Make `projects.html` holding `<h1>My projects</h1>`, add and commit it as `Add projects page`.
4. Switch to main, merge `add-projects`, push, and delete the branch.
--- starter
# Type your commands below

--- tests
test("GitHub has all four files", () => expect(Object.keys(github("sam/my-portfolio").files).sort()).toEqual([".gitignore", "README.md", "index.html", "projects.html"]));
test("GitHub's history is Add projects page, then Add portfolio", () => expect(github("sam/my-portfolio").messages).toEqual(["Add projects page", "Add portfolio"]));
test("The add-projects branch is deleted", () => check(!repo().branches.includes("add-projects"), "git branch -d add-projects"));
--- hint
Take it step by step: init and first commit, connect and push, branch and commit, switch, merge, push, delete.
--- solution
mkdir my-portfolio
cd my-portfolio
git init
echo "*.log" > .gitignore
echo "<h1>My Portfolio</h1>" > index.html
echo "# My Portfolio" > README.md
git add .
git commit -m "Add portfolio"
git remote add origin https://github.com/sam/my-portfolio.git
git push -u origin main
git switch -c add-projects
echo "<h1>My projects</h1>" > projects.html
git add projects.html
git commit -m "Add projects page"
git switch main
git merge add-projects
git push
git branch -d add-projects
```
