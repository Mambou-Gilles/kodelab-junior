---
number: 18
title: Async & APIs
tagline: Get live data from the internet without freezing the page.
status: full
minutes: 50
---

The card shows a robot sending a message to a far-away server and waiting for a joke to come back. Weather apps, games with leaderboards, maps and chat apps all **ask other computers for data**. The service you ask is called an **API**. The answer takes time to travel, so JavaScript needs a way to wait for it without freezing the page. That's what `async` and `await` are for.

> This sandbox has a **pretend server** for the example addresses on the cards, so the code works exactly as printed:
>
> | Address | Gives back |
> | --- | --- |
> | `https://api.example.com/joke` | a random joke: `{ setup, punchline }` |
> | `https://api.example.com/player` | a player: `{ name, level, coins }` |
> | `https://api.example.com/scores` | a list of `{ name, score }` |
> | `https://api.example.com/weather` | `{ city, temp, sky }` |
> | `https://api.example.com/quote` | `{ text, author }` |
>
> Each answer takes about half a second, like a real server.

## What is an API?

An **API** (Application Programming Interface) is a door into another program that your code can knock on. You send a **request** to a web address, and the server sends back a **response**, usually with data in JSON (Topic 17).

Think of a restaurant. You (the code) don't go into the kitchen (the server). You ask the waiter (the API) for a dish from the menu (the documentation), and the waiter brings it back.

```quiz
--- kind
choice
--- question
What is a web API?
--- right
An address your code can ask for data, like weather or jokes
--- wrong
A kind of HTML tag
A CSS colour
```

```quiz
--- kind
choice
--- question
What format do most web APIs send their data in?
--- right
JSON
--- wrong
MP3
JPG
```

## Synchronous vs asynchronous

Most code is **synchronous**: each line finishes before the next one starts. But a request over the internet might take a second or more. If JavaScript stopped and waited, the whole page would freeze: no clicking, no scrolling.

So requests are **asynchronous**: JavaScript sends the request, carries on with other work, and deals with the answer when it arrives. You've seen this already with `setTimeout` (Topic 16): the code after it runs first.

```quiz
--- kind
choice
--- question
Why is fetching data "asynchronous"?
--- right
It takes time, so the rest of the code carries on while it waits
--- wrong
It happens before the page loads
It only works at night
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
--- right
`1` then `3` then `2`
--- wrong
`1` then `2` then `3`
`2` then `1` then `3`
```

## `fetch` and promises

```video
--- src
promises.mp4
--- title
A promise is a ticket for later
--- length
1 min 35 s
```

`fetch(address)` sends a request. It doesn't give you the answer straight away, because the answer isn't there yet. Instead it gives you a **promise**: an object that says "I'll have the answer later".

```js run
const p = fetch("https://api.example.com/player");
console.log(p); // a Promise: the answer isn't here yet
```

To get the answer out of a promise, you **await** it.

```quiz
--- kind
choice
--- question
What does `fetch(url)` give back straight away?
--- right
A promise: a "ticket" for an answer that comes later
--- wrong
The data itself
An HTML page
```

```quiz
--- kind
choice
--- question
What does a promise do when the answer arrives?
--- right
It is fulfilled, and your code can use the result
--- wrong
It deletes itself
It reloads the page
```

## `async` and `await`

```video
--- src
timers-async.mp4
--- title
Why does the console print in a strange order?
--- length
1 min 20 s
```

`await` means "wait here until this promise has its answer, then give it to me". It only works inside a function marked `async`:

```js run
async function getPlayer() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.name);  // Alex
  console.log(data.level); // 7
}

getPlayer();
console.log("This prints first!");
```

Two steps, two `await`s:

| Line | What it does |
| --- | --- |
| `await fetch(url)` | waits for the **response** (status, headers…) to arrive |
| `await res.json()` | waits for the body to be read and turned from JSON into an object |

