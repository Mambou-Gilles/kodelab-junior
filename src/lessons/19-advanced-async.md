---
number: 19
title: Advanced Async & APIs
tagline: Handle errors, send data, and load many things at once.
status: full
minutes: 50
---

The card shows a robot carefully carrying a score to a server, with a safety net underneath in case it slips. On the real internet, things go wrong: Wi-Fi drops, servers go down, addresses change. Good apps **expect** problems and handle them kindly instead of crashing. This lesson also shows how to **send** data to a server, and how to load several things **at the same time**.

> The pretend server from Topic 18 has a few extra addresses for practising problems:
>
> | Address | What happens |
> | --- | --- |
> | `https://api.game.com/score` (POST) | saves a score: `{ saved: true, score }` |
> | `https://api.example.com/broken` | the request fails completely, like no internet |
> | any address it doesn't know, like `/missing` | a **404 Not Found** response |

## Errors and `try` / `catch`

When something goes wrong, JavaScript **throws an error**, and normally your program stops with a red message. `try` / `catch` lets you catch the error and decide what to do instead:

```
try {
  // code that might fail
} catch (err) {
  // runs only if something in try failed
}
```

```js run
try {
  console.log("Before");
  const data = JSON.parse("this is not JSON");
  console.log("This line never runs");
} catch (err) {
  console.log("Oops: that text wasn't JSON");
}
console.log("The program carries on!");
```

As soon as a line in `try` fails, JavaScript jumps to `catch`. The rest of `try` is skipped. After `catch`, the program carries on normally.

`err` holds the error. `err.message` is its description, which is useful for you, but usually too technical to show to users.

```quiz
--- kind
output
--- question
What does this print?
--- code
try {
  JSON.parse("{oops");
  console.log("ok");
} catch (err) {
  console.log("bad data");
}
--- right
`bad data`
--- wrong
`ok`
`ok` then `bad data`
--- why
The error jumps straight to `catch`, skipping the rest of `try`.
```

```quiz
--- kind
choice
--- question
What happens to the code after a `try...catch` when an error was caught?
--- right
It keeps running normally
--- wrong
The whole page stops
It runs twice
```

## Catching failed requests

If the request can't reach the server at all, `await fetch(...)` throws an error. Wrap it in `try` / `catch`:

```js run
async function load() {
  try {
    const res = await fetch("https://api.example.com/broken");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Couldn't connect. Check your internet and try again.");
  }
}

load();
```

```try
--- title
A friendly failure
--- steps
1. Write an `async` function `getNews` that fetches `https://api.example.com/broken` inside `try`.
2. In `catch`, print `"News is not available right now"`.
3. Call `getNews()`.
--- starter

--- tests
test("It prints a friendly message instead of crashing", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["News is not available right now"]); });
test("You used try and catch", () => check(source().includes("try") && source().includes("catch"), "Put the fetch inside try { } and the message in catch { }"));
--- hint
`try { await fetch(...); } catch (err) { console.log(...); }`
--- solution
async function getNews() {
  try {
    const res = await fetch("https://api.example.com/broken");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("News is not available right now");
  }
}

getNews();
```

```quiz
--- kind
choice
--- question
When `fetch` fails because there's no internet, where does the code go?
--- right
Into the `catch` block
--- wrong
Into `finally` only
Nowhere: it's silently ignored
```

## The 404 trap: check `res.ok`

Here's a surprise: if the server **answers** with an error, like **404 Not Found**, `fetch` does **not** throw! The request worked; the answer was just bad news. So `catch` never runs.

Every response has a **status** number:

| Status | Means |
| --- | --- |
| `200` | OK, here's your data |
| `201` | Created: your data was saved |
| `404` | Not found: wrong address |
| `500` | The server itself broke |

`res.ok` is `true` for statuses 200–299. Check it, and **throw** your own error if it's false, so `catch` handles it:

```js run
async function load() {
  try {
    const res = await fetch("https://api.example.com/missing");
    console.log(res.status); // 404
    if (!res.ok) {
      throw new Error("Status " + res.status);
    }
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Something went wrong: " + err.message); // Something went wrong: Status 404
  }
}

load();
```

`throw new Error("message")` makes your own error. It jumps to `catch` just like a real failure.

```try
--- title
Check the status
--- steps
1. Fetch `https://api.example.com/missing` inside `try`, in an `async` function.
2. If `res.ok` is false, `throw new Error("Not found")`.
3. In `catch`, print `"Error: " + err.message`.
4. Call the function.
--- starter

