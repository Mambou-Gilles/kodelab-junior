---
number: 14
title: Publish with GitHub Pages
tagline: Put your website on the internet!
status: full
minutes: 15
---

**GitHub Pages** turns your repository into a real website. Free!

## Turn on Pages

On GitHub, in your repository:

1. **Settings**
2. **Pages**
3. Branch: **main**, folder: **/ (root)** → **Save**
4. Wait a minute.

Your address:

```
https://sam.github.io/my-site/
```

(username) `.github.io/` (repository name)

```quiz
--- kind
choice
--- question
Where do you turn on GitHub Pages?
--- right
In Settings, then Pages
--- wrong
In the terminal
In your email
```

```quiz
--- kind
choice
--- question
What does GitHub Pages make?
--- right
A free website from your project
--- wrong
A printed book
A video
```

## The rules

| Rule | Why |
| --- | --- |
| Home page = `index.html` | Pages opens it first |
| In the **top** folder | Not inside another folder |
| Public repository | Everyone can see it. No personal info! |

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
git add .
git commit -m "Add home page"
git push -u origin main
```

```try
--- lang
git
--- title
Go live!
--- setup
@github sam/pets empty
@pages sam/pets
mkdir pets
cd pets
git init
git remote add origin https://github.com/sam/pets.git
--- steps
1. `echo "<h1>My pets</h1>" > index.html`
2. Add and commit as `Add home page`.
3. `git push -u origin main`
--- starter
# Type below

--- tests
test("index.html is on GitHub", () => expect(github("sam/pets").files["index.html"]).toBe("<h1>My pets</h1>"));
--- hint
echo → add → commit → push.
--- solution
echo "<h1>My pets</h1>" > index.html
git add index.html
git commit -m "Add home page"
git push -u origin main
```

```quiz
--- kind
choice
--- question
What must your home page be called?
--- right
`index.html`
--- wrong
`home.txt`
`MyPage.html`
```

## Update your site

Change → commit → **push**. Wait a minute, then refresh.

```try
--- lang
git
--- title
New page
--- setup
@github sam/pets empty
@pages sam/pets
mkdir pets
cd pets
git init
echo "<h1>My pets</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/pets.git
git push -u origin main
--- steps
1. `echo "<h1>Photos</h1>" > photos.html`
2. `git add .` and commit as `Add photos`.
3. `git push`
--- starter
# Type below

--- tests
test("photos.html is on GitHub", () => expect(github("sam/pets").files["photos.html"]).toBe("<h1>Photos</h1>"));
--- hint
Don't forget to push!
--- solution
echo "<h1>Photos</h1>" > photos.html
git add .
git commit -m "Add photos"
git push
```

```quiz
--- kind
choice
--- question
How do you change your live website?
--- right
Edit, commit and push
--- wrong
Ask GitHub nicely
Start a new account
```

## 404?

No `index.html`? Rename with `mv`:

```try
--- lang
git
--- title
Fix the 404
--- setup
mkdir site
cd site
git init
echo "Hi" > home.html
--- steps
1. `mv home.html index.html`
2. `ls`
--- starter
# Type below

--- tests
test("index.html exists", () => check(exists("index.html") && !exists("home.html"), "mv home.html index.html"));
--- hint
`mv old new`
--- solution
mv home.html index.html
ls
```

```quiz
--- kind
choice
--- question
Your site says 404. What should you check?
--- right
That the home page is called exactly `index.html`
--- wrong
That the internet is on holiday
That you used enough colours
```

## What you learned

- Settings → Pages → main → Save.
- `index.html` in the top folder.
- Push to update your site.

```exercise
--- lang
git
--- title
Publish
--- case
Your website is ready. Publish it: push for the first time.
--- setup
@github sam/jokes empty
@pages sam/jokes
mkdir jokes
cd jokes
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/jokes.git
--- steps
1. Push for the first time.
--- starter
# Type below

