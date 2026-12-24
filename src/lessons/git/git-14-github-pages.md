---
number: 14
title: Publish with GitHub Pages
tagline: Put your website on the internet, for free.
status: full
minutes: 35
---

This is the big moment: your website, live on the internet, with its own address you can send to anyone. **GitHub Pages** turns a repository into a website for free.

## How GitHub Pages works

1. Your website's files (`index.html`, `style.css`…) are in a repository on GitHub.
2. You switch on **Pages** in the repository's settings.
3. GitHub builds a website from your **main** branch and gives it an address.
4. Every time you **push**, the website updates.

The address looks like this:

```
https://sam.github.io/my-site/
```

That's your **username**, then `.github.io`, then the **repository name**.

```quiz
--- kind
choice
--- question
What does GitHub Pages do?
--- right
Turns a repository into a free website
--- wrong
Prints your code
Makes your repository private
```

```quiz
--- kind
choice
--- question
Which files can GitHub Pages show?
--- right
HTML, CSS, JavaScript and pictures
--- wrong
Only Word documents
Only videos
```

## Switch on Pages

On github.com, in your repository:

1. Click **Settings** (the tab with the gear).
2. In the menu on the left, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and the folder **/ (root)**. Click **Save**.
5. Wait a minute or two, then refresh. A box shows **Your site is live at…** with your address.

> **Public repositories.** On a free account, GitHub Pages works with **public** repositories. Remember: everyone can see a public website. No personal details!

```quiz
--- kind
choice
--- question
Where do you switch on GitHub Pages?
--- right
In the repository's Settings, under Pages
--- wrong
In your terminal with `git pages on`
In VS Code
```

```quiz
--- kind
choice
--- question
After switching it on, how long can it take for the site to appear?
--- right
A minute or two
--- wrong
A year
It never appears
```

## The rules for your files

| Rule | Why |
| --- | --- |
| The home page must be called **`index.html`** | That's the page Pages opens first. `home.html` gives a "404 not found" page |
| `index.html` goes in the **top** folder of the repository | Not inside another folder |
| Use **relative** links: `about.html`, `images/cat.jpg` | Not `C:\Users\...` paths from your own computer |
| File names are **case-sensitive** | `Cat.JPG` and `cat.jpg` are different files online |

Let's build a small site and push it. In the pretend terminal, a repository with Pages switched on tells you its address when you push:

```git run
--- setup
@github sam/my-site empty
@pages sam/my-site
mkdir my-site
cd my-site
git init
git remote add origin https://github.com/sam/my-site.git
--- commands
echo "<h1>Sam's site</h1>" > index.html
echo "<link rel=stylesheet href=style.css>" >> index.html
echo "h1 { color: teal; }" > style.css
git add .
git commit -m "Add home page"
git push -u origin main
```

```try
--- lang
git
--- title
Publish your first website
--- setup
@github sam/pet-page empty
@pages sam/pet-page
mkdir pet-page
cd pet-page
git init
git remote add origin https://github.com/sam/pet-page.git
--- prompt
`pet-page` is connected to GitHub, and Pages is switched on.
--- steps
1. Make `index.html` holding `<h1>My pet robot</h1>`.
2. Add and commit it with the message `Add home page`.
3. Push with `-u`, and read the address in the terminal.
--- starter
# Type your commands below

--- tests
test("index.html is on GitHub, in the top folder", () => expect(github("sam/pet-page").files["index.html"]).toBe("<h1>My pet robot</h1>"));
test("The commit is Add home page", () => expect(github("sam/pet-page").messages[0]).toBe("Add home page"));
--- hint
`echo`, `git add`, `git commit -m "Add home page"`, `git push -u origin main`.
--- solution
echo "<h1>My pet robot</h1>" > index.html
git add index.html
git commit -m "Add home page"
git push -u origin main
```

```quiz
--- kind
choice
--- question
What must your home page file be called?
--- right
`index.html`
--- wrong
`home-page.html`
`HOME.HTML.txt`
```

## Update your website

To change the live website, change the files, commit and push. That's it. GitHub rebuilds the site in about a minute.

