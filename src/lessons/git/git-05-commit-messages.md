---
number: 5
title: Good Commit Messages
tagline: Tell future you what changed, in one short line.
status: full
minutes: 25
---

A commit message is a note to **future you** (and to your teammates). In a month you won't remember what you did today. A good message tells you in one glance.

## Short and clear

Look at these two project histories. Which one helps you find when the menu broke?

| Bad history | Good history |
| --- | --- |
| `stuff` | `Fix broken menu link` |
| `update` | `Add contact form` |
| `asdfgh` | `Change heading colour to purple` |
| `final version!!!` | `Add photos to gallery page` |

A good message is **one short line**, about 50 characters or less. It says **what changed**, not how you feel about it.

```quiz
--- kind
choice
--- question
Which is the best commit message?
--- right
`Add contact form`
--- wrong
`stuff`
`I changed a lot of things today and fixed some bits`
```

```quiz
--- kind
choice
--- question
Why do short, clear messages matter?
--- right
Later, you can find changes quickly in the history
--- wrong
Git rejects long messages
They make the code run
```

## Start with a verb

Write your message like an instruction: **"Add…"**, **"Fix…"**, **"Change…"**. Imagine the sentence "If you apply this commit, it will…" in front of it.

| Verb | Use it when you… | Example |
| --- | --- | --- |
| **Add** | made something new | `Add contact form` |
| **Fix** | repaired a bug or typo | `Fix typo on home page` |
| **Change** | changed how something looks or works | `Change button colour to green` |
| **Remove** | deleted something | `Remove old banner` |
| **Update** | refreshed content | `Update opening hours` |
| **Move** / **Rename** | moved or renamed files | `Rename pics folder to images` |

Start with a capital letter. No full stop at the end.

```git run
--- setup
mkdir site
cd site
git init
echo "<h1>Helo</h1>" > index.html
git add index.html
git commit -m "Add home page"
--- commands
echo "<h1>Hello</h1>" > index.html
git add index.html
git commit -m "Fix typo in heading"
git log --oneline
```

```try
--- lang
git
--- title
A good message for a new page
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add index.html
git commit -m "Add home page"
echo "<form>Name: <input></form>" > contact.html
git add contact.html
--- prompt
You made a contact page. It's already in the box.
--- steps
1. Commit it with a message that starts with **Add** and says what you added.
--- starter
# Type your command below

--- tests
test("A new commit was made", () => expect(repo().commits).toBe(2));
test("The message starts with Add", () => check(/^Add /.test(repo().messages[0]), "Start the message with Add, then say what you added"));
test("The message mentions the contact page", () => check(/contact/i.test(repo().messages[0]), "Say what you added: the contact page"));
--- hint
For example: `git commit -m "Add contact page"`
--- solution
git commit -m "Add contact page"
```

```quiz
--- kind
choice
--- question
Which message starts with a verb, like the rule says?
--- right
`Fix the menu on phones`
--- wrong
`Menu on phones`
`Phones menu fixed maybe`
```

## One change per commit

Each commit should be about **one** thing. If your message needs the word "and", maybe it should be two commits:

| Too much in one commit | Better: two commits |
| --- | --- |
| `Add gallery and fix menu and change font` | `Add photo gallery` |
| | `Fix menu link to About page` |
| | `Change body font to Nunito` |

Small commits are easier to understand, and easier to undo if one of them breaks something.

```try
--- lang
git
--- title
Split it into two commits
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "body { }" > style.css
git add .
git commit -m "Start the website"
echo "<a href=about.html>About</a>" >> index.html
echo "body { font-family: Nunito; }" > style.css
--- prompt
You did two different things: added a link in `index.html`, and changed the font in `style.css`.
--- steps
1. Add and commit `index.html` with a message about the **link**.
2. Add and commit `style.css` with a message about the **font**.
--- starter
# Type your commands below

--- tests
test("Two new commits were made", () => expect(repo().commits).toBe(3));
test("One commit is about the link", () => check(repo().messages.some((m) => /link/i.test(m)), "Mention the link in one message"));
test("One commit is about the font", () => check(repo().messages.some((m) => /font/i.test(m)), "Mention the font in the other message"));
test("Both messages start with a capital verb", () => check(repo().messages.slice(0, 2).every((m) => /^[A-Z][a-z]+ /.test(m)), "Start each message with a verb like Add or Change"));
--- hint
`git add index.html`, `git commit -m "Add link to About page"`, then the same for style.css with `"Change font to Nunito"`.
--- solution
git add index.html
git commit -m "Add link to About page"
git add style.css
git commit -m "Change font to Nunito"
```

