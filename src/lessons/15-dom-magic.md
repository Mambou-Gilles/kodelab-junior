---
number: 15
title: Proper DOM Magic
tagline: Find, build and remove page elements with code.
status: full
minutes: 55
---

The card shows a robot wizard pulling new list items out of thin air and dropping them onto the page. In Topic 14 you changed elements that were already in the HTML. Now you'll **find** elements in smarter ways, **build brand-new ones** from code, **remove** them, and switch styles on and off with classes. By the end, you'll build a working to-do list.

## `querySelector`: find anything

`getElementById` only finds by id. `document.querySelector()` finds the **first** element that matches any CSS selector, the same selectors you'd use in a stylesheet:

| Selector | Finds |
| --- | --- |
| `"#score"` | the element with `id="score"` |
| `".card"` | the first element with `class="card"` |
| `"h2"` | the first `<h2>` |
| `"#menu li"` | the first `<li>` inside `#menu` |

```page
--- html
<h2>Shop</h2>
<p class="price">R20</p>
<p class="price">R35</p>
--- js
const firstPrice = document.querySelector(".price");
console.log(firstPrice.innerText); // R20

const heading = document.querySelector("h2");
heading.innerText = "Snack Shop";
```

Don't forget the `#` for ids and the `.` for classes in `querySelector`. (`getElementById` is the one that doesn't use `#`.)

```quiz
--- kind
choice
--- question
Which line finds the first element with the class `card`?
--- right
`document.querySelector(".card")`
--- wrong
`document.querySelector("card")`
`document.getElementById(".card")`
--- why
`querySelector` uses CSS selectors: `.` for a class, `#` for an id.
```

```quiz
--- kind
choice
--- question
What does `document.querySelector("#menu li")` find?
--- right
The first `<li>` inside the element with id `menu`
--- wrong
Every `<li>` on the page
The element with id `menu li`
```

## `querySelectorAll`: find them all

`querySelectorAll()` finds **every** match and gives you a list. Loop over it with `for...of` or `.forEach`:

```page
--- html
<ul>
  <li class="fruit">apple</li>
  <li class="fruit">mango</li>
  <li class="fruit">kiwi</li>
</ul>
--- js
const fruits = document.querySelectorAll(".fruit");
console.log(fruits.length); // 3

fruits.forEach((li) => {
  li.innerText = li.innerText.toUpperCase();
});
```

```try
--- title
Star every item
--- steps
1. Find every `li` inside `#tasks` with `querySelectorAll`.
2. Loop over them and add `"⭐ "` to the start of each one's text.
--- starter

--- tests
test("Every item starts with a star", () => expect(Array.from(document.querySelectorAll("#tasks li")).map((li) => li.innerText)).toEqual(["⭐ Feed the cat", "⭐ Do homework", "⭐ Practise piano"]));
test("You used querySelectorAll", () => check(source().includes("querySelectorAll"), "Use document.querySelectorAll(\"#tasks li\")"));
--- hint
`li.innerText = "⭐ " + li.innerText;` inside the loop.
--- solution
const items = document.querySelectorAll("#tasks li");
items.forEach((li) => {
  li.innerText = "⭐ " + li.innerText;
});
--- html
<ul id="tasks">
  <li>Feed the cat</li>
  <li>Do homework</li>
  <li>Practise piano</li>
</ul>
```

```quiz
--- kind
choice
--- question
What does `document.querySelectorAll("p")` give you?
--- right
A list of every `<p>` on the page
--- wrong
Only the first `<p>`
The number of paragraphs
```

## `classList`: switch styles on and off

Instead of changing lots of `.style` properties one by one, the best way is to write the look once in CSS, as a **class**, and then add or remove the class with JavaScript:

| Method | Does |
| --- | --- |
| `el.classList.add("x")` | adds the class |
| `el.classList.remove("x")` | removes it |
| `el.classList.toggle("x")` | adds it if missing, removes it if there |
| `el.classList.contains("x")` | `true` if it has the class |

```page
--- html
<style>
  .done { text-decoration: line-through; color: gray; }
