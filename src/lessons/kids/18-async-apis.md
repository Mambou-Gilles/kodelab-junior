---
number: 18
title: Async & APIs
tagline: Ask the internet for data!
status: full
minutes: 15
---

Your code can ask **other computers** for data, like jokes or the weather. The thing you ask is called an **API**.

This sandbox has a pretend server, so these addresses work:

| Address | Gives back |
| --- | --- |
| `https://api.example.com/joke` | a joke: `setup` and `punchline` |
| `https://api.example.com/player` | a player: `name`, `level`, `coins` |
| `https://api.example.com/weather` | `city`, `temp`, `sky` |

## Asking takes time

```video
--- src
promises.mp4
--- title
A promise is a ticket for later
--- length
1 min 35 s
```

```video
--- src
timers-async.mp4
--- title
Why does the console print in a strange order?
--- length
1 min 20 s
```

The answer has to travel over the internet. So we **wait** for it, with `await`.

`await` only works inside a function marked `async`.

```js run
async function getJoke() {
  const res = await fetch("https://api.example.com/joke");
  const data = await res.json();
  console.log(data.setup);
  console.log(data.punchline);
}

getJoke();
```

| Line | Job |
| --- | --- |
| `await fetch(address)` | ask, and wait for the answer |
| `await res.json()` | turn the answer into an object |

```try
--- title
Who's the player?
--- steps
1. Type `async function getPlayer() {`
2. Type `const res = await fetch("https://api.example.com/player");`
3. Type `const data = await res.json();`
4. Type `console.log(data.name);` and close with `}`.
5. Call it: `getPlayer();`
--- starter

--- tests
test("The console shows Alex", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Alex"]); });
--- hint
Copy the joke example in Learn and change the address and the last line.
--- solution
async function getPlayer() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.name);
}

getPlayer();
```

```quiz
--- kind
fill
--- question
Fill in the word that waits for the answer.
--- code
let res = ___ fetch("https://api.example.com/joke");
--- right
`await`
--- wrong
`wait`
`later`
```

## Show it on the page

```page
--- html
<button id="jokeBtn">Tell me a joke 😄</button>
<p id="setup"></p>
<p id="punchline"></p>
--- js
document.getElementById("jokeBtn").addEventListener("click", async () => {
  const res = await fetch("https://api.example.com/joke");
  const joke = await res.json();
  document.getElementById("setup").innerText = joke.setup;
  document.getElementById("punchline").innerText = joke.punchline;
});
```

Click the button again and again for new jokes!

```quiz
--- kind
choice
--- question
You have a joke in `data.joke`. How do you show it in `<p id="joke">`?
--- right
`document.getElementById("joke").textContent = data.joke;`
--- wrong
`console.log(joke);`
`data.joke = "joke";`
```

```quiz
--- kind
choice
--- question
Why do we use `await`?
--- right
Asking the internet takes time, so we wait for the answer
--- wrong
To make the code slower on purpose
To print the code
```

## What you learned

- An **API** gives your code data from the internet.
- `fetch(address)` asks for it.
- `await` waits for the answer. It needs an `async` function.
- `await res.json()` turns the answer into an object.

```exercise
--- title
Player coins
--- case
Ask the game server how many coins you have! Fetch `https://api.example.com/player` in an `async` function, show `data.coins`, and call the function.
--- steps
1. Make an `async` function that fetches `https://api.example.com/player`.
2. Show `data.coins`.
3. Call the function.
--- starter

--- tests
test("The console shows 120", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["120"]); });
--- hint
Same shape as Who's the player?, but show `data.coins`.
--- solution
async function getCoins() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.coins);
}

getCoins();
```

```exercise
--- title
Weather city
--- case
Where's the weather? Fetch `https://api.example.com/weather` in an `async` function, show `data.city`, and call it.
--- steps
1. Fetch `https://api.example.com/weather` in an `async` function.
2. Show `data.city`. Call the function.
--- starter

--- tests
test("The console shows Cape Town", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Cape Town"]); });
--- hint
`console.log(data.city);`
--- solution
async function getWeather() {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  console.log(data.city);
}

getWeather();
```

```exercise
--- title
Fix the async
--- case
`await` only works in a special kind of function. Fix this one so it can wait, and shows the level.
--- steps
1. Add the word `async` before `function` so `await` works.
--- starter
function level() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.level);
}
level();
--- tests
test("The console shows 7", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["7"]); });
--- hint
`async function level() {`
--- solution
async function level() {
  const res = await fetch("https://api.example.com/player");
  const data = await res.json();
  console.log(data.level);
}
level();
```

```exercise
--- title
Fix the await
--- case
This code doesn't wait for the answers. Add the missing waiting words so it shows the sky.
--- steps
1. Add `await` before `fetch(...)` and before `res.json()`.
--- starter
async function sky() {
  const res = fetch("https://api.example.com/weather");
  const data = res.json();
  console.log(data.sky);
}
sky();
--- tests
test("The console shows sunny", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["sunny"]); });
--- hint
`const res = await fetch(...)` and `const data = await res.json();`
--- solution
async function sky() {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  console.log(data.sky);
}
sky();
```

```exercise
--- title
Tell a joke
--- case
Tell a joke! Fetch `https://api.example.com/joke` in an `async` function, show the `setup`, then the `punchline`. Call it.
--- steps
1. Fetch `https://api.example.com/joke` in an `async` function.
2. Show the `setup`, then the `punchline`. Call it.
--- starter

--- tests
test("The console shows a joke in two lines", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged().length).toBe(2); check(logged()[0].endsWith("?"), "Show data.setup first, then data.punchline."); });
--- hint
Copy the card's example!
--- solution
async function getJoke() {
  const res = await fetch("https://api.example.com/joke");
  const data = await res.json();
  console.log(data.setup);
  console.log(data.punchline);
}

getJoke();
```

```exercise
--- title
Challenge: weather button
--- case
A weather button! When `#go` is clicked, fetch `https://api.example.com/weather`, and show the temperature plus `" degrees"` in `#temp`.
--- steps
1. When `#go` is clicked, fetch `https://api.example.com/weather`.
2. Show `data.temp + " degrees"` in `#temp`.
--- starter

--- tests
test('Clicking shows "22 degrees"', async () => { document.getElementById("go").click(); await new Promise((r) => setTimeout(r, 900)); expect(document.getElementById("temp").innerText).toBe("22 degrees"); });
--- hint
Use `addEventListener("click", async () => { ... })`.
--- solution
document.getElementById("go").addEventListener("click", async () => {
  const res = await fetch("https://api.example.com/weather");
  const data = await res.json();
  document.getElementById("temp").innerText = data.temp + " degrees";
});
--- html
<button id="go">How hot is it?</button>
<p id="temp"></p>
```