```git run
--- setup
@github sam/my-site empty
@pages sam/my-site
mkdir my-site
cd my-site
git init
echo "<h1>Sam's site</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/my-site.git
git push -u origin main
--- commands
echo "<h1>About me</h1>" > about.html
echo "<a href=about.html>About me</a>" >> index.html
git add .
git commit -m "Add about page"
git push
```

Not seeing the change? Wait a minute, then refresh the page. If it still looks old, your browser may be showing a saved copy: try **Ctrl + F5** (or **Cmd + Shift + R** on a Mac).

```try
--- lang
git
--- title
Add a page to your live site
--- setup
@github sam/pet-page empty
@pages sam/pet-page
mkdir pet-page
cd pet-page
git init
echo "<h1>My pet robot</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/pet-page.git
git push -u origin main
--- prompt
Your site is live. Give it a photos page.
--- steps
1. Make `photos.html` holding `<h1>Photos</h1>`.
2. Add a link to it at the end of `index.html`: `<a href=photos.html>Photos</a>`.
3. Add both, commit with the message `Add photos page`, and push.
--- starter
# Type your commands below

--- tests
test("photos.html is on GitHub", () => expect(github("sam/pet-page").files["photos.html"]).toBe("<h1>Photos</h1>"));
test("index.html on GitHub links to photos.html", () => check((github("sam/pet-page").files["index.html"] || "").includes("<a href=photos.html>Photos</a>"), "Add the link with >> index.html"));
test("The newest commit on GitHub is Add photos page", () => expect(github("sam/pet-page").messages[0]).toBe("Add photos page"));
--- hint
`echo ... > photos.html`, `echo ... >> index.html`, `git add .`, commit, `git push`.
--- solution
echo "<h1>Photos</h1>" > photos.html
echo "<a href=photos.html>Photos</a>" >> index.html
git add .
git commit -m "Add photos page"
git push
```

```quiz
--- kind
choice
--- question
How do you update your live website?
--- right
Change the files, commit and push
--- wrong
Email GitHub
Delete the repository and start again
```

## A 404 page? Check the file name

If your site shows **404: There isn't a GitHub Pages site here**, the most common reason is that there's no `index.html` in the top folder. Rename the file with `mv` (it means "move", but it also renames):

```git run
--- setup
mkdir my-site
cd my-site
git init
echo "<h1>Hello</h1>" > home.html
git add .
git commit -m "Add home page"
--- commands
mv home.html index.html
ls
git add .
git commit -m "Rename home page to index.html"
```

```quiz
--- kind
choice
--- question
Your site shows 404. What is a common cause?
--- right
The home file isn't called exactly `index.html`
--- wrong
The internet is closed
You used CSS
```

```quiz
--- kind
choice
--- question
`Index.html` with a capital I. Will it work as the home page?
--- right
No: names care about capital letters
--- wrong
Yes, always
Only on phones
```

## Your own special site

If you name a repository exactly **`username.github.io`** (for example `sam.github.io`), its website appears at `https://sam.github.io/` with nothing after it. Many people use this for their personal portfolio.

```quiz
--- kind
choice
--- question
What is a repository called `username.github.io`?
--- right
Your own main site, at `https://username.github.io`
--- wrong
A secret repository
A broken repository
```

```quiz
--- kind
choice
--- question
How many of those main sites can you have?
--- right
One per account
--- wrong
Ten
None
```

## Common mistakes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| 404 page | No `index.html` in the top folder | Rename with `mv`, commit, push |
| Site doesn't change | You committed but didn't push, or it hasn't rebuilt yet | `git push`, wait a minute, refresh with Ctrl + F5 |
| Pictures missing | Wrong path or capital letters | Use relative paths and match the case exactly |
| Styles missing | `style.css` not committed, or wrong link | Check `git status` and the `<link>` tag |
| Can't find Pages | Looking in your profile settings | It's in the **repository's** Settings |

```quiz
--- kind
choice
--- question
Your pictures don't show on the live site but work on your computer. Why?
--- right
The picture files weren't committed and pushed, or the file name's capitals differ
--- wrong
GitHub doesn't allow pictures
Pictures need JavaScript
```

## What you learned

- **GitHub Pages** makes a free website from a repository: `https://username.github.io/repo-name/`.
- Switch it on in the repository's **Settings → Pages**: branch **main**, folder **/ (root)**.
- The home page must be `index.html`, in the top folder. Use relative links.
- To update the site: change, commit, **push**, wait a minute.
- `mv old new` renames a file.