--- tests
test('It prints "Error: Not found"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Error: Not found"]); });
test("You checked res.ok", () => check(source().includes("res.ok"), "Use if (!res.ok) { throw new Error(\"Not found\"); }"));
--- hint
`if (!res.ok) { throw new Error("Not found"); }`
--- solution
async function load() {
  try {
    const res = await fetch("https://api.example.com/missing");
    if (!res.ok) {
      throw new Error("Not found");
    }
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Error: " + err.message);
  }
}

load();
```

```quiz
--- kind
choice
--- question
`fetch` gets a 404 "not found" answer. What happens?
--- right
No error is thrown: you must check `res.ok` yourself
--- wrong
It jumps into `catch` automatically
The browser shows a red page
```

```quiz
--- kind
fill
--- question
Fill in the gap to check the answer was OK.
--- code
let res = await fetch(url);
if (!res.___) {
  throw new Error("Not found");
}
--- right
`ok`
--- wrong
`good`
`status404`
```

## Sending data: POST

So far, every request **asked for** data. That's called a **GET** request, and it's what `fetch` does by default. To **send** data, like a new score or a message, use a **POST** request. Give `fetch` a second input: an object of options.

| Option | Job |
| --- | --- |
| `method: "POST"` | "I'm sending something" |
| `headers: { "Content-Type": "application/json" }` | "it's JSON" |
| `body: JSON.stringify(data)` | the data itself, packed as JSON |

This is the card's example (the card defines `saveScore` but forgets to call it, so a call has been added on the last line):

```js run
async function saveScore(playerScore) {
  try {
    await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: playerScore })
    });
    console.log("Score saved!");
  } catch (err) {
    console.log("Save failed");
  }
}

saveScore(100);
```

Servers often send something back after a POST, like a confirmation:

```js run
async function save() {
  const res = await fetch("https://api.game.com/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ score: 250 })
  });
  console.log(res.status); // 201
  const reply = await res.json();
  console.log(reply.saved, reply.score); // true 250
}

save();
```

```try
--- title
Send a score
--- steps
1. Write an `async` function `send(points)` that POSTs `{ score: points }` as JSON to `https://api.game.com/score`.
2. Read the reply with `.json()` and print `` `Saved ${reply.score} points` ``.
3. Call `send(75)`.
--- starter

