---
number: 6
title: Photo Gallery
tagline: Show off your pictures!
status: full
minutes: 40
---

Build a photo gallery with filters and a big view! 🖼️

## What you'll build

| Part | Does |
| --- | --- |
| Grid | Photos in rows |
| Captions | Labels, and zoom on hover |
| Buttons | All, Animals, Robots, Places |
| Filter | Only show one kind |
| Big view | Click to see a photo big |
| Next | Go to the next photo |

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

## The trick

`.hidden { display: none; }` hides things. JavaScript just adds or removes the class `hidden`.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| Grid | [CSS Topic 12](#css-12-grid) |
| Classes in JavaScript | [JavaScript Topic 15](#15-dom-magic) |

## Make it your own

Add a Previous button!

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
1. In **index.html**: `<main>`, `<h1>My Photo Gallery</h1>`, `<div class="gallery">`
2. Add 5 photos like this: `<figure class="photo" data-category="animals"><img src="cat.jpg" alt="A cat"></figure>`
3. Use: cat.jpg (animals), dog.png (animals), robot.png (robots), me.png (robots), boat.jpg (places).
4. Close `</div>` and `</main>`.
5. In **style.css**: `.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }`
6. And: `.photo img { width: 100%; height: 150px; object-fit: cover; border-radius: 12px; }`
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
1. Under each `<img>`, add a label like `<figcaption>Cat</figcaption>`
2. In **style.css**: `.photo { transition: transform 0.3s; }`
3. And: `.photo:hover { transform: scale(1.05); }`
4. And: `figcaption { text-align: center; }`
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
1. Above `<div class="gallery">`, type `<div class="filters">`
2. Then: `<button data-filter="all" class="active">All</button>`
3. Then: `<button data-filter="animals">Animals</button>`, `<button data-filter="robots">Robots</button>`, `<button data-filter="places">Places</button>` and `</div>`
4. In **style.css**: `.filters button { padding: 8px 16px; border-radius: 20px; background-color: white; }`
5. And: `.filters .active { background-color: #1d2433; color: white; }`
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
--- prompt
Type this in **app.js**:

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

And in **style.css**: `.hidden { display: none; }`
--- steps
1. Type the code above.
2. Press **Show my page** and click **Animals**!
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
--- prompt
1) In **index.html**, after `</main>`, add:

      <div id="viewer" class="hidden">
        <button id="close">✕</button>
        <img id="big" src="" alt="">
        <p id="big-caption"></p>
      </div>

2) In **style.css**, add:

    #viewer { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.85); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; }
    #viewer.hidden { display: none; }
    #big { max-width: 80%; max-height: 60vh; }

3) At the end of **app.js**, add:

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
--- steps
1. Do the 3 parts above.
2. Click a photo, then click ✕!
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
--- prompt
1) In **index.html**, inside the viewer (before `</div>`), add `<button id="next-photo">Next ›</button>`

2) At the end of **app.js**, add:

    document.querySelector("#next-photo").addEventListener("click", () => {
      openPhoto((currentIndex + 1) % photos.length);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        viewer.classList.add("hidden");
      }
    });
--- steps
1. Do the 2 parts above.
2. Open a photo and click **Next** many times!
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