Next: teamwork with forks and pull requests.

```exercise
--- lang
git
--- title
Push to publish
--- case
Everything is committed and GitHub Pages is switched on, but nothing is on GitHub yet. Push to publish the site.
--- setup
@github sam/joke-site empty
@pages sam/joke-site
mkdir joke-site
cd joke-site
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/joke-site.git
--- prompt
Everything is committed and Pages is switched on. Nothing is on GitHub yet.
--- steps
1. Push to publish the site.
--- starter
# Type your command below

--- tests
test("index.html is on GitHub", () => expect(github("sam/joke-site").files["index.html"]).toBe("<h1>Jokes</h1>"));
--- hint
The first push needs `-u origin main`.
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
Fix the 404
--- case
GitHub Pages shows a 404, because the home page is called `start.html`. Rename `start.html` to `index.html`, then add everything and commit with the message `Rename start page to index.html`.
--- setup
mkdir my-site
cd my-site
git init
echo "<h1>Hi</h1>" > start.html
git add .
git commit -m "Add start page"
--- prompt
The home page is called `start.html`, so GitHub Pages shows a 404.
--- steps
1. Rename `start.html` to `index.html`.
2. Add everything and commit with the message `Rename start page to index.html`.
--- starter
# Type your commands below

--- tests
test("index.html is committed and start.html is gone", () => check(repo().committed["index.html"] === "<h1>Hi</h1>" && repo().committed["start.html"] === undefined, "mv start.html index.html, then git add . and commit"));
--- hint
`mv start.html index.html`, `git add .`, then commit.
--- solution
mv start.html index.html
git add .
git commit -m "Rename start page to index.html"
```

```exercise
--- lang
git
--- title
Change the live heading
--- case
Change the live site's heading: make `index.html` hold `<h1>Funny Jokes</h1>`, commit with a message starting with **Change**, and push.
--- setup
@github sam/joke-site empty
@pages sam/joke-site
mkdir joke-site
cd joke-site
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/joke-site.git
git push -u origin main
--- steps
1. Change `index.html` to `<h1>Funny Jokes</h1>`.
2. Commit with a message starting with **Change**, and push.
--- starter
# Type your commands below

--- tests
test("GitHub has the new heading", () => expect(github("sam/joke-site").files["index.html"]).toBe("<h1>Funny Jokes</h1>"));
test("The message starts with Change", () => check(/^Change /.test(github("sam/joke-site").messages[0]), "For example: Change heading text"));
--- hint
`echo ... > index.html`, `git commit -am "Change heading text"`, `git push`.
--- solution
echo "<h1>Funny Jokes</h1>" > index.html
git commit -am "Change heading text"
git push
```

```exercise
--- lang
git
--- title
Committed but not pushed
--- case
"I committed my joke, so why isn't it on my website?" Use `git status` to find out, then fix it.
--- setup
@github sam/joke-site empty
@pages sam/joke-site
mkdir joke-site
cd joke-site
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/joke-site.git
git push -u origin main
echo "<p>Why did the robot cross the road?</p>" >> index.html
git commit -am "Add first joke"
--- prompt
"I committed my joke, so why isn't it on my website?"
--- steps
1. Use `git status` to find out.
2. Fix it.
--- starter
# Type your commands below

--- tests
test("You checked the status", () => expect(ran()[0]).toBe("git status"));
test("The joke is on GitHub", () => expect(github("sam/joke-site").messages[0]).toBe("Add first joke"));
--- hint
The status says you're ahead of origin/main. What sends commits to GitHub?
--- solution
git status
git push
```