</style>
<p id="job">Clean my room</p>
<button id="tick">Done / not done</button>
--- js
const job = document.querySelector("#job");
document.querySelector("#tick").addEventListener("click", () => {
  job.classList.toggle("done");
  console.log(job.classList.contains("done"));
});
```

Classes keep the look in the CSS, where it belongs, and make your JavaScript short.

```try
--- title
Highlight on click
--- steps
1. Find the paragraph `#note`.
2. When it's clicked, toggle the class `highlight` on it.
--- starter

--- tests
test("One click adds the highlight class", () => { const n = document.querySelector("#note"); n.click(); expect(n.classList.contains("highlight")).toBe(true); });
test("A second click removes it", () => { const n = document.querySelector("#note"); n.click(); expect(n.classList.contains("highlight")).toBe(false); });
--- hint
`note.classList.toggle("highlight");` inside a click listener.
--- solution
const note = document.querySelector("#note");
note.addEventListener("click", () => {
  note.classList.toggle("highlight");
});
--- html
<style>
  .highlight { background: yellow; }
</style>
<p id="note">Click me to highlight</p>
```

```quiz
--- kind
fill
--- question
Fill in the method that switches the class on and off.
--- code
button.addEventListener("click", () => {
  document.body.classList.___("dark");
});
--- right
`toggle`
--- wrong
`add`
`switch`
```

## Building new elements

Making a new element takes three steps:

1. **Create** it: `document.createElement("li")`. It exists, but it isn't on the page yet.
2. **Fill** it: set its text, classes and so on.
3. **Add** it to the page: `parent.appendChild(newElement)` puts it at the end of `parent`.

This is the card's example:

```page
--- html
<h2>Quests</h2>
<ul id="todoList"></ul>
--- js
const list = document.querySelector("#todoList");
const item = document.createElement("li");
item.innerText = "Defeat Boss";
item.classList.add("quest");
list.appendChild(item);

console.log(item.innerText); // Defeat Boss
```

```try
--- title
Add a quest
--- steps
1. Find `#quests`.
2. Create an `li`, set its text to `Find the key`, and add the class `quest`.
3. Append it to `#quests`.
--- starter

--- tests
test('The list has a new item "Find the key"', () => { const lis = document.querySelectorAll("#quests li"); expect(lis.length).toBe(2); expect(lis[1].innerText).toBe("Find the key"); });
test("The new item has the class quest", () => expect(document.querySelectorAll("#quests li")[1].classList.contains("quest")).toBe(true));
test("You used createElement and appendChild", () => check(source().includes("createElement") && source().includes("appendChild"), "Create with document.createElement(\"li\"), add with appendChild"));
--- hint
Follow the three steps in the card's example.
--- solution
const quests = document.querySelector("#quests");
const item = document.createElement("li");
item.innerText = "Find the key";
item.classList.add("quest");
quests.appendChild(item);
--- html
<ul id="quests">
  <li>Talk to the wizard</li>
</ul>
```

```quiz
--- kind
choice
--- question
In which order do you add a new item to a list?
--- right
`createElement`, set its text, then `appendChild` it to the list
--- wrong
`appendChild` first, then `createElement`
Just write the text inside `document`
```

## Building a list from data

Here's where arrays (Topic 9) and the DOM meet. Loop over the data, and build one element per item:

```page
--- html
<h3>High scores</h3>
<ol id="scores"></ol>
--- js
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 },
  { name: "Cleo", score: 80 }
];
const list = document.querySelector("#scores");

