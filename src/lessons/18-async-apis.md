---
number: 18
title: Async & APIs
tagline: Fetching live data from the internet.
status: starter
---

## The big idea

An API is a service your code can ask for data. `fetch()` sends the request, but the answer takes time to arrive, so `async` and `await` tell JavaScript to wait for it without freezing the page. Most APIs send JSON, which `.json()` turns into a normal object.

> This sandbox has a pretend server for the example addresses on the cards (`api.example.com` and `api.game.com`), so the code works exactly as printed. Run it a few times for different jokes.

## The card's example

```js run
async function getJoke() {
  const res = await fetch("https://api.example.com/joke");
  const data = await res.json();
  console.log(data.setup);     // Prints the joke setup
  console.log(data.punchline);
}

getJoke();
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to see your output, then **Check** to confirm it matches.
--- starter
// Type the example here

--- tests
test("getJoke prints a setup and a punchline (this check waits a moment)", async () => { await new Promise((r) => setTimeout(r, 1200)); expect(logged().length).toBe(2); });
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
async function getJoke() {
  const res = await fetch("https://api.example.com/joke");
  const data = await res.json();
  console.log(data.setup);     // Prints the joke setup
  console.log(data.punchline);
}

getJoke();
```

## Coming in the full lesson

- What "asynchronous" really means, with a restaurant analogy
- Promises and .then(), and why await is easier to read
- Reading real API documentation
- Showing fetched data on the page
- Practice: a random-joke button

[Open the playground](#playground)