```exercise
--- lang
git
--- title
Add a stylesheet
--- case
`index.html` already links to `style.css`, but the file doesn't exist yet. Make `style.css` holding `h1 { color: orange; }`, commit it with the message `Add styles`, and push.
--- setup
@github sam/joke-site empty
@pages sam/joke-site
mkdir joke-site
cd joke-site
git init
echo "<link rel=stylesheet href=style.css>" > index.html
echo "<h1>Jokes</h1>" >> index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/joke-site.git
git push -u origin main
--- prompt
`index.html` already links to `style.css`, but the file doesn't exist yet.
--- steps
1. Make `style.css` holding `h1 { color: orange; }`.
2. Add, commit with the message `Add styles`, and push.
--- starter
# Type your commands below

--- tests
test("style.css is on GitHub", () => expect(github("sam/joke-site").files["style.css"]).toBe("h1 { color: orange; }"));
--- hint
`echo ... > style.css`, `git add style.css`, `git commit -m "Add styles"`, `git push`.
--- solution
echo "h1 { color: orange; }" > style.css
git add style.css
git commit -m "Add styles"
git push
```

```exercise
--- lang
git
--- title
The forgotten file
--- case
The picture is missing on the live site. Find out why with `git status`, then add the missing file, commit it with a message starting with **Add**, and push.
--- setup
@github sam/gallery empty
@pages sam/gallery
mkdir gallery
cd gallery
git init
echo "<img src=cat.jpg>" > index.html
echo "(picture)" > cat.jpg
git add index.html
git commit -m "Add gallery"
git remote add origin https://github.com/sam/gallery.git
git push -u origin main
--- prompt
The picture is missing on the live site. Find out why with `git status`, then fix it.
--- steps
1. Run `git status`.
2. Add, commit (message starting with **Add**) and push the missing file.
--- starter
# Type your commands below

--- tests
test("cat.jpg is on GitHub", () => expect(github("sam/gallery").files["cat.jpg"]).toBe("(picture)"));
test("You checked the status first", () => expect(ran()[0]).toBe("git status"));
--- hint
`cat.jpg` is untracked: it was never added.
--- solution
git status
git add cat.jpg
git commit -m "Add cat picture"
git push
```

```exercise
--- lang
git
--- title
Wrong folder
--- case
Pages looks in the **top** folder, but `index.html` is inside a `pages` folder. Move it with `mv pages/index.html index.html`, then add everything and commit with the message `Move index.html to top folder`.
--- setup
mkdir my-site
cd my-site
git init
mkdir pages
echo "<h1>Home</h1>" > pages/index.html
git add .
git commit -m "Add home page"
--- prompt
`index.html` is inside a `pages` folder, but Pages looks in the **top** folder.
--- steps
1. Move it to the top folder with `mv pages/index.html index.html`.
2. Add everything and commit with the message `Move index.html to top folder`.
--- starter
# Type your commands below

--- tests
test("index.html is in the top folder of the newest commit", () => expect(repo().committed["index.html"]).toBe("<h1>Home</h1>"));
test("pages/index.html is gone from the commit", () => check(repo().committed["pages/index.html"] === undefined, "Use git add . so the move is saved"));
--- hint
After `mv`, `git add .` saves both the new place and the removal of the old one.
--- solution
mv pages/index.html index.html
git add .
git commit -m "Move index.html to top folder"
```

```exercise
--- lang
git
--- title
Your special site
--- case
A repository called `sam.github.io` gets the address `https://sam.github.io/`. Make a repository folder called `sam.github.io`, make `index.html` holding `<h1>Sam's portfolio</h1>` and commit it as `Add portfolio`, then connect it to `https://github.com/sam/sam.github.io.git` and push with `-u`.
--- setup
@github sam/sam.github.io empty
@pages sam/sam.github.io
--- prompt
A repository called `sam.github.io` gives the address `https://sam.github.io/`.
--- steps
1. Make a repository folder called `sam.github.io`.
2. Make `index.html` holding `<h1>Sam's portfolio</h1>`, add and commit it as `Add portfolio`.
3. Connect it to `https://github.com/sam/sam.github.io.git` and push with `-u`.
--- starter
# Type your commands below