While `getPlayer` waits, the rest of the program carries on. That's why "This prints first!" appears before Alex.

Here's the card's example. Run it a few times for different jokes:

```js run
async function getJoke() {
  const res = await fetch("https://api.example.com/joke");
  const data = await res.json();
  console.log(data.setup);
  console.log(data.punchline);
}

getJoke();
```

```try
--- title
Today's weather
--- steps
1. Write an `async` function `getWeather`.
2. Inside, `fetch` `https://api.example.com/weather` and turn the response into an object with `.json()`.
3. Print `` `${data.city}: ${data.temp} degrees` ``.
4. Call `getWeather()`.
--- starter

--- tests
test('It prints "Cape Town: 22 degrees"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Cape Town: 22 degrees"]); });
test("You used async and await", () => check(source().includes("async") && source().includes("await"), "Mark the function async, and await fetch and .json()"));
--- hint
Copy the shape of `getPlayer`, with the weather address.
--- solution
async function getWeather() {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  console.log(`${data.city}: ${data.temp} degrees`);
}

getWeather();
```

```quiz
--- kind
fill
--- question
Fill in the word that waits for the promise.
--- code
async function getJoke() {
  let res = ___ fetch("https://api.example.com/joke");
  let data = await res.json();
  console.log(data);
}
--- right
`await`
--- wrong
`async`
`wait`
```

## The old way: `.then()`

Before `async` / `await` existed, people used `.then()` on promises. You'll see it in older code and tutorials, so it's good to recognise:

```js run
fetch("https://api.example.com/player")
  .then((res) => res.json())
  .then((data) => console.log(data.coins)); // 120
```

Each `.then` runs when the step before it is finished. It works the same as `await`, but long chains get hard to read. In your own code, use `async` / `await`.

```quiz
--- kind
choice
--- question
Which does the same as `let data = await res.json()`?
--- right
`res.json().then((data) => { ... })`
--- wrong
`res.json(data)`
`res.then.json()`
```

```quiz
--- kind
choice
--- question
Why do many people prefer `await` to `.then()`?
--- right
The code reads top to bottom, like normal code
--- wrong
`.then()` doesn't work any more
`await` is faster
```

## Getting a value back

An `async` function can `return` a value. But because it's async, calling it gives you a **promise** of that value, so you `await` it too:

```js run
async function getCoins() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  return data.coins;
}

async function main() {
  const coins = await getCoins();
  console.log(`You have ${coins} coins`); // You have 120 coins
}

main();
```

```quiz
--- kind
choice
--- question
What does an `async` function always return?
--- right
A promise
--- wrong
A number
Nothing at all
```

```quiz
--- kind
choice
--- question
How do you get the value from `async function getName()` inside another async function?
--- right
`let name = await getName();`
--- wrong
`let name = getName;`
`let name = getName().value;`
```

## Data that's a list

Many APIs send back an array. Everything from Topics 9 and 12 works on it:

```js run
async function showTop() {
  const res = await fetch("https://api.example.com/scores");
  const scores = await res.json();
  const best = scores.reduce((a, b) => (b.score > a.score ? b : a));
  console.log(`${scores.length} players, best is ${best.name}`); // 3 players, best is Cleo
}

showTop();
```

```quiz
--- kind
choice
--- question
An API sends `{ "scores": [5, 9, 7] }`. How do you get the first score?
--- right
`data.scores[0]`
--- wrong
`data[0]`
`data.scores.first`
```

```quiz
--- kind
choice
--- question
How do you show every score from that list?
--- right
Loop over `data.scores`
--- wrong
Print `data` once
Call `fetch` once per score
```

## Showing data on the page

Put it all together with the DOM (Topic 14): click a button, fetch a joke, show it on the page. Notice the "Loading..." message while we wait:

```page
--- html
<button id="jokeBtn">Tell me a joke 😄</button>
<p id="setup"></p>
<p id="punchline"></p>
--- js
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");

