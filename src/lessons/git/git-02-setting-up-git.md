---
number: 2
title: Setting Up Git
tagline: Install Git, open a terminal, and tell Git who you are.
status: full
minutes: 30
---

Before you can make save points, Git needs to be on your computer, and it needs to know your name. You only do this **once** per computer.

## Install Git

Git is free. Get it from **git-scm.com**, the official Git website.

| Your computer | How to get Git |
| --- | --- |
| **Windows** | Download "Git for Windows" from git-scm.com and click through the installer. The normal choices are fine. It also gives you **Git Bash**, a terminal for Git. |
| **Mac** | Open the **Terminal** app and type `git --version`. If Git isn't there, the Mac offers to install it for you. |
| **Linux** | Git is often already there. If not, use your software centre or package manager. |
| **Chromebook or tablet** | You can keep using this site's pretend terminal, and use GitHub in the browser later. |

> **Ask first.** Installing programs on a family or school computer? Check with a grown-up or your teacher.

```quiz
--- kind
choice
--- question
How can you check that Git is installed?
--- right
Type `git --version` in the terminal
--- wrong
Look for it in your photos
Restart the computer
```

```quiz
--- kind
choice
--- question
Do you need to pay for Git?
--- right
No, it's free
--- wrong
Yes, every month
Only for big projects
```

## Open a terminal

| Where | How |
| --- | --- |
| **Windows** | Open **Git Bash** from the Start menu. |
| **Mac** | Open **Terminal** (search for it with Cmd + Space). |
| **VS Code** (any computer) | Choose **Terminal → New Terminal**. A terminal opens at the bottom, already in your project folder. |

To make sure Git is installed, type:

```git run
git --version
```

If you see `git version` and some numbers, Git is ready. If you see `command not found`, Git isn't installed yet (or the terminal was open before you installed it: close it and open a new one).

```quiz
--- kind
choice
--- question
On Windows, which app gives you a terminal with Git?
--- right
Git Bash (or the terminal in VS Code)
--- wrong
Paint
Calculator
```

```quiz
--- kind
choice
--- question
Where else can you open a terminal while coding?
--- right
Inside VS Code
--- wrong
Inside a web page
In a picture
```

## Tell Git your name

Every commit records **who** made it. So Git needs your name and an email address. You set them with `git config`:

```git run
--- setup
@noconfig
--- commands
git config --global user.name "Sam"
git config --global user.email "sam@example.com"
git config user.name
git config user.email
```

- `--global` means "use this for every project on this computer".
- Put the name in quotes `" "` if it has a space, like `"Sam Lee"`.
- Typing `git config user.name` with no value **shows** the name Git has saved.

