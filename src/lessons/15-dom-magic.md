---
number: 15
title: Proper DOM Magic
tagline: Building, styling and controlling real pages.
status: starter
---

## The big idea

`querySelector()` finds any element using CSS selectors like `.card` or `#id`. `classList` adds, removes or toggles CSS classes. With `createElement()` and `appendChild()` you can build brand-new elements and add them to the page.

## The card's example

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

console.log(item.innerText); // "Defeat Boss"
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to load your page and try it, then **Check**.
--- starter
// Type the example here

--- tests
test("A new list item says \"Defeat Boss\"", () => expect(document.querySelector("#todoList li") && document.querySelector("#todoList li").innerText).toBe("Defeat Boss"));
test("The item has the class \"quest\"", () => expect(document.querySelector("#todoList li").classList.contains("quest")).toBe(true));
test("Your console prints \"Defeat Boss\"", () => expect(logged()).toEqual(["Defeat Boss"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const list = document.querySelector("#todoList");
const item = document.createElement("li");
item.innerText = "Defeat Boss";
item.classList.add("quest");
list.appendChild(item);

console.log(item.innerText); // "Defeat Boss"
--- html
<h2>Quests</h2>
<ul id="todoList"></ul>
```

## Coming in the full lesson

- querySelectorAll() and looping over many elements
- Removing elements, and why classList beats editing styles
- Building a list from an array of data
- Forms and reading what the user typed
- Practice: a working to-do list

[Open the playground](#playground)