for (const p of players) {
  const li = document.createElement("li");
  li.innerText = `${p.name}: ${p.score}`;
  list.appendChild(li);
}
```

Most websites work this way: data comes in, and code turns it into elements.

```quiz
--- kind
choice
--- question
You have an array of 5 names and want 5 `<li>` items. What do you use?
--- right
A loop that creates and appends one `<li>` per name
--- wrong
One `createElement` for the whole array
`console.log` for each name
```

```quiz
--- kind
choice
--- question
Before building the list again, why do you often set `list.innerHTML = ""`?
--- right
To clear the old items so they don't appear twice
--- wrong
To make the list red
To stop the loop
```

## Removing elements

`.remove()` takes an element off the page:

```page
--- html
<p id="ad">📢 Annoying advert!</p>
<button id="close">Close advert</button>
--- js
document.querySelector("#close").addEventListener("click", () => {
  document.querySelector("#ad").remove();
});
```

To empty a whole list in one go, set its `innerHTML` to `""`.

```quiz
--- kind
choice
--- question
Which line removes `item` from the page?
--- right
`item.remove();`
--- wrong
`item.delete();`
`item = null;`
--- why
`remove()` takes the element off the page.
```

```quiz
--- kind
choice
--- question
A "Delete" button sits inside each `<li>`. In its click listener, what is the easiest way to remove that `<li>`?
--- right
`button.parentElement.remove()`
--- wrong
`document.remove(button)`
`button.textContent = ""`
```

## Forms: reading what was typed

When a form is sent (by clicking its button or pressing Enter), it fires a `submit` event. Normally the browser then reloads the page, which would wipe everything! Call `event.preventDefault()` to stop that:

```page
--- html
<form id="addForm">
  <input id="newItem" placeholder="New item">
  <button>Add</button>
</form>
<ul id="list"></ul>
--- js
const form = document.querySelector("#addForm");
const input = document.querySelector("#newItem");
const list = document.querySelector("#list");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const li = document.createElement("li");
  li.innerText = input.value;
  list.appendChild(li);
  input.value = ""; // empty the box, ready for the next one
});
```

```quiz
--- kind
fill
--- question
Fill in the gap so the page doesn't reload when the form is sent.
--- code
form.addEventListener("submit", (e) => {
  e.___();
  console.log(input.value);
});
--- right
`preventDefault`
--- wrong
`stop`
`remove`
```

```quiz
--- kind
choice
--- question
Which event fires when a form is sent?
--- right
`submit`
--- wrong
`send`
`click`
```

## Common mistakes

**1. Missing `#` or `.`.** `querySelector("score")` looks for a `<score>` tag. Use `"#score"` or `".score"`.

**2. Forgetting to append.** `createElement` makes the element, but nothing shows until you `appendChild` it.

**3. Treating `querySelectorAll` like one element.** It's a list: `items.innerText = ...` does nothing useful. Loop over it.

**4. Writing `"#done"` in classList.** `classList.add("done")`: no dot, no hash.

**5. Forgetting `preventDefault()` on a form.** The page reloads and your changes vanish.

```quiz
--- kind
choice
--- question
Why does `items.addEventListener(...)` fail when `items` comes from `querySelectorAll`?
--- right
It is a list: loop over it and add a listener to each element
--- wrong
`querySelectorAll` returns text
Lists can't have events, ever
```

```quiz
--- kind
choice
--- question
Which line adds the class `done`, keeping the other classes?
--- right
`el.classList.add("done")`
--- wrong
`el.className = "done"`
`el.class = "done"`
```

## Recap

- `querySelector(selector)` finds the first match; `querySelectorAll` finds them all.
- `classList.add / remove / toggle / contains` switch CSS classes.
- Build: `createElement`, fill it, then `appendChild`.
- `.remove()` deletes an element.
- Forms: listen for `submit` and call `event.preventDefault()`.

```exercise
--- title
Find by class
--- case
A comic site shows the hero's name in an element with the class `name`. The hero just got promoted: use `querySelector` to find that element and change its text to `Captain Code`.
--- steps
1. Use `querySelector` to find the element with the class `name`.
2. Change its text to `Captain Code`.
--- starter

--- tests
test('The name says "Captain Code"', () => expect(document.querySelector(".name").innerText).toBe("Captain Code"));
test("You used querySelector", () => check(source().includes("querySelector"), "Use document.querySelector(\".name\")"));
--- hint
Classes start with a dot: `".name"`.
--- solution
document.querySelector(".name").innerText = "Captain Code";
--- html
<div class="card">
  <h2 class="name">Player</h2>
  <p>Level 1</p>
</div>
```

