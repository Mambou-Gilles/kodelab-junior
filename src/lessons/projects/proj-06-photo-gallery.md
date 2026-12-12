---
number: 6
title: Photo Gallery
tagline: A photo grid with filter buttons and a big picture viewer.
status: full
minutes: 90
---

Photo galleries are everywhere: shops, holiday blogs, artist portfolios. You'll build one with a grid of photos, buttons that **filter** them by category, and a **big view** that opens when you click a photo.

## What you'll build

| Part | What it does |
| --- | --- |
| **Grid** | Photos in neat rows of three |
| **Captions** | A label under each photo, and a zoom when the mouse is over it |
| **Filter buttons** | All, Animals, Robots, Places |
| **Filter** | Only the photos of that category stay on screen |
| **Big view** | Click a photo to see it large, with a close button |
| **Next** | A Next button goes through the photos; Esc closes the view |

The photos are the practice pictures from the HTML course: `cat.jpg`, `dog.png`, `robot.png`, `me.png` and `boat.jpg`.

## How it works

Same as the other projects: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Press **Show my page** often, and check the **Console** under your page: errors from `app.js` show up there.

> **Names to avoid:** the checker uses the names `test`, `check`, `find`, `findAll`, `page` and `files`. Don't use them for your own variables or functions.

## Skills you'll use