--- tests
test("index.html is on GitHub", () => expect(github("sam/jokes").files["index.html"]).toBe("<h1>Jokes</h1>"));
--- hint
`git push -u origin main`
--- solution
git push -u origin main
```

```exercise
--- lang
git
--- title
Rename
--- case
GitHub Pages needs a page called `index.html`. Rename `start.html` to `index.html`.
--- setup
mkdir site
cd site
git init
echo "Hi" > start.html
--- steps
1. Rename `start.html` to `index.html`.
--- starter
# Type below

--- tests
test("index.html exists", () => check(exists("index.html") && !exists("start.html"), "mv start.html index.html"));
--- hint
`mv start.html index.html`
--- solution
mv start.html index.html
```

```exercise
--- lang
git
--- title
Update the heading
--- case
Change the website's heading to `<h1>Funny Jokes</h1>`, commit it as `Change heading`, and push.
--- setup
@github sam/jokes empty
@pages sam/jokes
mkdir jokes
cd jokes
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/jokes.git
git push -u origin main
--- steps
1. `echo "<h1>Funny Jokes</h1>" > index.html`
2. `git commit -am "Change heading"`
3. `git push`
--- starter
# Type below

--- tests
test("GitHub has the new heading", () => expect(github("sam/jokes").files["index.html"]).toBe("<h1>Funny Jokes</h1>"));
--- hint
Three lines.
--- solution
echo "<h1>Funny Jokes</h1>" > index.html
git commit -am "Change heading"
git push
```

```exercise
--- lang
git
--- title
Not pushed!
--- case
The joke is saved, but it isn't on the website yet. Fix it!
--- setup
@github sam/jokes empty
@pages sam/jokes
mkdir jokes
cd jokes
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/jokes.git
git push -u origin main
echo "<p>Ha!</p>" >> index.html
git commit -am "Add joke"
--- prompt
The joke is committed but not on the website. Fix it!
--- starter
# Type below

--- tests
test("GitHub has Add joke", () => expect(github("sam/jokes").messages[0]).toBe("Add joke"));
--- hint
What sends commits to GitHub?
--- solution
git push
```

```exercise
--- lang
git
--- title
Add styles
--- case
Make the heading orange: put `h1 { color: orange; }` in `style.css`, add it, commit it as `Add styles`, and push.
--- setup
@github sam/jokes empty
@pages sam/jokes
mkdir jokes
cd jokes
git init
echo "<h1>Jokes</h1>" > index.html
git add .
git commit -m "Add home page"
git remote add origin https://github.com/sam/jokes.git
git push -u origin main
--- steps
1. `echo "h1 { color: orange; }" > style.css`
2. Add, commit as `Add styles`, push.
--- starter
# Type below

--- tests
test("style.css is on GitHub", () => expect(github("sam/jokes").files["style.css"]).toBe("h1 { color: orange; }"));
--- hint
echo → add → commit → push.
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
Launch!
--- case
Launch a shop! Make a repository `shop` with `index.html` holding `<h1>Robot Shop</h1>`, commit it as `Add shop`, then connect to `https://github.com/sam/shop.git` and push.
--- setup
@github sam/shop empty
@pages sam/shop
--- steps
1. Make a repo `shop` with `index.html` holding `<h1>Robot Shop</h1>`.
2. Add, commit as `Add shop`.
3. Connect to `https://github.com/sam/shop.git` and push.
--- starter
# Type below

--- tests
test("The shop is on GitHub", () => expect(github("sam/shop").files["index.html"]).toBe("<h1>Robot Shop</h1>"));
--- hint
mkdir, cd, git init, echo, add, commit, remote add, push -u.
--- solution
mkdir shop
cd shop
git init
echo "<h1>Robot Shop</h1>" > index.html
git add index.html
git commit -m "Add shop"
git remote add origin https://github.com/sam/shop.git
git push -u origin main
```