```quiz
--- kind
choice
--- question
Why make one change per commit?
--- right
It's easy to understand, and easy to undo just that change
--- wrong
Git can only save one line
It uses less internet
```

## Rules for good messages

1. **Start with a verb**: Add, Fix, Change, Remove, Update.
2. **Say what changed**: `Fix broken menu link`, not `Fix bug`.
3. **Keep it short**: about 50 characters, one line.
4. **Capital letter at the start**, no full stop at the end.
5. **One idea per commit.** "and" is a warning sign.

> **In big projects** people sometimes write a longer description under the first line. Real Git opens a text editor for that when you leave out `-m`. For now, one good line is perfect.

```quiz
--- kind
choice
--- question
Which message follows the rules best?
--- right
`Add a dark mode button`
--- wrong
`added dark mode button.`
`Dark mode button added and also fixed the header and the colours`
```

```quiz
--- kind
choice
--- question
Which tense is usual for commit messages?
--- right
Like a command: "Add", "Fix", "Change"
--- wrong
Past: "Added", "Fixed"
Future: "Will add"
```

## Common mistakes

| Weak message | Why it's weak | Better |
| --- | --- | --- |
| `fix` | Fix what? | `Fix missing picture on gallery page` |
| `changes` | Every commit is a change! | `Change title font size` |
| `Added stuff to the page and also fixed some other things` | Too long, too many things | Two commits with clear messages |
| `wip` | "Work in progress" says nothing | Finish the piece, then commit with a real message |

```quiz
--- kind
choice
--- question
Which is a bad commit message?
--- right
`asdfgh`
--- wrong
`Fix spelling on the about page`
`Add a photo gallery`
```

## What you learned

- Messages are notes for future you and your team.
- One short line, starting with a verb: **Add, Fix, Change, Remove, Update**.
- Say **what** changed. Keep each commit to **one** idea.

Next, you'll read your project's history with `git log`.

```exercise
--- lang
git
--- title
Fix the typo, then say so
--- case
You fixed a spelling mistake in `index.html`, and it's in the staging area. Commit it with a message that starts with **Fix**.
--- setup
mkdir site
cd site
git init
echo "<p>Welcom!</p>" > index.html
git add index.html
git commit -m "Add welcome text"
echo "<p>Welcome!</p>" > index.html
git add index.html
--- prompt
You fixed a spelling mistake in `index.html`. It's in the box.
--- steps
1. Commit it with a message that starts with **Fix**.
--- starter
# Type your command below

--- tests
test("The new message starts with Fix", () => check(/^Fix /.test(repo().messages[0]), "Start with Fix, like: Fix typo in welcome text"));
--- hint
`git commit -m "Fix typo in welcome text"`
--- solution
git commit -m "Fix typo in welcome text"
```

```exercise
--- lang
git
--- title
Removing something
--- case
You deleted the old `news.html` page, and the deletion is in the staging area. Commit it with a message that starts with **Remove** and mentions the news page.
--- setup
mkdir site
cd site
git init
echo "<p>Old news</p>" > news.html
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home and news pages"
rm news.html
git add .
--- prompt
You deleted the old `news.html` page. The deletion is in the box.
--- steps
1. Commit it with a message that starts with **Remove** and mentions the news page.
--- starter
# Type your command below

--- tests
test("The message starts with Remove", () => check(/^Remove /.test(repo().messages[0]), "Start with Remove"));
test("The message mentions news", () => check(/news/i.test(repo().messages[0]), "Say what you removed"));
--- hint
`git commit -m "Remove old news page"`
--- solution
git commit -m "Remove old news page"
```