| Skill | Where you learned it |
| --- | --- |
| `<figure>`, `<figcaption>` and `data-` attributes | [HTML Topic 6](#html-06-images) and [HTML Topic 9](#html-09-div-span-class-id) |
| Grid | [CSS Topic 12](#css-12-grid) |
| `position: fixed` | [CSS Topic 13](#css-13-position) |
| Hover and transitions | [CSS Topic 15](#css-15-hover-transitions) |
| `querySelectorAll` and loops | [JavaScript Topics 7 and 15](#15-dom-magic) |
| `classList.add` / `remove` | [JavaScript Topic 15](#15-dom-magic) |
| `keydown` events | [JavaScript Topic 14](#14-dom-events) |

## The trick: a class called hidden

Hiding and showing things is just CSS: a class `.hidden { display: none; }`. JavaScript only adds or removes that class. You'll use it twice: for the filtered photos and for the big view.

## Make it your own

- Use your own drawings or photos (download your project and add them in VS Code).
- Add a Previous button.
- Show "3 photos" next to the filter buttons.

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>


  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// Your JavaScript goes here
```

```exercise
--- title
Gallery grid
--- file
html
--- steps
1. In **index.html**, add `<main>` with an `<h1>`, then `<div class="gallery">`.
2. Inside, add **five** photos, each like `<figure class="photo" data-category="animals"><img src="cat.jpg" alt="A cat"></figure>`. Use these pictures and categories: `cat.jpg` and `dog.png` (animals), `robot.png` and `me.png` (robots), `boat.jpg` (places).
3. In **style.css**, make `.gallery` a grid with three columns and a gap. Make `.photo img` fill its box: `width: 100%`, `height: 150px`, `object-fit: cover`.
--- tests
test("There are 5 photos in the gallery", () => expect(findAll(".gallery .photo").length).toBe(5));
test("Every photo has a picture with alt text", () => check(findAll(".photo").every((p) => p.querySelector("img") && p.querySelector("img").alt.trim()), "Give every <img> an alt"));
test("Every photo has a data-category", () => check(findAll(".photo").every((p) => ["animals", "robots", "places"].includes(p.getAttribute("data-category"))), "Add data-category=\"animals\", \"robots\" or \"places\" to each figure"));
test("The gallery is a grid with 3 columns", () => { const s = getComputedStyle(find(".gallery")); check(s.display === "grid" && s.gridTemplateColumns.split(" ").length === 3, ".gallery { display: grid; grid-template-columns: repeat(3, 1fr); }"); });
test("The pictures fill their box", () => check(cssRule(".photo img")?.width === "100%", ".photo img { width: 100%; height: 150px; object-fit: cover; }"));
--- hint
`data-category` is your own label. JavaScript will read it later to filter.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My Photo Gallery</h1>
    <div class="gallery">
      <figure class="photo" data-category="animals">
        <img src="cat.jpg" alt="A cat">
      </figure>
      <figure class="photo" data-category="animals">
        <img src="dog.png" alt="A dog">
      </figure>
      <figure class="photo" data-category="robots">
        <img src="robot.png" alt="A robot">
      </figure>
      <figure class="photo" data-category="robots">
        <img src="me.png" alt="A robot friend">
      </figure>
      <figure class="photo" data-category="places">
        <img src="boat.jpg" alt="A boat at sea">
      </figure>
    </div>
  </main>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.photo {
  margin: 0;
}

.photo img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}
```

```exercise
--- title
Captions and hover
--- file
html
--- steps
1. In **index.html**, add a `<figcaption>` under each `<img>`, with a short label like `Cat`.
2. In **style.css**, give `.photo` a `transition` for `transform`.
3. Add `.photo:hover { transform: scale(1.05); }` so photos grow a little under the mouse.
4. Centre the captions.
--- tests
test("Every photo has a caption", () => check(findAll(".photo").every((p) => p.querySelector("figcaption") && p.querySelector("figcaption").textContent.trim()), "Add <figcaption>...</figcaption> to each figure"));
test("Photos grow on hover", () => check(cssRule(".photo:hover")?.transform, ".photo:hover { transform: scale(1.05); }"));
test("Photos have a transition", () => check(getComputedStyle(find(".photo")).transitionDuration !== "0s", ".photo { transition: transform 0.3s; }"));
test("Captions are centred", () => expect(getComputedStyle(find("figcaption")).textAlign).toBe("center"));
--- hint
The `<figcaption>` goes inside the `<figure>`, after the `<img>`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My Photo Gallery</h1>
    <div class="gallery">
      <figure class="photo" data-category="animals">
        <img src="cat.jpg" alt="A cat">
        <figcaption>Cat</figcaption>
      </figure>
      <figure class="photo" data-category="animals">
        <img src="dog.png" alt="A dog">
        <figcaption>Dog</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="robot.png" alt="A robot">
        <figcaption>Robot</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="me.png" alt="A robot friend">
        <figcaption>Robot friend</figcaption>
      </figure>
      <figure class="photo" data-category="places">
        <img src="boat.jpg" alt="A boat at sea">
        <figcaption>Boat at sea</figcaption>
      </figure>
    </div>
  </main>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.photo {
  margin: 0;
}

.photo img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}

.photo {
  transition: transform 0.3s;
  cursor: pointer;
}

.photo:hover {
  transform: scale(1.05);
}

figcaption {
  text-align: center;
  padding: 4px;
}
```

```exercise
--- title
Filter buttons
--- file
html
--- steps
1. Above the gallery, add `<div class="filters">` with four buttons. Each has a `data-filter`: `all`, `animals`, `robots`, `places`.
2. Give the **All** button the class `active` (it's the one chosen at the start).
3. In **style.css**, style `.filters button` (padding, border, round corners) and make `.filters .active` dark with white text.
--- tests
test("There are 4 filter buttons: all, animals, robots, places", () => expect(findAll(".filters button").map((b) => b.getAttribute("data-filter"))).toEqual(["all", "animals", "robots", "places"]));
test("The All button starts as active", () => check(find('.filters [data-filter="all"]').classList.contains("active"), "Add class=\"active\" to the All button"));
test("The active button looks different", () => { const [a, b] = findAll(".filters button"); check(getComputedStyle(a).backgroundColor !== getComputedStyle(b).backgroundColor, ".filters .active { background-color: #1d2433; color: white; }"); });
--- hint
The `.active` rule must come **after** the `.filters button` rule in style.css.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My Photo Gallery</h1>
    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="animals">Animals</button>
      <button data-filter="robots">Robots</button>
      <button data-filter="places">Places</button>
    </div>
    <div class="gallery">
      <figure class="photo" data-category="animals">
        <img src="cat.jpg" alt="A cat">
        <figcaption>Cat</figcaption>
      </figure>
      <figure class="photo" data-category="animals">
        <img src="dog.png" alt="A dog">
        <figcaption>Dog</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="robot.png" alt="A robot">
        <figcaption>Robot</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="me.png" alt="A robot friend">
        <figcaption>Robot friend</figcaption>
      </figure>
      <figure class="photo" data-category="places">
        <img src="boat.jpg" alt="A boat at sea">
        <figcaption>Boat at sea</figcaption>
      </figure>
    </div>
  </main>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.photo {
  margin: 0;
}

.photo img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}

.photo {
  transition: transform 0.3s;
  cursor: pointer;
}

.photo:hover {
  transform: scale(1.05);
}

figcaption {
  text-align: center;
  padding: 4px;
}

.filters {
  margin-bottom: 16px;
}

.filters button {
  padding: 8px 16px;
  border: 2px solid #1d2433;
  border-radius: 20px;
  background-color: white;
  cursor: pointer;
}

.filters .active {
  background-color: #1d2433;
  color: white;
}
```

```exercise
--- title
Filter the photos
--- file
js
--- steps
1. In **style.css**, add `.hidden { display: none; }`.
2. In **app.js**, find all the filter buttons and all the photos with `querySelectorAll`.
3. Give every button a click listener. When clicked: remove `active` from all buttons, add it to this one.
4. Read the button's `data-filter` with `getAttribute`. Loop over the photos: if the filter is `all` or matches the photo's `data-category`, remove `hidden`; otherwise add `hidden`.
--- tests
const visible = () => findAll(".photo").filter((p) => getComputedStyle(p).display !== "none");
test("Clicking Animals shows only the 2 animal photos", () => { find('[data-filter="animals"]').click(); const v = visible(); check(v.length === 2 && v.every((p) => p.getAttribute("data-category") === "animals"), "Hide photos whose data-category isn't the filter"); });
test("Clicking All shows all 5 photos again", () => { find('[data-filter="robots"]').click(); find('[data-filter="all"]').click(); expect(visible().length).toBe(5); });
test("The clicked button becomes the only active one", () => { find('[data-filter="places"]').click(); const act = findAll(".filters .active"); check(act.length === 1 && act[0].getAttribute("data-filter") === "places", "Remove active from all buttons, then add it to the clicked one"); });
--- hint
`photo.getAttribute("data-category")` reads the label you wrote in the HTML.
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.photo {
  margin: 0;
}

.photo img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}

.photo {
  transition: transform 0.3s;
  cursor: pointer;
}

.photo:hover {
  transform: scale(1.05);
}

figcaption {
  text-align: center;
  padding: 4px;
}

.filters {
  margin-bottom: 16px;
}

.filters button {
  padding: 8px 16px;
  border: 2px solid #1d2433;
  border-radius: 20px;
  background-color: white;
  cursor: pointer;
}

.filters .active {
  background-color: #1d2433;
  color: white;
}

.hidden {
  display: none;
}
--- solution_js
const buttons = document.querySelectorAll(".filters button");
const photos = document.querySelectorAll(".photo");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const b of buttons) {
      b.classList.remove("active");
    }
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    for (const photo of photos) {
      if (filter === "all" || photo.getAttribute("data-category") === filter) {
        photo.classList.remove("hidden");
      } else {
        photo.classList.add("hidden");
      }
    }
  });
}
```

```exercise
--- title
Big view
--- file
js
--- steps
1. In **index.html**, after `</main>`, add `<div id="viewer" class="hidden">` with a close button `<button id="close">✕</button>`, a big picture `<img id="big">` and `<p id="big-caption">`.
2. In **style.css**, make `#viewer` cover the whole screen: `position: fixed`, top and left `0`, width and height `100%`, a dark see-through background, and flexbox to centre the picture. Add `#viewer.hidden { display: none; }` (needed because the `#viewer` rule is stronger than `.hidden`).
3. In **app.js**, write `openPhoto(index)`: copy that photo's `src`, `alt` and caption into the viewer, remember `currentIndex`, and remove `hidden` from the viewer.
4. Give every photo a click listener that calls `openPhoto(i)`. The close button adds `hidden` again.
--- tests
const shown = () => getComputedStyle(find("#viewer")).display !== "none";
test("The big view is hidden at the start", () => check(find("#viewer") && !shown(), "Add <div id=\"viewer\" class=\"hidden\"> and #viewer.hidden { display: none; }"));
test("Clicking a photo opens it big", () => { findAll(".photo")[1].click(); check(shown() && find("#big").src.endsWith(findAll(".photo")[1].querySelector("img").getAttribute("src")), "In openPhoto: copy the photo's src to #big and remove hidden"); });
test("The big view shows the caption", () => { findAll(".photo")[2].click(); expect(textOf("#big-caption")).toBe(findAll(".photo")[2].querySelector("figcaption").textContent.trim()); });
test("The close button hides the big view", () => { findAll(".photo")[0].click(); find("#close").click(); check(!shown(), "The close button adds the class hidden"); });
test("The big view covers the screen", () => expect(getComputedStyle(find("#viewer")).position).toBe("fixed"));
--- hint
`photos[index].querySelector("img").src` gives the picture's address.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My Photo Gallery</h1>
    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="animals">Animals</button>
      <button data-filter="robots">Robots</button>
      <button data-filter="places">Places</button>
    </div>
    <div class="gallery">
      <figure class="photo" data-category="animals">
        <img src="cat.jpg" alt="A cat">
        <figcaption>Cat</figcaption>
      </figure>
      <figure class="photo" data-category="animals">
        <img src="dog.png" alt="A dog">
        <figcaption>Dog</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="robot.png" alt="A robot">
        <figcaption>Robot</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="me.png" alt="A robot friend">
        <figcaption>Robot friend</figcaption>
      </figure>
      <figure class="photo" data-category="places">
        <img src="boat.jpg" alt="A boat at sea">
        <figcaption>Boat at sea</figcaption>
      </figure>
    </div>
  </main>

  <div id="viewer" class="hidden">
    <button id="close">✕</button>
    <img id="big" src="" alt="">
    <p id="big-caption"></p>
  </div>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0 24px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.photo {
  margin: 0;
}