```exercise
--- title
Fix the selector
--- case
This game code crashes because it can't find the coin counter: the selector is missing something. Fix it so it finds the element with the id `coins`.
--- prompt
This code crashes: it can't find the element.
--- steps
1. Fix the selector so it finds the element with the id `coins`.
--- starter
const coins = document.querySelector("coins");
coins.innerText = "100 coins";
--- tests
test('It shows "100 coins"', () => expect(document.getElementById("coins").innerText).toBe("100 coins"));
--- hint
An id needs a `#` in `querySelector`.
--- solution
const coins = document.querySelector("#coins");
coins.innerText = "100 coins";
--- html
<p id="coins">0 coins</p>
```

```exercise
--- title
Count the stars
--- case
A review page shows a row of star elements, all with the class `star`. Use `querySelectorAll` to find every one, and print how many there are.
--- steps
1. Use `querySelectorAll` to find every element with the class `star`.
2. Print how many there are.
--- starter

--- tests
test("The console prints 4", () => expect(logged()).toEqual(["4"]));
--- hint
`document.querySelectorAll(".star").length`
--- solution
const stars = document.querySelectorAll(".star");
console.log(stars.length);
--- html
<span class="star">⭐</span>
<span class="star">⭐</span>
<span>🌙</span>
<span class="star">⭐</span>
<span class="star">⭐</span>
```

```exercise
--- title
Mark as done
--- case
All the chores are finished! Find every `li` inside `#chores` and add the class `done` to all of them.
--- steps
1. Find every `li` in `#chores`.
2. Add the class `done` to all of them.
--- starter

--- tests
test("Every chore has the class done", () => expect(Array.from(document.querySelectorAll("#chores li")).every((li) => li.classList.contains("done"))).toBe(true));
--- hint
Loop and use `li.classList.add("done");`
--- solution
const chores = document.querySelectorAll("#chores li");
chores.forEach((li) => li.classList.add("done"));
--- html
<style>
  .done { text-decoration: line-through; }
</style>
<ul id="chores">
  <li>Wash dishes</li>
  <li>Walk the dog</li>
</ul>
```

```exercise
--- title
Toggle the menu
--- case
A phone-style menu opens and closes. Each time `#menuBtn` is clicked, toggle the class `hidden` on `#menu`.
--- steps
1. When `#menuBtn` is clicked, toggle the class `hidden` on `#menu`.
--- starter

--- tests
test("One click hides the menu", () => { document.querySelector("#menuBtn").click(); expect(document.querySelector("#menu").classList.contains("hidden")).toBe(true); });
test("Another click shows it again", () => { document.querySelector("#menuBtn").click(); expect(document.querySelector("#menu").classList.contains("hidden")).toBe(false); });
--- hint
`menu.classList.toggle("hidden");` inside a click listener.
--- solution
const menu = document.querySelector("#menu");
document.querySelector("#menuBtn").addEventListener("click", () => {
  menu.classList.toggle("hidden");
});
--- html
<style>
  .hidden { display: none; }
</style>
<button id="menuBtn">☰ Menu</button>
<ul id="menu">
  <li>Home</li>
  <li>Games</li>
</ul>
```

```exercise
--- title
New paragraph
--- case
Prove JavaScript can build pages: create a new `p` element with the text `I was made by JavaScript!` and add it into `#box`.
--- steps
1. Create a `p` element with the text `I was made by JavaScript!`.
2. Append it to `#box`.
--- starter

--- tests
test("#box has the new paragraph", () => expect(document.querySelector("#box p") && document.querySelector("#box p").innerText).toBe("I was made by JavaScript!"));
--- hint
`const p = document.createElement("p");`
--- solution
const p = document.createElement("p");
p.innerText = "I was made by JavaScript!";
document.querySelector("#box").appendChild(p);
--- html
<div id="box"></div>
```

```exercise
--- title
List from an array
--- case
A zoo website builds its list from data. Make `animals` holding `"lion"`, `"zebra"` and `"giraffe"`, and for each animal create an `li` with its name inside `#zoo`.
--- steps
1. Create `animals` holding `"lion"`, `"zebra"` and `"giraffe"`.
2. For each animal, create an `li` with its name and append it to `#zoo`.
--- starter

--- tests
test("#zoo lists the three animals", () => expect(Array.from(document.querySelectorAll("#zoo li")).map((li) => li.innerText)).toEqual(["lion", "zebra", "giraffe"]));
--- hint
Loop with `for (const a of animals)`, and create one `li` inside the loop.
--- solution
const animals = ["lion", "zebra", "giraffe"];
const zoo = document.querySelector("#zoo");
for (const a of animals) {
  const li = document.createElement("li");
  li.innerText = a;
  zoo.appendChild(li);
}
--- html
<h3>My zoo</h3>
<ul id="zoo"></ul>
```

```exercise
--- title
Close the advert
--- case
An annoying advert has a close button. When `#close` is clicked, remove `#ad` from the page completely.
--- steps
1. When `#close` is clicked, remove `#ad` from the page.
--- starter