--- tests
test("GitHub has the portfolio", () => expect(github("sam/sam.github.io").files["index.html"]).toBe("<h1>Sam's portfolio</h1>"));
--- hint
The apostrophe in `Sam's` is fine inside double quotes.
--- solution
mkdir sam.github.io
cd sam.github.io
git init
echo "<h1>Sam's portfolio</h1>" > index.html
git add index.html
git commit -m "Add portfolio"
git remote add origin https://github.com/sam/sam.github.io.git
git push -u origin main
```

```exercise
--- lang
git
--- title
Pull before you publish
--- case
Your friend added a news page to the club website on GitHub, and you want to add an events page. Pull first, then make `events.html` holding `<h1>Events</h1>`, commit it as `Add events page`, and push.
--- setup
@github sam/club-site
@pages sam/club-site
git clone https://github.com/sam/club-site.git
cd club-site
@teammate sam/club-site news.html "<h1>Club news</h1>" "Add news page"
--- prompt
Your friend added a news page to the club website on GitHub. You want to add an events page.
--- steps
1. Pull first.
2. Make `events.html` holding `<h1>Events</h1>`, add, commit as `Add events page`, and push.
--- starter
# Type your commands below

--- tests
test("GitHub has both pages", () => check(github("sam/club-site").files["news.html"] && github("sam/club-site").files["events.html"], "Pull, commit events.html, push"));
test("You pulled first", () => expect(ran()[0]).toBe("git pull"));
--- hint
`git pull`, then echo/add/commit/push.
--- solution
git pull
echo "<h1>Events</h1>" > events.html
git add events.html
git commit -m "Add events page"
git push
```

```exercise
--- lang
git
--- title
Challenge: launch a website
--- case
Launch a two-page robot shop website from nothing. Make a repository folder called `robot-shop`. Make `index.html` holding `<h1>Robot Shop</h1>`, then add the line `<a href=shop.html>Shop</a>`. Make `shop.html` holding `<p>Robots: R99</p>`, `style.css` holding `h1 { color: crimson; }` and `README.md` holding `# Robot Shop`. Add everything, commit as `Add robot shop website`, connect to `https://github.com/sam/robot-shop.git` and push with `-u`.
--- setup
@github sam/robot-shop empty
@pages sam/robot-shop
--- prompt
From nothing to a live two-page website.
--- steps
1. Make a repository folder called `robot-shop`.
2. Make `index.html` holding `<h1>Robot Shop</h1>`, then add the line `<a href=shop.html>Shop</a>`.
3. Make `shop.html` holding `<p>Robots: R99</p>` and `style.css` holding `h1 { color: crimson; }`.
4. Make a `README.md` holding `# Robot Shop`.
5. Add everything, commit as `Add robot shop website`, connect to `https://github.com/sam/robot-shop.git` and push with `-u`.
--- starter
# Type your commands below

--- tests
test("All four files are on GitHub", () => expect(Object.keys(github("sam/robot-shop").files).sort()).toEqual(["README.md", "index.html", "shop.html", "style.css"]));
test("index.html has the heading and the link", () => expect(github("sam/robot-shop").files["index.html"]).toBe("<h1>Robot Shop</h1>\n<a href=shop.html>Shop</a>"));
test("The commit is Add robot shop website", () => expect(github("sam/robot-shop").messages).toEqual(["Add robot shop website"]));
--- hint
Build all the files first, then one `git add .`, one commit, `git remote add` and `git push -u origin main`.
--- solution
mkdir robot-shop
cd robot-shop
git init
echo "<h1>Robot Shop</h1>" > index.html
echo "<a href=shop.html>Shop</a>" >> index.html
echo "<p>Robots: R99</p>" > shop.html
echo "h1 { color: crimson; }" > style.css
echo "# Robot Shop" > README.md
git add .
git commit -m "Add robot shop website"
git remote add origin https://github.com/sam/robot-shop.git
git push -u origin main
```