document.getElementById("jokeBtn").addEventListener("click", async () => {
  setup.innerText = "Loading...";
  punchline.innerText = "";
  const res = await fetch("https://api.example.com/joke");
  const joke = await res.json();
  setup.innerText = joke.setup;
  punchline.innerText = joke.punchline;
});
```

An arrow function can be `async` too: `async () => { ... }`.

```try
--- title
Quote of the day
--- steps
1. When `#quoteBtn` is clicked, fetch `https://api.example.com/quote`.
2. Show the quote's `text` in `#quote` and its `author` in `#author`.
--- starter

--- tests
test("Clicking shows the quote and author", async () => { document.getElementById("quoteBtn").click(); await new Promise((r) => setTimeout(r, 900)); expect(document.getElementById("quote").innerText).toBe("Every expert was once a beginner."); expect(document.getElementById("author").innerText).toBe("Kodelab"); });
--- hint
The click handler must be `async () => { ... }` so you can use `await` inside it.
--- solution
const quote = document.getElementById("quote");
const author = document.getElementById("author");

document.getElementById("quoteBtn").addEventListener("click", async () => {
  const res = await fetch("https://api.example.com/quote");
  const data = await res.json();
  quote.innerText = data.text;
  author.innerText = data.author;
});
--- html
<button id="quoteBtn">New quote</button>
<p id="quote"></p>
<p id="author"></p>
```

```quiz
--- kind
choice
--- question
After `await`ing the data, how do you show the joke in `<p id="joke">`?
--- right
Set `document.getElementById("joke").textContent` to it
--- wrong
`console.log` it
Put it in `localStorage`
```

## Reading API documentation

Every real API has **documentation**: a page that lists its addresses and what each one gives back. Before using an API, read:

1. **The address** (sometimes called the *endpoint*), like `/joke`.
2. **What comes back**: which keys the JSON has, like `setup` and `punchline`.
3. **The rules**: some APIs need a free key, or limit how many requests you can make.

If you're not sure what the data looks like, print the whole thing first: `console.log(data)`.

```quiz
--- kind
choice
--- question
Where do you find which addresses an API has, and what they send back?
--- right
In the API's documentation
--- wrong
In your CSS file
In the browser's bookmarks
```

```quiz
--- kind
choice
--- question
What is an API key?
--- right
A secret code some APIs ask for, to know who is asking
--- wrong
The first letter of the data
A button on the keyboard
```

## Common mistakes

**1. `await` outside an `async` function.** It's an error. Put the code in an `async function`.

**2. Forgetting `await`.** Without it you get a Promise, not the data: `data.name` is `undefined`.

**3. Forgetting `.json()`.** The response isn't the data yet. `await res.json()` turns it into an object.

**4. Expecting the next line to wait.** Code after calling an async function runs straight away. Put the "after" code **inside** the async function.

**5. Wrong key names.** Print the data first and check the spelling: `data.punchline`, not `data.punchLine`.

```quiz
--- kind
choice
--- question
Why does this print a promise instead of the data?
--- code
let res = fetch(url);
console.log(res);
--- right
It is missing `await`
--- wrong
`fetch` is spelled wrong
`console.log` can't print data
```

```quiz
--- kind
choice
--- question
Why does `await` give an error here?
--- code
function load() { let res = await fetch(url); }
--- right
`await` only works inside an `async` function
--- wrong
`fetch` needs two inputs
`load` is a reserved word
```

## Recap

- An **API** is a service your code can ask for data, using a web address.
- `fetch(url)` sends a request and gives back a **promise**.
- `await` waits for a promise; it only works inside an `async` function.
- `const data = await res.json();` turns the JSON answer into an object.
- `.then()` is the older way to do the same thing.
- While waiting, show a "Loading..." message.

```exercise
--- title
Who's the player?
--- case
A game server knows who's logged in. Write an `async` function `getPlayer` that fetches `https://api.example.com/player` and prints the player's `name`, then call it.
--- steps
1. Write an `async` function `getPlayer` that fetches `https://api.example.com/player`.
2. Print the player's `name`.
3. Call it.
--- starter