```exercise
--- lang
git
--- title
A changed colour
--- case
You changed the colour in `style.css`. Add it, and commit with a message that starts with **Change** and mentions the colour.
--- setup
mkdir site
cd site
git init
echo "h1 { color: red; }" > style.css
git add .
git commit -m "Add heading style"
echo "h1 { color: green; }" > style.css
--- steps
1. Add `style.css`.
2. Commit with a message that starts with **Change** and mentions the colour.
--- starter
# Type your commands below

--- tests
test("The change is saved", () => expect(repo().committed["style.css"]).toBe("h1 { color: green; }"));
test("The message starts with Change and mentions the colour", () => check(/^Change /.test(repo().messages[0]) && /colou?r|green/i.test(repo().messages[0]), "For example: Change heading colour to green"));
--- hint
`git add style.css`, then `git commit -m "Change heading colour to green"`.
--- solution
git add style.css
git commit -m "Change heading colour to green"
```

```exercise
--- lang
git
--- title
Rewrite the bad message
--- case
The message `stuff` tells nobody anything. Rewrite the commit with a clear message about giving the player 5 lives.
--- setup
mkdir game
cd game
git init
echo "lives = 3" > game.js
git add .
git commit -m "Add game file"
echo "lives = 5" > game.js
git add .
--- prompt
The starter commits with the message `stuff`. Replace it with a clear message about giving the player 5 lives.
--- starter
git commit -m "stuff"
--- tests
test("The message is not 'stuff'", () => check(repo().messages[0] !== "stuff", "Write a clear message instead of stuff"));
test("The message starts with a verb and mentions lives", () => check(/^[A-Z][a-z]+ /.test(repo().messages[0]) && /lives/i.test(repo().messages[0]), "For example: Change starting lives to 5"));
--- hint
Something like `Change starting lives to 5`.
--- solution
git commit -m "Change starting lives to 5"
```

```exercise
--- lang
git
--- title
Keep it short
--- case
This message is far too long to read in a list. Commit with a message of **50 characters or less** that starts with **Add**, about the footer.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
git add .
git commit -m "Add home page"
echo "<footer>Made by Sam</footer>" >> index.html
git add .
--- prompt
The starter's message is far too long. Commit with a message of **50 characters or less** that starts with **Add**.
--- starter
git commit -m "I added a footer at the bottom of the home page that says who made the website"
--- tests
test("The message is 50 characters or less", () => check(repo().messages[0].length <= 50, "Make it shorter: about 3 to 6 words"));
test("The message starts with Add and mentions the footer", () => check(/^Add /.test(repo().messages[0]) && /footer/i.test(repo().messages[0]), "For example: Add footer to home page"));
--- hint
`Add footer to home page` is 23 characters.
--- solution
git commit -m "Add footer to home page"
```

```exercise
--- lang
git
--- title
Capital letter, no full stop
--- case
Fix the message style for the gallery page commit: it should start with a capital letter and have no full stop at the end.
--- setup
mkdir site
cd site
git init
echo "<img src=cat.jpg>" > gallery.html
git add .
--- prompt
Fix the message style: it should start with a capital letter and have no full stop at the end.
--- starter
git commit -m "add gallery page."
--- tests
test("The message starts with a capital letter", () => check(/^[A-Z]/.test(repo().messages[0]), "Start with a capital: Add"));
test("The message has no full stop at the end", () => check(!/\.$/.test(repo().messages[0]), "Remove the full stop"));
test("It is still about the gallery", () => check(/gallery/i.test(repo().messages[0]), "Keep the word gallery"));
--- hint
`git commit -m "Add gallery page"`
--- solution
git commit -m "Add gallery page"
```

```exercise
--- lang
git
--- title
Two changes, two commits
--- case
You changed two pages for two different reasons, so they deserve two save points. Commit `index.html` alone with a message mentioning **home**, then `about.html` alone with a message mentioning **about**.
--- setup
mkdir site
cd site
git init
echo "<h1>Home</h1>" > index.html
echo "<h1>About</h1>" > about.html
git add .
git commit -m "Add home and about pages"
echo "<p>Hi!</p>" >> index.html
echo "<h1>About me</h1>" > about.html
--- prompt
You changed two pages for two different reasons.
--- steps
1. Commit `index.html` alone, with a message mentioning **home**.
2. Commit `about.html` alone, with a message mentioning **about**.
--- starter
# Type your commands below

--- tests
test("Two new commits were made", () => expect(repo().commits).toBe(3));
test("The newest commits mention home and about", () => { const m = repo().messages.slice(0, 2).join(" | "); check(/home/i.test(m) && /about/i.test(m), "One message about home, one about about"); });
test("Each new commit changed only one file", () => { const l = repo().log; check(l[0].files["index.html"] === l[1].files["index.html"] || l[0].files["about.html"] === l[1].files["about.html"], "Add one file, commit, then the other"); });
--- hint
`git add index.html`, commit, then `git add about.html`, commit.
--- solution
git add index.html
git commit -m "Add greeting to home page"
git add about.html
git commit -m "Change about page heading"
```

