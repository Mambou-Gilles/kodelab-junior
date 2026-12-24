---
number: 15
title: Proper DOM Magic
tagline: Build new things on your page with code!
status: full
minutes: 15
---

JavaScript can **find** anything on the page, **make new things** appear, and switch styles on and off. It's like magic!

## Find anything: `querySelector`

| Write | Finds |
| --- | --- |
| `"#score"` | the tag with `id="score"` |
| `".card"` | the first tag with `class="card"` |
| `"h2"` | the first `<h2>` |

```page
--- html
<h2>Shop</h2>
<p class="price">R20</p>
--- js
document.querySelector("h2").innerText = "Snack Shop";
document.querySelector(".price").innerText = "R15 (sale!)";
```

```try
--- title
Rename the player
--- steps
1. Type `document.querySelector(".name").innerText = "Captain Code";`
--- starter

--- tests
test('The name says "Captain Code"', () => expect(document.querySelector(".name").innerText).toBe("Captain Code"));
--- hint
Don't forget the dot in `".name"`.
--- solution
document.querySelector(".name").innerText = "Captain Code";
--- html
<h2 class="name">Player</h2>
```

```quiz
--- kind
choice
--- question
Which finds the first thing with the class `star`?
--- right
`document.querySelector(".star")`
--- wrong
`document.querySelector("star")`
`document.querySelector("#star")`
```

## Make something new

Three steps:

| Step | Code |
| --- | --- |
| 1. Make it | `const item = document.createElement("li");` |
| 2. Fill it | `item.innerText = "Defeat Boss";` |
| 3. Add it to the page | `list.appendChild(item);` |

```page
--- html
<h2>Quests</h2>
<ul id="todoList"></ul>
--- js
const list = document.querySelector("#todoList");
const item = document.createElement("li");
item.innerText = "Defeat Boss";
list.appendChild(item);
```

```try
--- title
Add a quest
--- steps
1. Type `const list = document.querySelector("#quests");`
2. Type `const item = document.createElement("li");`
3. Type `item.innerText = "Find the key";`
4. Type `list.appendChild(item);`
--- starter

--- tests
test('The list has "Find the key"', () => expect(document.querySelector("#quests li") && document.querySelector("#quests li").innerText).toBe("Find the key"));
--- hint
Type the four lines, one after another.
--- solution
const list = document.querySelector("#quests");
const item = document.createElement("li");
item.innerText = "Find the key";
list.appendChild(item);
--- html
<ul id="quests"></ul>
```

```quiz
--- kind
choice
--- question
Which makes a new `<li>`?
--- right
`document.createElement("li")`
--- wrong
`document.new("li")`
`"<li>".make()`
```

## Switch a style on and off

`classList.toggle("done")` adds the class `done`, or takes it away if it's already there.

```page
--- html
<style>
  .done { text-decoration: line-through; color: gray; }
</style>
<p id="job">Clean my room</p>
<button id="tick">Done!</button>
--- js
const job = document.querySelector("#job");
document.querySelector("#tick").addEventListener("click", () => {
  job.classList.toggle("done");
});
```

```quiz
--- kind
choice
--- question
Which switches the class `dark` on and off?
--- right
`document.body.classList.toggle("dark")`
--- wrong
`document.body.dark = true`
`toggle(dark)`
```

```quiz
--- kind
choice
--- question
Click the toggle button twice. Is the class on or off?
--- right
Off (on, then off again)
--- wrong
On
It breaks
```

## What you learned

- `querySelector("#id")`, `(".class")` or `("tag")` finds things.
- `createElement`, fill it, `appendChild`: makes new things.
- `classList.toggle("x")` switches a style on and off.

```exercise
--- title
Change the price
--- case
Sale! Find the thing with the class `price` and change it to `R10`.
--- steps
1. Use `querySelector(".price")` to change the price to `R10`.
--- starter

--- tests
test("The price says R10", () => expect(document.querySelector(".price").innerText).toBe("R10"));
--- hint
`document.querySelector(".price").innerText = "R10";`
--- solution
document.querySelector(".price").innerText = "R10";
--- html
<p class="price">R20</p>
```

```exercise
--- title
Find by id
--- case
You got rich! Find the thing with the id `coins` and change its text to `100 coins`.
--- steps
1. Use `querySelector("#coins")` to change the text to `100 coins`.
--- starter

--- tests
test('It says "100 coins"', () => expect(document.getElementById("coins").innerText).toBe("100 coins"));
--- hint
An id needs a `#`.
--- solution
document.querySelector("#coins").innerText = "100 coins";
--- html
<p id="coins">0 coins</p>
```

```exercise
--- title
New paragraph
--- case
Make something new! Make a `p` with the text `Hello!` and add it to `#box`.
--- steps
1. Make a `p` with `document.createElement("p")`.
2. Set its text to `Hello!`.
3. Add it to `#box` with `appendChild`.
--- starter

--- tests
test("#box has a paragraph saying Hello!", () => expect(document.querySelector("#box p") && document.querySelector("#box p").innerText).toBe("Hello!"));
--- hint
`document.querySelector("#box").appendChild(p);`
--- solution
const p = document.createElement("p");
p.innerText = "Hello!";
document.querySelector("#box").appendChild(p);
--- html
<div id="box"></div>
```

```exercise
--- title
Add the class
--- case
Make the title stand out: find `#title` and add the class `big` to it.
--- steps
1. Find `#title`.
2. Add the class `big` with `.classList.add("big")`.
--- starter

--- tests
test("#title has the class big", () => expect(document.querySelector("#title").classList.contains("big")).toBe(true));
--- hint
`document.querySelector("#title").classList.add("big");`
--- solution
document.querySelector("#title").classList.add("big");
--- html
<style>
  .big { font-size: 40px; }
</style>
<h1 id="title">Wow</h1>
```

```exercise
--- title
Toggle on click
--- case
A light switch! Every time `#lamp` is clicked, switch the class `on` on and off on `#lamp`.
--- steps
1. When `#lamp` is clicked, toggle the class `on` on `#lamp`.
--- starter

--- tests
test("One click adds the class on", () => { const l = document.querySelector("#lamp"); l.click(); expect(l.classList.contains("on")).toBe(true); });
test("Another click takes it off", () => { const l = document.querySelector("#lamp"); l.click(); expect(l.classList.contains("on")).toBe(false); });
--- hint
`lamp.addEventListener("click", () => { lamp.classList.toggle("on"); });`
--- solution
const lamp = document.querySelector("#lamp");
lamp.addEventListener("click", () => {
  lamp.classList.toggle("on");
});
--- html
<style>
  .on { background: yellow; }
</style>
<button id="lamp">💡</button>
```

```exercise
--- title
Challenge: animal list
--- case
Build a zoo list! Put `"lion"` and `"zebra"` in `animals`. For each one, make an `li` with its name and add it to `#zoo`.
--- steps
1. Make `animals` with `"lion"` and `"zebra"`.
2. Loop over them. For each one, make an `li`, set its text, and add it to `#zoo`.
--- starter

--- tests
test("#zoo lists lion and zebra", () => expect(Array.from(document.querySelectorAll("#zoo li")).map((li) => li.innerText)).toEqual(["lion", "zebra"]));
--- hint
Put the three steps (make, fill, add) **inside** `for (const a of animals) { }`.
--- solution
const animals = ["lion", "zebra"];
const zoo = document.querySelector("#zoo");
for (const a of animals) {
  const li = document.createElement("li");
  li.innerText = a;
  zoo.appendChild(li);
}
--- html
<ul id="zoo"></ul>
```