.photo img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}

.photo {
  transition: transform 0.3s;
  cursor: pointer;
}

.photo:hover {
  transform: scale(1.05);
}

figcaption {
  text-align: center;
  padding: 4px;
}

.filters {
  margin-bottom: 16px;
}

.filters button {
  padding: 8px 16px;
  border: 2px solid #1d2433;
  border-radius: 20px;
  background-color: white;
  cursor: pointer;
}

.filters .active {
  background-color: #1d2433;
  color: white;
}

.hidden {
  display: none;
}

#viewer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
}

#viewer.hidden {
  display: none;
}

#big {
  max-width: 80%;
  max-height: 60vh;
  border-radius: 12px;
}

#close {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 24px;
}
--- solution_js
const buttons = document.querySelectorAll(".filters button");
const photos = document.querySelectorAll(".photo");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const b of buttons) {
      b.classList.remove("active");
    }
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    for (const photo of photos) {
      if (filter === "all" || photo.getAttribute("data-category") === filter) {
        photo.classList.remove("hidden");
      } else {
        photo.classList.add("hidden");
      }
    }
  });
}

const viewer = document.querySelector("#viewer");
const big = document.querySelector("#big");
const bigCaption = document.querySelector("#big-caption");
let currentIndex = 0;

function openPhoto(index) {
  currentIndex = index;
  const photo = photos[index];
  big.src = photo.querySelector("img").src;
  big.alt = photo.querySelector("img").alt;
  bigCaption.textContent = photo.querySelector("figcaption").textContent;
  viewer.classList.remove("hidden");
}