```exercise
--- lang
git
--- title
No "and" please
--- case
This commit only changed the text colour, but the message describes two things. Write a message with no "and".
--- setup
mkdir site
cd site
git init
echo "body { color: black; }" > style.css
git add .
git commit -m "Add styles"
echo "body { color: navy; }" > style.css
git add .
--- prompt
The starter message tries to describe two things, but this commit only changed the text colour. Write a message with no "and".
--- starter
git commit -m "Change colour and fix stuff"
--- tests
test("The message does not contain and", () => check(!/\band\b/i.test(repo().messages[0]), "Remove the and part"));
test("The message is about the colour", () => check(/colou?r|navy/i.test(repo().messages[0]), "Say what changed: the text colour"));
--- hint
`Change text colour to navy`
--- solution
git commit -m "Change text colour to navy"
```

```exercise
--- lang
git
--- title
Read the history
--- case
Make one more good commit, then read the history. Make `c.txt` holding `c`, add it and commit it with a message starting with **Add**, then show the history with `git log --oneline`.
--- setup
mkdir site
cd site
git init
echo "a" > a.txt
git add .
git commit -m "Add first notes"
echo "b" > b.txt
git add .
git commit -m "Add second notes"
--- prompt
Make one more good commit, then look at the whole history in short form.
--- steps
1. Make `c.txt` holding `c`, add it and commit it with a good message starting with **Add**.
2. Show the history with `git log --oneline`.
--- starter
# Type your commands below

--- tests
test("There are 3 commits", () => expect(repo().commits).toBe(3));
test("The newest message starts with Add", () => check(/^Add /.test(repo().messages[0]), "Start with Add"));
test("You showed the history", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
`echo "c" > c.txt`, `git add c.txt`, `git commit -m "Add third notes"`, `git log --oneline`.
--- solution
echo "c" > c.txt
git add c.txt
git commit -m "Add third notes"
git log --oneline
```

```exercise
--- lang
git
--- title
Challenge: a tidy history
--- case
Build a small bakery website in three clear commits. First `index.html` holding `<h1>Bun Bakery</h1>`, with a message starting **Add**. Then `menu.html` holding `<p>Buns: R10</p>`, with a message starting **Add**. Then change `index.html` to `<h1>Bun Bakery</h1><p>Open daily</p>`, with a message starting **Update** or **Change**. Finally, show the history in short form.
--- setup
mkdir bakery
cd bakery
git init
--- prompt
Build a small bakery website in three clear commits.
--- steps
1. `index.html` holding `<h1>Bun Bakery</h1>`: commit with a message starting **Add**.
2. `menu.html` holding `<p>Buns: R10</p>`: commit with a message starting **Add**.
3. Change `index.html` to `<h1>Bun Bakery</h1><p>Open daily</p>`: commit with a message starting **Update** or **Change**.
4. Show the history in short form.
--- starter
# Type your commands below

--- tests
test("There are 3 commits", () => expect(repo().commits).toBe(3));
test("Every message starts with a capital verb and is 50 characters or less", () => check(repo().messages.every((m) => /^(Add|Fix|Change|Remove|Update|Make|Move|Rename) /.test(m) && m.length <= 50), "Start each with Add, Fix, Change, Remove or Update; keep them short"));
test("The newest commit starts with Update or Change", () => check(/^(Update|Change) /.test(repo().messages[0]), "The last change should start with Update or Change"));
test("You showed the history at the end", () => check(typed("git log --oneline"), "Finish with git log --oneline"));
--- hint
Three rounds of echo → add → commit, then `git log --oneline`.
--- solution
echo "<h1>Bun Bakery</h1>" > index.html
git add index.html
git commit -m "Add home page"
echo "<p>Buns: R10</p>" > menu.html
git add menu.html
git commit -m "Add menu page"
echo "<h1>Bun Bakery</h1><p>Open daily</p>" > index.html
git add index.html
git commit -m "Update home page with opening days"
git log --oneline
```