--- tests
test("The console prints Alex", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Alex"]); });
--- hint
`const data = await res.json();` then `console.log(data.name);`
--- solution
async function getPlayer() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.name);
}

getPlayer();
```

```exercise
--- title
Fix the missing await
--- case
The weather widget shows `undefined` instead of the city, because the code doesn't wait for the answers. Add the missing `await`s so it shows `Cape Town`.
--- prompt
This prints `undefined` instead of the city.
--- steps
1. Add the missing `await`s so it prints `Cape Town`.
--- starter
async function city() {
  const res = fetch("https://api.example.com/weather");
  const data = res.json();
  console.log(data.city);
}
city();
--- tests
test("The console prints Cape Town", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Cape Town"]); });
--- hint
Both `fetch(...)` and `res.json()` need `await` in front.
--- solution
async function city() {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  console.log(data.city);
}
city();
```

```exercise
--- title
Fix the async
--- case
This code stops with an error: `await` is only allowed inside a certain kind of function. Fix the function so it prints the player's coins: `120`.
--- prompt
This code has an error: `await` is only allowed in some places.
--- steps
1. Fix the function so it prints the player's coins: `120`.
--- starter
function coins() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.coins);
}
coins();
--- tests
test("The console prints 120", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["120"]); });
--- hint
A function that uses `await` must be marked `async`.
--- solution
async function coins() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.coins);
}
coins();
```

```exercise
--- title
Which comes first?
--- case
Prove that fetching takes time. Write an `async` function `load` that fetches `/player` from `https://api.example.com` and prints `"Loaded " + data.name`. Call `load()`, and on the next line print `"Waiting..."`. Which shows first?
--- steps
1. Write an `async` function `load` that fetches `/player` from `https://api.example.com` and prints `"Loaded " + data.name`.
2. Call `load()`, then on the next line print `"Waiting..."`.
--- starter

--- tests
test('"Waiting..." prints before "Loaded Alex"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Waiting...", "Loaded Alex"]); });
--- hint
The line after `load();` runs straight away, while the request is still travelling.
--- solution
async function load() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log("Loaded " + data.name);
}

load();
console.log("Waiting...");
```

```exercise
--- title
Sky report
--- case
A home screen shows a sky report. In an `async` function, fetch `https://api.example.com/weather` and print `` `It's ${data.sky} in ${data.city}` ``.
--- steps
1. Fetch `https://api.example.com/weather` in an `async` function.
2. Print `` `It's ${data.sky} in ${data.city}` ``.
--- starter

--- tests
test("The console prints It's sunny in Cape Town", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["It's sunny in Cape Town"]); });
--- hint
Use a template literal with `${data.sky}` and `${data.city}`.
--- solution
async function sky() {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  console.log(`It's ${data.sky} in ${data.city}`);
}
sky();
```

```exercise
--- title
Return the level
--- case
Two functions work together: `getLevel` is `async`, fetches `/player` and **returns** `data.level`, and `main` is `async`, does `const level = await getLevel();` and prints `"Level " + level`. Call `main()`.
--- steps
1. Write an `async` function `getLevel` that fetches `/player` and **returns** `data.level`.
2. Write an `async` function `main` that does `const level = await getLevel();` and prints `"Level " + level`.
3. Call `main()`.
--- starter

--- tests
test("The console prints Level 7", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Level 7"]); });
test("getLevel returns the level", async () => expect(await getLevel()).toBe(7));
--- hint
`return data.level;` inside `getLevel`.
--- solution
async function getLevel() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  return data.level;
}

async function main() {
  const level = await getLevel();
  console.log("Level " + level);
}

