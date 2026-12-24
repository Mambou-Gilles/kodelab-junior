---
number: 5
title: Good Commit Messages
tagline: Tell future you what changed!
status: full
minutes: 15
---

A commit message is a little note for **future you**.

## Short and clear

| Bad | Good |
| --- | --- |
| `stuff` | `Fix broken menu link` |
| `update` | `Add contact form` |
| `asdf` | `Change title colour` |

One short line. Say **what** changed.

```quiz
--- kind
choice
--- question
Which is the best message?
--- right
`Add a photo of my cat`
--- wrong
`stuff`
`asdf`
```

```quiz
--- kind
choice
--- question
Why write good messages?
--- right
So you can find your changes later
--- wrong
Git likes long messages
It makes code faster
```

## Start with a verb

| Verb | When |
| --- | --- |
| **Add** | something new |
| **Fix** | a mistake |
| **Change** | how something looks or works |
| **Remove** | you deleted something |

Capital letter first. No full stop at the end.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Helo</h1>" > index.html
git add .
git commit -m "Add home page"
--- commands
echo "<h1>Hello</h1>" > index.html
git add .
git commit -m "Fix typo in heading"
git log --oneline
```

```try
--- lang
git
--- title
An Add message
--- setup
mkdir site
cd site
git init
echo "<form></form>" > contact.html
git add .
--- steps
1. Commit with a message that starts with **Add** and says **contact**.
--- starter
# Type below

--- tests
test("The message starts with Add", () => check(/^Add /.test(repo().messages[0] || ""), "Start with Add"));
test("It mentions contact", () => check(/contact/i.test(repo().messages[0] || ""), "Say what you added"));
--- hint
`git commit -m "Add contact page"`
--- solution
git commit -m "Add contact page"
```

```try
--- lang
git
--- title
A Fix message
--- setup
mkdir site
cd site
git init
echo "<p>Welcom</p>" > index.html
git add .
git commit -m "Add welcome"
echo "<p>Welcome</p>" > index.html
git add .
--- steps
1. Commit with a message that starts with **Fix**.
--- starter
# Type below

--- tests
test("The message starts with Fix", () => check(/^Fix /.test(repo().messages[0]), "Start with Fix"));
--- hint
`git commit -m "Fix typo in welcome"`
--- solution
git commit -m "Fix typo in welcome"
```

```quiz
--- kind
choice
--- question
Which message starts with a doing word?
--- right
`Fix the red button`
--- wrong
`Red button`
`The button`
```

## One thing at a time

If your message needs **"and"**, make two commits!

```try
--- lang
git
--- title
Two commits
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "body { }" > style.css
--- steps
1. `git add index.html` and commit as `Add home page`
2. `git add style.css` and commit as `Add styles`
--- starter
# Type below

--- tests
test("You made two commits", () => expect(repo().messages).toEqual(["Add styles", "Add home page"]));
--- hint
Add one file, commit. Then the other.
--- solution
git add index.html
git commit -m "Add home page"
git add style.css
git commit -m "Add styles"
```

```quiz
--- kind
choice
--- question
Why make one change per commit?
--- right
It's easy to understand and to undo
--- wrong
Git can only save one thing ever
It's more fun to type
```

## What you learned

- One short line, starting with a verb: **Add, Fix, Change, Remove**.
- One idea per commit.

```exercise
--- lang
git
--- title
Remove
--- case
You deleted a page, and it's in the box. Commit with a message that starts with **Remove**.
--- setup
mkdir site
cd site
git init
echo "old" > news.html
git add .
git commit -m "Add news"
rm news.html
git add .
--- steps
1. Commit with a message that starts with **Remove**.
--- starter
# Type below

--- tests
test("The message starts with Remove", () => check(/^Remove /.test(repo().messages[0]), "Start with Remove"));
--- hint
`git commit -m "Remove news page"`
--- solution
git commit -m "Remove news page"
```

```exercise
--- lang
git
--- title
Change
--- case
You changed a colour, and it's in the box. Commit with a message that starts with **Change**.
--- setup
mkdir site
cd site
git init
echo "h1 { color: red; }" > style.css
git add .
git commit -m "Add styles"
echo "h1 { color: blue; }" > style.css
git add .
--- steps
1. Commit with a message that starts with **Change**.
--- starter
# Type below

--- tests
test("The message starts with Change", () => check(/^Change /.test(repo().messages[0]), "Start with Change"));
--- hint
`git commit -m "Change heading to blue"`
--- solution
git commit -m "Change heading to blue"
```

```exercise
--- lang
git
--- title
Not stuff!
--- case
`stuff` tells nobody anything. Change the message to say what it is: `Add lives`.
--- setup
mkdir game
cd game
git init
echo "lives = 5" > game.js
git add .
--- prompt
Change the message to say what it is: `Add lives`.
--- starter
git commit -m "stuff"
--- tests
test("The message is Add lives", () => expect(repo().messages[0]).toBe("Add lives"));
--- hint
`git commit -m "Add lives"`
--- solution
git commit -m "Add lives"
```

```exercise
--- lang
git
--- title
Capital letter
--- case
Good messages start with a capital letter and have no full stop. Fix this one.
--- setup
mkdir site
cd site
git init
echo "<img>" > gallery.html
git add .
--- prompt
Fix it: capital letter, no full stop.
--- starter
git commit -m "add gallery."
--- tests
test("The message is Add gallery", () => expect(repo().messages[0]).toBe("Add gallery"));
--- hint
`git commit -m "Add gallery"`
--- solution
git commit -m "Add gallery"
```

```exercise
--- lang
git
--- title
Too long
--- case
This message is way too long. Make it short: `Add footer`.
--- setup
mkdir site
cd site
git init
echo "<footer>Bye</footer>" > index.html
git add .
--- prompt
Make the message short: `Add footer`.
--- starter
git commit -m "I added a footer at the bottom of my page today"
--- tests
test("The message is Add footer", () => expect(repo().messages[0]).toBe("Add footer"));
--- hint
`git commit -m "Add footer"`
--- solution
git commit -m "Add footer"
```

```exercise
--- lang
git
--- title
See the history
--- case
Read the project's story: show the history, one line per save.
--- setup
mkdir site
cd site
git init
echo "a" > a.txt
git add .
git commit -m "Add notes"
--- steps
1. Type `git log --oneline`.
--- starter
# Type below

--- tests
test("You typed git log --oneline", () => check(typed("git log --oneline"), "Type: git log --oneline"));
--- hint
`git log --oneline`
--- solution
git log --oneline
```