> **Keep your email private.** When you share code on GitHub, the email in your commits can be seen by others. Don't use your real email unless a grown-up says it's OK. GitHub can give you a private address that looks like `12345+sam@users.noreply.github.com` (in GitHub's settings, under **Emails**). In this course we use pretend addresses like `sam@example.com`.

```try
--- lang
git
--- title
Introduce yourself to Git
--- prompt
This terminal's Git doesn't know who you are yet.
--- steps
1. Set your name with `git config --global user.name "..."`. Use your first name or a nickname.
2. Set an email with `git config --global user.email "..."`. Use a pretend one, like `robot@example.com`.
--- setup
@noconfig
--- starter
# Type your commands below

--- tests
test("Git knows your name", () => check(config("user.name"), "Set it with: git config --global user.name \"Your Name\""));
test("Git knows an email address", () => check((config("user.email") || "").includes("@"), "Set it with: git config --global user.email \"robot@example.com\""));
--- hint
Two commands that start the same way: `git config --global user.name "Zara"` and `git config --global user.email "zara@example.com"`.
--- solution
git config --global user.name "Zara"
git config --global user.email "zara@example.com"
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
git config --global user.___ "Sam Smith"
--- right
`name`
--- wrong
`me`
`id`
```

## Check your settings

`git config --list` shows everything Git has saved. It's a good way to check for typos.

```git run
--- setup
@noconfig
--- commands
git config --global user.name "Sam Lee"
git config --global user.email "sam@example.com"
git config --list
```

Made a typo? Just run the same command again with the right value. The new value replaces the old one.

```try
--- lang
git
--- title
Fix a typo in your name
--- prompt
Someone set the name to `Smo` by mistake.
--- steps
1. Show the saved name with `git config user.name`.
2. Change it to `Sam`.
3. Show all your settings with `git config --list`.
--- setup
@noconfig
git config --global user.name "Smo"
git config --global user.email "sam@example.com"
--- starter
# Type your commands below

--- tests
test("The name is now Sam", () => expect(config("user.name")).toBe("Sam"));
test("You looked at the name first", () => check(typed("git config user.name"), "Start with: git config user.name"));
test("You listed all your settings", () => check(typed(/^git config (--global )?(--list|-l)$/), "End with: git config --list"));
--- hint
Setting the name again replaces the old one: `git config --global user.name "Sam"`.
--- solution
git config user.name
git config --global user.name "Sam"
git config --list
```

```quiz
--- kind
choice
--- question
Which command shows the name Git is using?
--- right
`git config user.name`
--- wrong
`git name`
`git whoami`
```

## What happens if you forget?

If Git doesn't know who you are, it refuses to make a commit. It shows a message like this one, which also tells you how to fix it:

```
*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"
```

```quiz
--- kind
choice
--- question
You haven't told Git your name. What happens when you commit?
--- right
Git asks you to set your name and email first
--- wrong
It commits with no name
It deletes the file
```

```quiz
--- kind
choice
--- question
Why does Git need your name and email?
--- right
To label each commit with who made it
--- wrong
To send you adverts
To log in to the internet
```

## Common mistakes

| Mistake | What goes wrong | Fix |
| --- | --- | --- |
| `git config --global user.name Sam Lee` (no quotes) | Only part of the name may be saved | Use quotes: `"Sam Lee"` |
| `git config --global username "Sam"` | Git says the key has no section | It's `user.name`, with a dot |
| One dash: `-global` | Git doesn't understand it | Two dashes: `--global` |
| Real email on a public project | Strangers can see it | Use a private or pretend address |

```quiz
--- kind
choice
--- question
What does `--global` do in `git config --global`?
--- right
Uses the setting for all your projects on this computer
--- wrong
Shares your name with the whole world
Makes Git faster
```

## What you learned

- Get Git free from **git-scm.com**, then check it with `git --version`.
- Open a terminal: Git Bash, Terminal, or the one inside VS Code.
- Tell Git who you are, once per computer: `git config --global user.name` and `user.email`.
- See your settings with `git config --list`. Keep your email private.

Next, you'll make your first repository.

```exercise
--- lang
git
--- title
Is Git installed?
--- case
You're on a new computer and want to use Git. Check that Git is installed by asking for its version.
--- steps
1. Check that Git is installed by asking for its version.
--- starter
# Type your command below

--- tests
test("You checked the Git version", () => check(typed("git --version"), "Type: git --version"));
--- hint
`git --version`
--- solution
git --version
```

```exercise
--- lang
git
--- title
Set your name
--- case
Git signs every save point with your name. Set your name to `Mia` for every project on this computer.
--- steps
1. Set your name to `Mia` for every project on this computer.
--- setup
@noconfig
--- starter
# Type your command below

--- tests
test("The name is Mia", () => expect(config("user.name")).toBe("Mia"));
test("You used --global", () => check(typed(/--global user\.name/), "Add --global after git config"));
--- hint
`git config --global user.name "Mia"`
--- solution
git config --global user.name "Mia"
```

```exercise
--- lang
git
--- title
Set your email
--- case
Git also needs an email for your save points. Set it to `mia@example.com` for every project.
--- steps
1. Set your email to `mia@example.com` for every project.
--- setup
@noconfig
git config --global user.name "Mia"
--- starter
# Type your command below

--- tests
test("The email is mia@example.com", () => expect(config("user.email")).toBe("mia@example.com"));
--- hint
Like the name, but with `user.email`.
--- solution
git config --global user.email "mia@example.com"
```

```exercise
--- lang
git
--- title
A name with a space
--- case
Leo's name has a space in it. Set the name to `Leo Diaz` (first name and last name) so Git keeps both words.
--- steps
1. Set your name to `Leo Diaz` (first name and last name).
--- setup
@noconfig
--- starter
# Type your command below

--- tests
test("The name is Leo Diaz", () => expect(config("user.name")).toBe("Leo Diaz"));
test("You used quotes around the name", () => check(typed(/"Leo Diaz"/), "Put the name in quotes: \"Leo Diaz\""));
--- hint
Names with a space need quotes around them.
--- solution
git config --global user.name "Leo Diaz"
```

```exercise
--- lang
git
--- title
What name is saved?
--- case
Git already knows a name on this computer, but you're not sure whose. Show the saved name.
--- prompt
Git already knows a name on this computer. Find out what it is.
--- setup
git config --global user.name "Captain Code"
--- steps
1. Show the saved name.
--- starter
# Type your command below

--- tests
test("You showed the saved name", () => check(typed(/^git config (--global )?user\.name$/), "Type git config user.name with no value after it"));
--- hint
`git config user.name` with nothing after it shows the value.
--- solution
git config user.name
```

```exercise
--- lang
git
--- title
Fix the broken setup
--- case
Ava tried to set up Git, but her two commands have mistakes: one flag is missing a dash and one setting has the wrong name. Run them, read the errors, and fix them so Git knows the name `Ava` and the email `ava@example.com`.
--- prompt
These commands have mistakes. Run them, read the errors, and fix them.
--- setup
@noconfig
--- starter
git config -global user.name "Ava"
git config --global username "ava@example.com"
--- tests
test("The name is Ava", () => expect(config("user.name")).toBe("Ava"));
test("The email is ava@example.com", () => expect(config("user.email")).toBe("ava@example.com"));
--- hint
Two dashes before global. And the second line should set `user.email`.
--- solution
git config --global user.name "Ava"
git config --global user.email "ava@example.com"
```

```exercise
--- lang
git
--- title
Check everything
--- case
Set up Git for Kai: the name is `Kai` and the email is `kai@example.com`. Then list all the settings to check them.
--- steps
1. Set your name to `Kai`.
2. Set your email to `kai@example.com`.
3. List all the settings to check them.
--- setup
@noconfig
--- starter
# Type your commands below

--- tests
test("The name is Kai", () => expect(config("user.name")).toBe("Kai"));
test("The email is kai@example.com", () => expect(config("user.email")).toBe("kai@example.com"));
test("You listed the settings", () => check(typed(/^git config (--global )?(--list|-l)$/), "Finish with: git config --list"));
--- hint
Two `git config --global` commands, then `git config --list`.
--- solution
git config --global user.name "Kai"
git config --global user.email "kai@example.com"
git config --list
```

```exercise
--- lang
git
--- title
Change your email
--- case
Noor used her real email by mistake, and it will be public on GitHub. Change the email to `noor@users.noreply.github.com`, then show the email to check it.
--- prompt
You used your real email by mistake. Swap it for a private one.
--- setup
@noconfig
git config --global user.name "Noor"
git config --global user.email "noor.real.name@mail.com"
--- steps
1. Change the email to `noor@users.noreply.github.com`.
2. Show the email to check it.
--- starter
# Type your commands below

--- tests
test("The email is the private one", () => expect(config("user.email")).toBe("noor@users.noreply.github.com"));
test("You showed the email to check it", () => check(typed(/^git config (--global )?user\.email$/), "Finish with: git config user.email"));
--- hint
Set it again with the new address, then `git config user.email`.
--- solution
git config --global user.email "noor@users.noreply.github.com"
git config user.email
```

```exercise
--- lang
git
--- title
Who are you, Git?
--- case
Git refuses to make the to-do list commit because it doesn't know who you are. Tell Git your name and email, then make the commit `Add to-do list` again.
--- prompt
Git refuses to make a commit because it doesn't know you. Fix that, then try the commit again.
--- setup
@noconfig
mkdir notes
cd notes
git init
echo "Remember: practise every day" > todo.txt
git add todo.txt
--- starter
git commit -m "Add to-do list"
--- tests
test("Git knows a name and an email", () => check(config("user.name") && (config("user.email") || "").includes("@"), "Set user.name and user.email first"));
test("The commit was made", () => expect(repo().messages[0]).toBe("Add to-do list"));
--- hint
Put the two `git config --global` commands **before** the commit line.
--- solution
git config --global user.name "Sam"
git config --global user.email "sam@example.com"
git commit -m "Add to-do list"
```

```exercise
--- lang
git
--- title
Challenge: a fresh computer
--- case
You just got a new computer. Get Git ready from start to finish: check that Git is installed, set your name to `Robo Kid` and your email to `robo@example.com`, then show the saved name and then the saved email.
--- prompt
You just got a new computer. Get Git ready from start to finish.
--- steps
1. Check that Git is installed.
2. Set your name to `Robo Kid` and your email to `robo@example.com`.
3. Show the saved name, then the saved email.
--- setup
@noconfig
--- starter
# Type your commands below

--- tests
test("You checked the version first", () => expect(ran()[0]).toBe("git --version"));
test("Name and email are set", () => check(config("user.name") === "Robo Kid" && config("user.email") === "robo@example.com", "Check the spelling of the name and email"));
test("You showed the name and the email", () => check(typed(/^git config (--global )?user\.name$/) && typed(/^git config (--global )?user\.email$/), "Show each one with git config user.name and git config user.email"));
--- hint
Five lines: version, two settings, then two checks.
--- solution
git --version
git config --global user.name "Robo Kid"
git config --global user.email "robo@example.com"
git config user.name
git config user.email
```