main();
```

```exercise
--- title
Count the players
--- case
The scoreboard API at `https://api.example.com/scores` sends a list of players. Print how many players there are, then print each player's name using a loop or `forEach`.
--- steps
1. Fetch `https://api.example.com/scores` (it's a list).
2. Print how many players there are.
3. Print the name of each player, using a loop or `forEach`.
--- starter

--- tests
test("The console prints 3, then Ana, Ben, Cleo", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["3", "Ana", "Ben", "Cleo"]); });
--- hint
`scores.length`, then `scores.forEach((p) => console.log(p.name));`
--- solution
async function players() {
  const res = await fetch("https://api.example.com/scores");
  const scores = await res.json();
  console.log(scores.length);
  scores.forEach((p) => console.log(p.name));
}
players();
```

```exercise
--- title
The .then way
--- case
Some older code doesn't use `async` or `await`. Print the player's `coins` the older way: `fetch` followed by two `.then()` steps.
--- steps
1. Without `async` or `await`, use `fetch` with two `.then()` steps to print the player's `coins`.
--- starter

--- tests
test("The console prints 120", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["120"]); });
test("You used .then and no await", () => check(source().includes(".then(") && !source().includes("await"), "Use fetch(...).then(...).then(...)"));
--- hint
`.then((res) => res.json())` then `.then((data) => console.log(data.coins))`
--- solution
fetch("https://api.example.com/player")
  .then((res) => res.json())
  .then((data) => console.log(data.coins));
```

```exercise
--- title
Weather on the page
--- case
A weather page loads on demand. When `#load` is clicked, show `"Loading..."` in `#report` straight away, then fetch `/weather` and show `` `${data.city}: ${data.temp}°C` `` in `#report`.
--- steps
1. When `#load` is clicked, show `"Loading..."` in `#report` straight away.
2. Then fetch `/weather` and show `` `${data.city}: ${data.temp}°C` `` in `#report`.
--- starter

--- tests
test('Clicking shows "Loading..." at first', () => { document.getElementById("load").click(); expect(document.getElementById("report").innerText).toBe("Loading..."); });
test("Then it shows the weather", async () => { await new Promise((r) => setTimeout(r, 900)); expect(document.getElementById("report").innerText).toBe("Cape Town: 22°C"); });
--- hint
Set the loading text before the first `await`.
--- solution
const report = document.getElementById("report");

document.getElementById("load").addEventListener("click", async () => {
  report.innerText = "Loading...";
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  report.innerText = `${data.city}: ${data.temp}°C`;
});
--- html
<button id="load">Get the weather</button>
<p id="report">Press the button</p>
```

```exercise
--- title
Challenge: leaderboard from an API
--- case
Build a live leaderboard. Fetch `https://api.example.com/scores`, sort the players from the highest score to the lowest, and for each one add an `li` to `#board` saying `` `${p.name}: ${p.score}` ``.
--- steps
1. Fetch `https://api.example.com/scores`.
2. Sort the players from the highest score to the lowest.
3. For each player, add an `li` to `#board` with the text `` `${p.name}: ${p.score}` ``.
--- starter

--- tests
test("The board shows the players in order", async () => { await new Promise((r) => setTimeout(r, 900)); expect(Array.from(document.querySelectorAll("#board li")).map((li) => li.innerText)).toEqual(["Cleo: 140", "Ana: 120", "Ben: 95"]); });
--- hint
Sort with `(a, b) => b.score - a.score`, then use `createElement("li")` and `appendChild` in a loop.
--- solution
async function loadBoard() {
  const res = await fetch("https://api.example.com/scores");
  const scores = await res.json();
  scores.sort((a, b) => b.score - a.score);
  const board = document.getElementById("board");
  for (const p of scores) {
    const li = document.createElement("li");
    li.innerText = `${p.name}: ${p.score}`;
    board.appendChild(li);
  }
}

loadBoard();
--- html
<h3>🏆 Leaderboard</h3>
<ol id="board"></ol>
```