--- tests
test("Before clicking, the advert is there", () => check(document.querySelector("#ad") !== null, "Only remove the advert inside the click handler."));
test("After clicking, the advert is gone", () => { document.querySelector("#close").click(); expect(document.querySelector("#ad")).toBe(null); });
--- hint
`document.querySelector("#ad").remove();` inside a click listener.
--- solution
document.querySelector("#close").addEventListener("click", () => {
  document.querySelector("#ad").remove();
});
--- html
<p id="ad">📢 Buy now!</p>
<button id="close">✖ Close</button>
```

```exercise
--- title
Fix the form
--- case
In a real browser, this sign-up form reloads the page when it's sent, so the thank-you message vanishes before anyone can read it. One line is missing in the submit handler: add `event.preventDefault()`, which stops the page from reloading.
--- prompt
In a real browser, this form reloads the page when sent, and the message vanishes. One line is missing.
--- steps
1. Add the line that stops the page from reloading.
--- starter
const form = document.querySelector("#signup");
form.addEventListener("submit", (event) => {
  document.querySelector("#thanks").innerText = "Thanks for signing up!";
});
--- tests
test("Sending the form shows the thanks message", () => { sendForm(document.querySelector("#signup")); expect(document.querySelector("#thanks").innerText).toBe("Thanks for signing up!"); });
test("You stopped the page reloading", () => check(source().includes("event.preventDefault()"), "Add event.preventDefault(); at the start of the handler."));
--- hint
`event.preventDefault();`
--- solution
const form = document.querySelector("#signup");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#thanks").innerText = "Thanks for signing up!";
});
--- html
<form id="signup">
  <input name="email" placeholder="Email">
  <button>Sign up</button>
</form>
<p id="thanks"></p>
```

```exercise
--- title
Challenge: to-do list
--- case
Build a to-do list. When the form `#todoForm` is sent, stop the page reloading with `preventDefault()`. If the input `#todoText` is empty after `trim()`, do nothing; otherwise add an `li` with the text to `#todos` and empty the input. Clicking an `li` toggles the class `done` on it.
--- steps
1. When the form `#todoForm` is sent, stop the page reloading.
2. If the input `#todoText` is empty (after `trim()`), do nothing.
3. Otherwise, create an `li` with the text, and append it to `#todos`. Then empty the input.
4. When an `li` is clicked, toggle the class `done` on it.
--- starter

--- tests
test("Sending adds the item and empties the box", () => { const t = document.querySelector("#todoText"); t.value = "Read a book"; sendForm(document.querySelector("#todoForm")); const lis = document.querySelectorAll("#todos li"); expect(lis.length).toBe(1); expect(lis[0].innerText).toBe("Read a book"); expect(t.value).toBe(""); });
test("An empty box adds nothing", () => { document.querySelector("#todoText").value = "   "; sendForm(document.querySelector("#todoForm")); expect(document.querySelectorAll("#todos li").length).toBe(1); });
test("Clicking an item marks it done", () => { const li = document.querySelector("#todos li"); li.click(); expect(li.classList.contains("done")).toBe(true); });
test("You used preventDefault", () => check(source().includes("preventDefault()"), "Call event.preventDefault() in the submit handler."));
--- hint
Add the click listener to each new `li` right after you create it. Use `return;` to stop early when the box is empty.
--- solution
const form = document.querySelector("#todoForm");
const text = document.querySelector("#todoText");
const todos = document.querySelector("#todos");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = text.value.trim();
  if (value === "") {
    return;
  }
  const li = document.createElement("li");
  li.innerText = value;
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });
  todos.appendChild(li);
  text.value = "";
});
--- html
<style>
  .done { text-decoration: line-through; color: gray; }
</style>
<form id="todoForm">
  <input id="todoText" placeholder="What do you need to do?">
  <button>Add</button>
</form>
<ul id="todos"></ul>
```
