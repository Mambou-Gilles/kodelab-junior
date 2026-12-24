---
number: 11
title: What is GitHub?
tagline: A home for your code online, and a README to welcome visitors.
status: full
minutes: 30
---

So far, all your save points live on **your** computer. If your laptop breaks, they're gone. And nobody else can see your work. **GitHub** fixes both.

## Git vs GitHub

| | **Git** | **GitHub** |
| --- | --- | --- |
| What is it? | A program | A website (github.com) |
| Where does it run? | On your computer | On the internet |
| What does it do? | Saves the history of your project | Keeps a copy of your repositories online, so you can share them |
| Do you need the internet? | No | Yes |

You use them together: you make commits with **Git** on your computer, then send them to **GitHub** (that's `git push`, next topic). There are other websites like GitHub (GitLab and Bitbucket, for example), but GitHub is the most popular.

```quiz
--- kind
choice
--- question
What is the difference between Git and GitHub?
--- right
Git saves versions on your computer; GitHub stores repositories online
--- wrong
They are the same thing
GitHub is a text editor
```

```quiz
--- kind
choice
--- question
Can you use Git without GitHub?
--- right
Yes
--- wrong
No, never
Only on Mondays
```

## What GitHub gives you

| Feature | Why it's great |
| --- | --- |
| **Back-up** | Your code is safe even if your computer breaks |
| **Sharing** | Send a link and anyone can see your project |
| **Teamwork** | Friends can work on the same project and join their changes |
| **GitHub Pages** | Free hosting: turn a repository into a real website (Topic 14) |
| **Portfolio** | Your GitHub profile shows what you've built |

```quiz
--- kind
choice
--- question
Which is something GitHub gives you?
--- right
A backup of your code online, and a way to share it
--- wrong
A faster computer
A new programming language
```

```quiz
--- kind
choice
--- question
Which GitHub feature can put a website online for free?
--- right
GitHub Pages
--- wrong
GitHub Music
GitHub Photos
```

## Getting an account

> **Under 13?** GitHub's rules say you must be at least 13 to have an account. If you're younger, ask a parent, carer or teacher to help: they can make the account and work alongside you. Until then, you can keep learning with this pretend terminal.

When you (or a grown-up) sign up at github.com:

- Pick a **username** that isn't your full real name, like `sam-codes` or `pixel-robot`. It's public.
- Don't put your age, school, address or phone number on your profile.
- In **Settings → Emails**, tick **Keep my email addresses private**. GitHub then gives you a private address for your commits (remember Topic 2).

```quiz
--- kind
choice
--- question
What should learners under 13 do before using GitHub?
--- right
Work with a grown-up
--- wrong
Make an account alone
Use a fake age
```

```quiz
--- kind
choice
--- question
Which is a good username?
--- right
One that doesn't show your full name or address
--- wrong
Your home address
Your phone number
```

## A repository on GitHub

Every repository on GitHub has its own page, at an address like:

```
https://github.com/sam/my-site
```

That's `github.com`, then the **owner** (`sam`), then the **repository name** (`my-site`). On the page you'll see:

| Part of the page | What it shows |
| --- | --- |
| The file list | Every file and folder in the newest commit |
| **Commits** | The history, like `git log` |
| **README.md** | A welcome text shown under the file list |
| The green **Code** button | The address to copy when you want the repository on a computer |
| **Public** or **Private** | Public: anyone can see it. Private: only you and people you invite |

```quiz
--- kind
choice
--- question
What is a repository on GitHub?
--- right
A project, with all its files and history, online
--- wrong
A GitHub user
A website theme
```

```quiz
--- kind
choice
--- question
What is a public repository?
--- right
One anyone can see
--- wrong
One only you can see
One that is deleted
```

## README.md: the front page of your project

When people open your repository, the first thing they read is `README.md`. It says what the project is and how to use it. The `.md` means it's written in **Markdown**, a simple way to format text:

| You type | You get |
| --- | --- |
| `# Space Game` | A big heading |
| `## How to play` | A smaller heading |
| `- Use the arrow keys` | A bullet point |
| `**fast**` | **bold** text |

```git run
--- setup
mkdir space-game
cd space-game
git init
echo "let ship;" > game.js
git add .
git commit -m "Add game"
--- commands
echo "# Space Game" > README.md
echo "Fly your ship and dodge the asteroids!" >> README.md
echo "## How to play" >> README.md
echo "- Use the arrow keys to move" >> README.md
cat README.md
git add README.md
git commit -m "Add README"
```

```try
--- lang
git
--- title
Write a README
--- setup
mkdir quiz-app
cd quiz-app
git init
echo "<h1>Quiz</h1>" > index.html
git add .
git commit -m "Add quiz page"
--- prompt
Your `quiz-app` needs a front page.
--- steps
1. Make `README.md` with the heading `# Quiz App` on the first line.
2. Add a second line that says what the app does, for example `A fun quiz about animals.`
3. Add and commit it with the message `Add README`.
--- starter
# Type your commands below

--- tests
test("README.md starts with the heading # Quiz App", () => expect((repo().committed["README.md"] || "").split("\n")[0]).toBe("# Quiz App"));
test("README.md has a second line describing the app", () => check(((repo().committed["README.md"] || "").split("\n")[1] || "").trim().length > 5, "Add a line with >> that says what the app does"));
test("The newest commit is Add README", () => expect(repo().messages[0]).toBe("Add README"));
--- hint
`echo "# Quiz App" > README.md`, then `echo "A fun quiz about animals." >> README.md`, then add and commit.
--- solution
echo "# Quiz App" > README.md
echo "A fun quiz about animals." >> README.md
git add README.md
git commit -m "Add README"
```

```quiz
--- kind
choice
--- question
What is `README.md` for?
--- right
The front page of your project: what it is and how to use it
--- wrong
Secret notes for you only
A list of passwords
```

## Your repository knows where GitHub is

When a repository on your computer is connected to GitHub, it remembers GitHub's address under a short name, usually **origin**. `git remote -v` shows it:

```git run
--- setup
@github sam/my-site
git clone https://github.com/sam/my-site.git
cd my-site
--- commands
git remote -v
ls
```

(`fetch` is for getting changes from GitHub, `push` for sending them. Usually it's the same address.) You'll connect your own repository in the next topic.

```try
--- lang
git
--- title
Where does it live online?
--- setup
@github kodelab/weather-app
git clone https://github.com/kodelab/weather-app.git
cd weather-app
--- prompt
You're inside `weather-app`, which is connected to GitHub.
--- steps
1. Show the GitHub address with `git remote -v`.
2. Show the README with `cat`.
--- starter
# Type your commands below

--- tests
test("You showed the remote address", () => check(typed("git remote -v"), "Type: git remote -v"));
test("You showed the README", () => check(typed("cat README.md"), "Type: cat README.md"));
--- hint
`git remote -v`, then `cat README.md`.
--- solution
git remote -v
cat README.md
```

```quiz
--- kind
choice
--- question
What is `origin` usually?
--- right
The name for your repository's address on GitHub
--- wrong
Your first commit
The main branch
```

## Staying safe on GitHub

Public repositories can be seen by **anyone in the world**. Before you share:

- No passwords, keys or secret files (use `.gitignore`, Topic 8).
- No personal details: your full name, address, school, phone number or photos of yourself.
- Be kind in comments and messages, like you would in class.
- If someone is unkind or something feels wrong, tell a grown-up you trust.

```quiz
--- kind
choice
--- question
What should you never put in a public repository?
--- right
Passwords, keys or private information
--- wrong
Your HTML
A README
```

```quiz
--- kind
choice
--- question
Someone you don't know asks for your password on GitHub. What do you do?
--- right
Never share it, and tell a grown-up
--- wrong
Send it
Post it publicly
```

## Common mistakes

| Mistake | Why it's a problem | Better |
| --- | --- | --- |
| Thinking Git and GitHub are the same | Confusing when something goes wrong | Git = program, GitHub = website |
| Username with your full name | It's public | A fun nickname |
| No README | Visitors don't know what your project is | Always add a short README.md |
| Secrets in a public repo | Anyone can read them | `.gitignore` them before your first commit |

```quiz
--- kind
choice
--- question
Which is a mistake?
--- right
Thinking GitHub saves your work automatically, without pushing
--- wrong
Writing a README
Committing often
```

## What you learned

- **Git** is the program on your computer; **GitHub** is the website that keeps your repositories online.
- GitHub gives you back-ups, sharing, teamwork and free websites.
- You must be 13+ for an account; younger learners work with a grown-up.
- `README.md` is your project's front page, written in Markdown.
- `git remote -v` shows the GitHub address a repository is connected to.

Next: sending your commits to GitHub with `git push`.

```exercise
--- lang
git
--- title
A one-line README
--- case
Every project on GitHub needs a README. Make `README.md` holding `# My Pets`.
--- setup
mkdir pets
cd pets
git init
--- steps
1. Make `README.md` holding `# My Pets`.
--- starter
# Type your command below

--- tests
test("README.md holds # My Pets", () => expect(read("README.md")).toBe("# My Pets"));
--- hint
Put the text in quotes: `echo "# My Pets" > README.md`
--- solution
echo "# My Pets" > README.md
```

```exercise
--- lang
git
--- title
Add a description
--- case
Tell visitors what the project is: add a second line to `README.md`, `Photos and facts about my pets.`
--- setup
mkdir pets
cd pets
git init
echo "# My Pets" > README.md
--- steps
1. Add a second line to `README.md`: `Photos and facts about my pets.`
--- starter
# Type your command below

--- tests
test("README.md has the heading and the description", () => expect(read("README.md")).toBe("# My Pets\nPhotos and facts about my pets."));
--- hint
Use `>>` to add a line.
--- solution
echo "Photos and facts about my pets." >> README.md
```

```exercise
--- lang
git
--- title
Save the README
--- case
Save the README: add `README.md` and commit it with the message `Add README`.
--- setup
mkdir pets
cd pets
git init
echo "# My Pets" > README.md
--- steps
1. Add `README.md` and commit it with the message `Add README`.
--- starter
# Type your commands below

--- tests
test("README.md is committed", () => expect(repo().committed["README.md"]).toBe("# My Pets"));
test("The commit is Add README", () => expect(repo().messages[0]).toBe("Add README"));
--- hint
`git add README.md`, `git commit -m "Add README"`.
--- solution
git add README.md
git commit -m "Add README"
```

```exercise
--- lang
git
--- title
A smaller heading and a list
--- case
Add a "How to play" section to the game's README: the line `## How to play`, then the list items `- Eat the apples` and `- Don't hit the walls`.
--- setup
mkdir game
cd game
git init
echo "# Snake" > README.md
--- prompt
Add a "How to play" section to the README.
--- steps
1. Add the line `## How to play`.
2. Add the line `- Eat the apples`.
3. Add the line `- Don't hit the walls`.
--- starter
# Type your commands below

--- tests
test("README.md has the heading, the section and two bullets", () => expect(read("README.md")).toBe("# Snake\n## How to play\n- Eat the apples\n- Don't hit the walls"));
--- hint
Three `>>` lines. The apostrophe in `Don't` is fine inside double quotes.
--- solution
echo "## How to play" >> README.md
echo "- Eat the apples" >> README.md
echo "- Don't hit the walls" >> README.md
```

```exercise
--- lang
git
--- title
Show the remote
--- case
This repository is connected to GitHub. Show the GitHub address it's connected to.
--- setup
@github sam/drawing-app
git clone https://github.com/sam/drawing-app.git
cd drawing-app
--- steps
1. Show the GitHub address this repository is connected to.
--- starter
# Type your command below

--- tests
test("You used git remote -v", () => check(typed("git remote -v"), "Type: git remote -v"));
--- hint
`git remote -v`
--- solution
git remote -v
```

```exercise
--- lang
git
--- title
What's in it?
--- case
You're inside a repository that came from GitHub. List the files, show the README, then show the history in short form.
--- setup
@github kodelab/recipes
git clone https://github.com/kodelab/recipes.git
cd recipes
--- prompt
You're inside a repository that came from GitHub.
--- steps
1. List the files.
2. Show the README.
3. Show the history in short form.
--- starter
# Type your commands below

--- tests
test("You listed the files", () => check(typed(/^ls/), "Use ls"));
test("You showed the README", () => check(typed("cat README.md"), "Use cat README.md"));
test("You showed the history", () => check(typed("git log --oneline"), "Use git log --oneline"));
--- hint
`ls`, `cat README.md`, `git log --oneline`.
--- solution
ls
cat README.md
git log --oneline
```

```exercise
--- lang
git
--- title
Keep secrets out
--- case
This chat bot will go on GitHub, where anyone can see it, so the secret `.env` file must stay out. Make a `.gitignore` holding `.env`, then add everything and commit with the message `Add chat bot`.
--- setup
mkdir chat-bot
cd chat-bot
git init
echo "# Chat Bot" > README.md
echo "reply('hi')" > bot.js
echo "TOKEN=abc123" > .env
--- prompt
This project will go on GitHub, where anyone can see it. Make sure the secret `.env` file never gets there.
--- steps
1. Make a `.gitignore` holding `.env`.
2. Add everything and commit with the message `Add chat bot`.
--- starter
# Type your commands below

--- tests
test(".env was not committed", () => check(repo().committed[".env"] === undefined, "Make the .gitignore first"));
test("README.md, bot.js and .gitignore were committed", () => expect(Object.keys(repo().committed).sort()).toEqual([".gitignore", "README.md", "bot.js"]));
--- hint
`echo ".env" > .gitignore`, `git add .`, `git commit -m "Add chat bot"`.
--- solution
echo ".env" > .gitignore
git add .
git commit -m "Add chat bot"
```

```exercise
--- lang
git
--- title
Fix the README heading
--- case
This README has `#My Art`, which shows as plain text, because a Markdown heading needs a space after the `#`. Replace `README.md` with `# My Art`, and commit the fix with a message that starts with **Fix**.
--- setup
mkdir art
cd art
git init
echo "#My Art" > README.md
git add .
git commit -m "Add README"
--- prompt
In Markdown, a heading needs a **space** after the `#`. This README has `#My Art`, which shows as plain text.
--- steps
1. Replace `README.md` with `# My Art`.
2. Commit the fix with a message that starts with **Fix**.
--- starter
# Type your commands below

--- tests
test("README.md says # My Art", () => expect(repo().committed["README.md"]).toBe("# My Art"));
test("The message starts with Fix", () => check(/^Fix /.test(repo().messages[0]), "For example: Fix README heading"));
--- hint
`echo "# My Art" > README.md`, then `git commit -am "Fix README heading"`.
--- solution
echo "# My Art" > README.md
git commit -am "Fix README heading"
```

```exercise
--- lang
git
--- title
Bold words
--- case
In Markdown, `**word**` makes a word bold. Add the line `We play **loud** music.` to the README, then show the README.
--- setup
mkdir band
cd band
git init
echo "# The Robots" > README.md
--- prompt
In Markdown, `**word**` makes a word bold.
--- steps
1. Add the line `We play **loud** music.` to the README.
2. Show the README.
--- starter
# Type your commands below

--- tests
test("The README has the bold line", () => expect(read("README.md")).toBe("# The Robots\nWe play **loud** music."));
test("You showed the README", () => check(typed("cat README.md"), "Finish with cat README.md"));
--- hint
`echo "We play **loud** music." >> README.md`
--- solution
echo "We play **loud** music." >> README.md
cat README.md
```

```exercise
--- lang
git
--- title
Challenge: ready for GitHub
--- case
Get the drawing app ready to share on GitHub. Make `README.md` with three lines: `# Drawing App`, `Draw with your mouse.` and `## How to use`. Make `.gitignore` holding `*.log`. Add everything and commit with the message `Add drawing app`, then show the history in short form.
--- setup
mkdir drawing-app
cd drawing-app
git init
echo "<canvas></canvas>" > index.html
echo "draw()" > app.js
echo "error" > debug.log
--- prompt
Get this project ready to share: a good README and no junk.
--- steps
1. Make `README.md` with three lines: `# Drawing App`, `Draw with your mouse.`, `## How to use`.
2. Make `.gitignore` holding `*.log`.
3. Add everything and commit with the message `Add drawing app`.
4. Show the history in short form.
--- starter
# Type your commands below

--- tests
test("README.md has the three lines", () => expect(repo().committed["README.md"]).toBe("# Drawing App\nDraw with your mouse.\n## How to use"));
test("debug.log was not committed", () => check(repo().committed["debug.log"] === undefined, "Ignore *.log before adding"));
test("Everything else was committed as Add drawing app", () => check(repo().messages[0] === "Add drawing app" && ["index.html", "app.js", ".gitignore"].every((f) => repo().committed[f] !== undefined), "git add . and commit"));
test("You showed the history", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
`>` for the first README line, `>>` for the others. Then the `.gitignore`, `git add .`, commit, log.
--- solution
echo "# Drawing App" > README.md
echo "Draw with your mouse." >> README.md
echo "## How to use" >> README.md
echo "*.log" > .gitignore
git add .
git commit -m "Add drawing app"
git log --oneline
```