for (let i = 0; i < photos.length; i++) {
  photos[i].addEventListener("click", () => openPhoto(i));
}

document.querySelector("#close").addEventListener("click", () => {
  viewer.classList.add("hidden");
});
```

```exercise
--- title
Next and close
--- file
js
--- steps
1. In **index.html**, add `<button id="next-photo">Next ›</button>` inside the viewer.
2. In **app.js**, when it's clicked, open the next photo: `openPhoto((currentIndex + 1) % photos.length)`. The `%` makes it go back to the first photo after the last one.
3. Close the viewer when the **Escape** key is pressed (`keydown` on `document`, `event.key === "Escape"`).
--- tests
const shown = () => getComputedStyle(find("#viewer")).display !== "none";
test("Next shows the next photo", () => { findAll(".photo")[1].click(); find("#next-photo").click(); check(find("#big").src.endsWith(findAll(".photo")[2].querySelector("img").getAttribute("src")), "openPhoto(currentIndex + 1)"); });
test("After the last photo, Next goes back to the first", () => { const all = findAll(".photo"); all[all.length - 1].click(); find("#next-photo").click(); check(find("#big").src.endsWith(all[0].querySelector("img").getAttribute("src")), "Use % photos.length to go back to 0"); });
test("Pressing Escape closes the big view", () => { findAll(".photo")[0].click(); document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); check(!shown(), "Listen for keydown and check event.key === \"Escape\""); });
--- hint
`5 % 5` is `0`, so `(4 + 1) % 5` takes you back to photo 0.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My Photo Gallery</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My Photo Gallery</h1>
    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="animals">Animals</button>
      <button data-filter="robots">Robots</button>
      <button data-filter="places">Places</button>
    </div>
    <div class="gallery">
      <figure class="photo" data-category="animals">
        <img src="cat.jpg" alt="A cat">
        <figcaption>Cat</figcaption>
      </figure>
      <figure class="photo" data-category="animals">
        <img src="dog.png" alt="A dog">
        <figcaption>Dog</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="robot.png" alt="A robot">
        <figcaption>Robot</figcaption>
      </figure>
      <figure class="photo" data-category="robots">
        <img src="me.png" alt="A robot friend">
        <figcaption>Robot friend</figcaption>
      </figure>
      <figure class="photo" data-category="places">
        <img src="boat.jpg" alt="A boat at sea">
        <figcaption>Boat at sea</figcaption>
      </figure>
    </div>
  </main>

  <div id="viewer" class="hidden">
    <button id="close">✕</button>
    <img id="big" src="" alt="">
    <p id="big-caption"></p>
    <button id="next-photo">Next ›</button>
  </div>

  <script src="app.js"></script>
</body>
</html>
--- solution_js
const buttons = document.querySelectorAll(".filters button");
const photos = document.querySelectorAll(".photo");

for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const b of buttons) {
      b.classList.remove("active");
    }
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    for (const photo of photos) {
      if (filter === "all" || photo.getAttribute("data-category") === filter) {
        photo.classList.remove("hidden");
      } else {
        photo.classList.add("hidden");
      }
    }
  });
}

const viewer = document.querySelector("#viewer");
const big = document.querySelector("#big");
const bigCaption = document.querySelector("#big-caption");
let currentIndex = 0;

function openPhoto(index) {
  currentIndex = index;
  const photo = photos[index];
  big.src = photo.querySelector("img").src;
  big.alt = photo.querySelector("img").alt;
  bigCaption.textContent = photo.querySelector("figcaption").textContent;
  viewer.classList.remove("hidden");
}

for (let i = 0; i < photos.length; i++) {
  photos[i].addEventListener("click", () => openPhoto(i));
}

document.querySelector("#close").addEventListener("click", () => {
  viewer.classList.add("hidden");
});

document.querySelector("#next-photo").addEventListener("click", () => {
  openPhoto((currentIndex + 1) % photos.length);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    viewer.classList.add("hidden");
  }
});
```