--- tests
test('It prints "Saved 75 points"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Saved 75 points"]); });
test('You used method "POST"', () => check(/method:\s*["']POST["']/.test(source()), "Add method: \"POST\" to the options."));
--- hint
Copy the options object from the example in Learn: method, headers and body.
--- solution
async function send(points) {
  const res = await fetch("https://api.game.com/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ score: points })
  });
  const reply = await res.json();
  console.log(`Saved ${reply.score} points`);
}

send(75);
```

```quiz
--- kind
choice
--- question
Which `fetch` option sends data to a server?
--- right
`method: "POST"` with a `body`
--- wrong
`method: "GET"`
`send: true`
```

```quiz
--- kind
choice
--- question
What does a POST's `body` usually contain?
--- right
Text made with `JSON.stringify`
--- wrong
An HTML element
A function
```

## `finally`: always clean up

A `finally` block runs **whatever happens**: success or failure. It's perfect for hiding a loading message:

```page
--- html
<button id="load">Load player</button>
<p id="status"></p>
<p id="out"></p>
--- js
const status = document.getElementById("status");
const out = document.getElementById("out");

document.getElementById("load").addEventListener("click", async () => {
  status.innerText = "⏳ Loading...";
  try {
    const res = await fetch("https://api.example.com/player");
    if (!res.ok) {
      throw new Error("Status " + res.status);
    }
    const p = await res.json();
    out.innerText = `${p.name} is level ${p.level}`;
  } catch (err) {
    out.innerText = "Sorry, couldn't load the player.";
  } finally {
    status.innerText = "";
  }
});
```

Change the address to `/broken` and try again: the loading message still disappears, and the error message appears.

```quiz
--- kind
output
--- question
What does this print?
--- code
try {
  console.log("try");
} catch (e) {
  console.log("catch");
} finally {
  console.log("finally");
}
--- right
`try` then `finally`
--- wrong
`try` then `catch` then `finally`
`try`
--- why
`finally` always runs, error or not.
```

```quiz
--- kind
choice
--- question
What is `finally` good for?
--- right
Clean-up, like hiding a "Loading..." message
--- wrong
Retrying the request forever
Making the code faster
```

## Many requests at once: `Promise.all`

If you need several things, you could `await` them one by one, but then each waits for the one before. `Promise.all` starts them **all at the same time** and waits until every one is done:

```js run
async function loadAll() {
  const [playerRes, weatherRes] = await Promise.all([
    fetch("https://api.example.com/player"),
    fetch("https://api.example.com/weather")
  ]);
  const player = await playerRes.json();
  const weather = await weatherRes.json();
  console.log(`${player.name} is playing in ${weather.city}`); // Alex is playing in Cape Town
}

loadAll();
```

You give `Promise.all` an **array** of promises, and it gives back an array of answers in the **same order**. Destructuring (Topic 13) unpacks them. Each request here takes half a second: one after the other would take a whole second, but together they take half.

If **any** of them fails, `Promise.all` fails, so wrap it in `try` / `catch` too.

```quiz
--- kind
choice
--- question
What does `await Promise.all([a, b, c])` do?
--- right
Waits for all three promises and gives back all three results
--- wrong
Waits only for the first one
Runs them one after the other, slowly
```

```quiz
--- kind
choice
--- question
Why use `Promise.all` for 3 requests?
--- right
They run at the same time, so it's quicker
--- wrong
It uses less internet
It skips errors
```

## Common mistakes

**1. Thinking `catch` handles 404s.** It doesn't. Check `res.ok`.

**2. Sending an object without `JSON.stringify`.** The body must be text.

**3. Forgetting `method: "POST"`.** Without it, `fetch` sends a GET, and nothing is saved.

**4. Showing `err.message` to users.** Messages like "Failed to fetch" are confusing. Show something friendly, and `console.log` the details for yourself.

**5. A loading message that never goes away.** Hide it in `finally`, so it goes away on errors too.

**6. `await` inside `Promise.all([...])`.** Pass the promises themselves: `Promise.all([fetch(a), fetch(b)])`.

```quiz
--- kind
choice
--- question
Your page shows "Loading..." forever when the request fails. What did you forget?
--- right
To hide it in `finally` (or in `catch`)
--- wrong
To use `var`
To write `fetch` twice
```

## Recap

- `try { } catch (err) { }` handles errors without crashing. `finally { }` always runs.
- `fetch` only throws when the request fails completely. Check `res.ok` for 404s and other bad statuses.
- `throw new Error("...")` makes your own error.
- POST sends data: `method`, `headers` and a `JSON.stringify`ed `body`.
- `Promise.all([...])` runs requests at the same time.

```exercise
--- title
Catch the bad JSON
--- case
A data file arrived broken. Inside `try`, parse `"{oops}"` with `JSON.parse` and print the result. If it fails, the `catch` prints `"Bad data"` instead of crashing.
--- steps
1. Inside `try`, parse `"{oops}"` with `JSON.parse` and print the result.
2. In `catch`, print `"Bad data"`.
--- starter

--- tests
test('The console prints "Bad data"', () => expect(logged()).toEqual(["Bad data"]));
test("You used try and catch", () => check(source().includes("try") && source().includes("catch"), "Use try { } catch (err) { }"));
--- hint
`try { console.log(JSON.parse("{oops}")); } catch (err) { console.log("Bad data"); }`
--- solution
try {
  console.log(JSON.parse("{oops}"));
} catch (err) {
  console.log("Bad data");
}
```

```exercise
--- title
No connection
--- case
A game must keep running even when the internet is down. In an `async` function, fetch `https://api.example.com/broken` inside `try`; if it fails, print `"Offline"`. After the `try` / `catch`, still in the function, print `"Still running"`. Call the function.
--- steps
1. In an `async` function, fetch `https://api.example.com/broken` inside `try`.
2. In `catch`, print `"Offline"`.
3. After the `try` / `catch`, still inside the function, print `"Still running"`.
4. Call the function.
--- starter

--- tests
test("It prints Offline, then Still running", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Offline", "Still running"]); });
--- hint
The `console.log("Still running")` goes after the closing `}` of `catch`.
--- solution
async function ping() {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    console.log("Offline");
  }
  console.log("Still running");
}

ping();
```

```exercise
--- title
Fix the 404
--- case
This code asks for an address that doesn't exist, but instead of the error message it prints `undefined`, because a 404 answer doesn't jump to `catch` by itself. Add a check of `res.ok` that throws an error, so the `catch` runs.
--- prompt
This code asks for an address that doesn't exist, but it never prints the error message. It prints `undefined` instead.
--- steps
1. Add a check of `res.ok` that throws an error, so the `catch` runs.
--- starter
async function load() {
  try {
    const res = await fetch("https://api.example.com/missing");
    const data = await res.json();
    console.log(data.name);
  } catch (err) {
    console.log("Could not load");
  }
}
load();
--- tests
test('It prints "Could not load"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Could not load"]); });
--- hint
Right after the fetch: `if (!res.ok) { throw new Error("Bad status"); }`
--- solution
async function load() {
  try {
    const res = await fetch("https://api.example.com/missing");
    if (!res.ok) {
      throw new Error("Bad status");
    }
    const data = await res.json();
    console.log(data.name);
  } catch (err) {
    console.log("Could not load");
  }
}
load();
```

```exercise
--- title
Print the status
--- case
A developer wants to see the status codes the server sends. Fetch `https://api.example.com/player` and print `res.status`, then fetch `https://api.example.com/nothing-here` and print its `res.status`.
--- steps
1. Fetch `https://api.example.com/player` and print `res.status`.
2. Fetch `https://api.example.com/nothing-here` and print its `res.status`.
--- starter

--- tests
test("The console prints 200, then 404", async () => { await new Promise((r) => setTimeout(r, 1300)); expect(logged()).toEqual(["200", "404"]); });
--- hint
Do both fetches in one `async` function, one after the other.
--- solution
async function statuses() {
  const a = await fetch("https://api.example.com/player");
  console.log(a.status);
  const b = await fetch("https://api.example.com/nothing-here");
  console.log(b.status);
}
statuses();
```

```exercise
--- title
Throw your own error
--- case
A website has an age rule. Write `checkAge(age)`, which throws `new Error("Too young")` when `age` is less than `13` and returns `"Welcome"` otherwise. Call `checkAge(10)` inside `try`, and print `err.message` in `catch`.
--- steps
1. Write a function `checkAge(age)` that throws `new Error("Too young")` if `age` is less than `13`, and otherwise returns `"Welcome"`.
2. Call `checkAge(10)` inside `try`, and print `err.message` in `catch`.
--- starter

--- tests
test('The console prints "Too young"', () => expect(logged()).toEqual(["Too young"]));
test("checkAge(15) returns Welcome", () => expect(checkAge(15)).toBe("Welcome"));
--- hint
`if (age < 13) { throw new Error("Too young"); }`
--- solution
function checkAge(age) {
  if (age < 13) {
    throw new Error("Too young");
  }
  return "Welcome";
}

try {
  console.log(checkAge(10));
} catch (err) {
  console.log(err.message);
}
```

```exercise
--- title
Fix the POST
--- case
This code should save a score, but the server answers 404: it isn't sent as a POST, and its body isn't JSON text. Fix the options so the console shows `Saved: true`.
--- prompt
This should save the score, but the server answers 404: it's not being sent as a POST, and the body isn't JSON.
--- steps
1. Fix the options so it prints `Saved: true`.
--- starter
async function save() {
  const res = await fetch("https://api.game.com/score", {
    headers: { "Content-Type": "application/json" },
    body: { score: 300 }
  });
  const reply = await res.json();
  console.log("Saved: " + reply.saved);
}
save();
--- tests
test('It prints "Saved: true"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Saved: true"]); });
--- hint
Add `method: "POST"`, and wrap the body: `JSON.stringify({ score: 300 })`.
--- solution
async function save() {
  const res = await fetch("https://api.game.com/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ score: 300 })
  });
  const reply = await res.json();
  console.log("Saved: " + reply.saved);
}
save();
```

```exercise
--- title
Always say done
--- case
A loading spinner must always stop, whatever happens. In an `async` function, fetch `https://api.example.com/broken` inside `try`; `catch` prints `"Failed"`, and `finally` prints `"Done"`. Call it.
--- steps
1. In an `async` function, fetch `https://api.example.com/broken` inside `try`.
2. In `catch`, print `"Failed"`. In `finally`, print `"Done"`.
3. Call it.
--- starter

--- tests
test("It prints Failed, then Done", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Failed", "Done"]); });
test("You used finally", () => check(source().includes("finally"), "Add finally { console.log(\"Done\"); }"));
--- hint
`try { ... } catch (err) { ... } finally { ... }`
--- solution
async function load() {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    console.log("Failed");
  } finally {
    console.log("Done");
  }
}
load();
```

```exercise
--- title
Load two at once
--- case
The home screen needs two things at once. Use `Promise.all` to fetch `/player` and `/quote` from `https://api.example.com` at the same time, then print the player's `name`, then the quote's `author`.
--- steps
1. Use `Promise.all` to fetch `/player` and `/quote` from `https://api.example.com` at the same time.
2. Print the player's `name`, then the quote's `author`.
--- starter

--- tests
test("The console prints Alex, then Kodelab", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Alex", "Kodelab"]); });
test("You used Promise.all", () => check(source().includes("Promise.all"), "Use Promise.all([fetch(...), fetch(...)])"));
--- hint
`const [a, b] = await Promise.all([fetch(...), fetch(...)]);` then `.json()` each one.
--- solution
async function both() {
  const [playerRes, quoteRes] = await Promise.all([
    fetch("https://api.example.com/player"),
    fetch("https://api.example.com/quote")
  ]);
  const player = await playerRes.json();
  const quote = await quoteRes.json();
  console.log(player.name);
  console.log(quote.author);
}
both();
```

```exercise
--- title
Loading message on the page
--- case
A button loads news. When `#go` is clicked, show `"Loading..."` in `#status`, then fetch `https://api.example.com/broken` inside `try`. If it fails, show `"Try again later"` in `#msg`. Either way, empty `#status` in `finally`.
--- steps
1. When `#go` is clicked, show `"Loading..."` in `#status`.
2. Fetch `https://api.example.com/broken` inside `try`. In `catch`, show `"Try again later"` in `#msg`.
3. In `finally`, empty `#status`.
--- starter

--- tests
test('Clicking shows "Loading..." straight away', () => { document.getElementById("go").click(); expect(document.getElementById("status").innerText).toBe("Loading..."); });
test("Then the loading message goes and the error shows", async () => { await new Promise((r) => setTimeout(r, 900)); expect(document.getElementById("status").innerText).toBe(""); expect(document.getElementById("msg").innerText).toBe("Try again later"); });
--- hint
The click handler is `async () => { ... }` with `try`, `catch` and `finally` inside.
--- solution
const status = document.getElementById("status");
const msg = document.getElementById("msg");

document.getElementById("go").addEventListener("click", async () => {
  status.innerText = "Loading...";
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    msg.innerText = "Try again later";
  } finally {
    status.innerText = "";
  }
});
--- html
<button id="go">Load news</button>
<p id="status"></p>
<p id="msg"></p>
```

```exercise
--- title
Challenge: safe score saver
--- case
Build a safe score saver. `saveScore(points)` is `async` and POSTs `{ score: points }` to `https://api.game.com/score`. If `res.ok` is false, it throws an error; otherwise it returns `"Saved " + reply.score`. If anything fails, it returns `"Could not save"` instead (use `try` / `catch`). Print the result of `await saveScore(500)` inside another `async` function, and call it.
--- steps
1. Write an `async` function `saveScore(points)` that POSTs `{ score: points }` to `https://api.game.com/score`.
2. If `res.ok` is false, throw an error. Otherwise return `"Saved " + reply.score`.
3. If anything fails, return `"Could not save"` instead (use `try` / `catch`).
4. Print the result of `await saveScore(500)` inside another `async` function, and call it.
--- starter

--- tests
test('It prints "Saved 500"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Saved 500"]); });
test("saveScore returns the saved score", async () => expect(await saveScore(42)).toBe("Saved 42"));
test("You checked res.ok and used try / catch", () => check(source().includes("res.ok") && source().includes("catch"), "Check res.ok and wrap it all in try / catch."));
--- hint
Put the `return "Could not save";` in the `catch` block.
--- solution
async function saveScore(points) {
  try {
    const res = await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: points })
    });
    if (!res.ok) {
      throw new Error("Status " + res.status);
    }
    const reply = await res.json();
    return "Saved " + reply.score;
  } catch (err) {
    return "Could not save";
  }
}

async function main() {
  console.log(await saveScore(500));
}

main();
```
