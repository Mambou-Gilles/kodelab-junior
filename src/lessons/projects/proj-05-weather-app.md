---
number: 5
title: Weather App
tagline: Fetch live data from the internet and show it on a weather card.
status: full
minutes: 90
---

Real apps get their data from the internet. You'll build a weather app: type a city, and your page asks a **weather service** for the weather, then shows it on a card with an icon and a colour.

## What you'll build

| Part | What it does |
| --- | --- |
| **Card** | A search box and a weather card |
| **Fetch** | Asks the weather service for a city's weather |
| **Show** | Puts the city, temperature and sky on the card |
| **Loading and errors** | "Loading..." while waiting, a friendly message if the city isn't found |
| **Icons** | ☀️ 🌧️ ❄️ and a matching colour for each kind of weather |

## The weather service

In this course you use a **pretend** weather service, so it always works and needs no sign-up:

```
https://api.example.com/weather?city=Paris
```

It answers with data like `{ city: "Paris", temp: 18, sky: "cloudy" }`. The sky is one of `sunny`, `cloudy`, `rainy`, `windy` or `snowy`. It makes up the weather, but always gives the same answer for the same city. Try the city **Atlantis**: it doesn't exist, so the service answers with an error (status 404).

> Real weather services work the same way, but most need a free "API key" and an account. That's a project for later, with a grown-up's help.

## How it works

Same as the other projects: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Press **Show my page** often, and check the **Console** under your page: errors from `app.js` show up there.

> **Names to avoid:** the checker uses the names `test`, `check`, `find`, `findAll`, `page` and `files`. Don't use them for your own variables or functions.

## Skills you'll use

| Skill | Where you learned it |
| --- | --- |
| Forms | [HTML Topic 11](#html-11-forms-inputs) |
| `fetch`, `async` / `await`, JSON | [JavaScript Topic 18](#18-async-apis) |
| `response.ok`, `try` / `catch` | [JavaScript Topic 19](#19-advanced-async) |
| Functions that return values | [JavaScript Topic 8](#08-functions) |
| `textContent`, `className` | [JavaScript Topic 15](#15-dom-magic) |

## Make it your own

- Show the time you last searched.
- Remember the last city with `localStorage` and load it when the page opens.
- Show a tip under the card: "Take an umbrella!" when it's rainy.

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Weather App</title>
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
Search box and card
--- file
html
--- steps
1. In **index.html**, add `<main class="weather">` with an `<h1>`.
2. Add a form `<form id="search">` with `<input id="city" placeholder="Search city..." required>` and a `<button>Go</button>`.
3. Add the card: `<div id="card">` holding `<h2 id="place">`, `<p id="icon">`, `<p id="temp">` and `<p id="sky">`.
4. Under the card, an empty `<p id="message"></p>` for messages.
--- tests
test("There is a search form with the input city", () => { const i = find("form#search input#city"); check(i && i.required, "Add <form id=\"search\"> with <input id=\"city\" ... required>"); });
test("The form has a button", () => check(find("#search button"), "Add <button>Go</button> inside the form"));
test("The card has place, icon, temp and sky", () => check(["#place", "#icon", "#temp", "#sky"].every((s) => find("#card " + s)), "Put #place, #icon, #temp and #sky inside <div id=\"card\">"));
test("There is a place for messages", () => check(find("#message"), "Add <p id=\"message\"></p>"));
--- hint
Every id here will be used by JavaScript, so copy them exactly.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Weather App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="weather">
    <h1>Weather</h1>
    <form id="search">
      <input id="city" placeholder="Search city..." required>
      <button>Go</button>
    </form>
    <div id="card">
      <h2 id="place">Your city</h2>
      <p id="icon">🌈</p>
      <p id="temp">--°</p>
      <p id="sky">Search for a city</p>
    </div>
    <p id="message"></p>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
Style it
--- file
css
--- steps
1. In **style.css**, make `.weather` a centred card (`max-width`, `margin: 40px auto`, padding, white background, round corners).
2. Make `#search` a flex row.
3. Centre everything in `#card` (`text-align: center`) and give it a light background.
4. Make `#icon` and `#temp` big: `font-size: 48px`.
--- tests
test("The weather card is centred", () => { const c = cssRule(".weather"); check(c && c.marginLeft === "auto", ".weather { margin: 40px auto; }"); });
test("The search form is a flex row", () => expect(getComputedStyle(find("#search")).display).toBe("flex"));
test("The card is centred text", () => expect(getComputedStyle(find("#card")).textAlign).toBe("center"));
test("The temperature is big (40px or more)", () => check(parseFloat(getComputedStyle(find("#temp")).fontSize) >= 40, "#temp { font-size: 48px; }"));
--- hint
`#icon, #temp { ... }` styles both at once.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #d4e4ff;
}

.weather {
  max-width: 380px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#search {
  display: flex;
  gap: 8px;
}

#city {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

#card {
  text-align: center;
  margin-top: 16px;
  padding: 16px;
  border-radius: 12px;
  background-color: #f2f2f2;
}

#icon, #temp {
  font-size: 48px;
  margin: 0;
}
```

```exercise
--- title
Fetch the weather
--- file
js
--- steps
1. In **app.js**, find the form and the input.
2. Write `async function getWeather(city)`: `fetch` the address `https://api.example.com/weather?city=` plus the city (wrap the city in `encodeURIComponent(...)` so spaces work), turn the answer into data with `await response.json()`, `console.log` it and `return` it.
3. When the form is submitted, `preventDefault()` and call `getWeather` with the input's value.
4. Search for a city and look at the **Console**.
--- tests
test("getWeather returns the weather for a city", async () => { const d = await getWeather("Paris"); check(d && d.city === "Paris" && typeof d.temp === "number" && typeof d.sky === "string", "fetch the address + city, then return await response.json()"); });
test("Searching logs the weather in the Console", async () => { find("#city").value = "Rome"; sendForm(find("#search")); await new Promise((r) => setTimeout(r, 900)); check(logged().some((l) => l.includes("Rome") && l.includes("temp")), "console.log(data) after getting it"); });
test("The form doesn't really send (preventDefault)", () => { find("#city").value = "Oslo"; sendForm(find("#search")); check(!logged().some((l) => l.startsWith("Form sent")), "Call event.preventDefault()"); });
--- hint
Don't forget `await` in front of `fetch(...)` and `response.json()`.
--- solution_js
const form = document.querySelector("#search");
const input = document.querySelector("#city");

async function getWeather(city) {
  const response = await fetch("https://api.example.com/weather?city=" + encodeURIComponent(city));
  const data = await response.json();
  console.log(data);
  return data;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  getWeather(input.value.trim());
});
```

```exercise
--- title
Show it on the card
--- file
js
--- steps
1. Write `function showWeather(data)` that puts `data.city` in `#place`, the temperature with a `°` in `#temp` (like `18°`) and `data.sky` in `#sky`.
2. Make the submit listener `async`: `await` the weather from `getWeather`, then call `showWeather(data)`.
3. You can remove the `console.log` now.
--- tests
test("showWeather puts the city on the card", () => { showWeather({ city: "Testville", temp: 5, sky: "cloudy" }); expect(textOf("#place")).toBe("Testville"); });
test("showWeather shows the temperature with a degree sign", () => { showWeather({ city: "X", temp: 5, sky: "cloudy" }); expect(textOf("#temp")).toBe("5°"); });
test("showWeather shows the sky", () => { showWeather({ city: "X", temp: 5, sky: "rainy" }); expect(textOf("#sky")).toBe("rainy"); });
test("Searching shows that city on the card", async () => { find("#city").value = "Lima"; sendForm(find("#search")); await new Promise((r) => setTimeout(r, 900)); expect(textOf("#place")).toBe("Lima"); });
--- hint
`data.temp + "°"` joins the number and the degree sign.
--- solution_js
const form = document.querySelector("#search");
const input = document.querySelector("#city");

function showWeather(data) {
  document.querySelector("#place").textContent = data.city;
  document.querySelector("#temp").textContent = data.temp + "°";
  document.querySelector("#sky").textContent = data.sky;
}

async function getWeather(city) {
  const response = await fetch("https://api.example.com/weather?city=" + encodeURIComponent(city));
  const data = await response.json();
  return data;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = await getWeather(input.value.trim());
  showWeather(data);
});
```

```exercise
--- title
Loading and errors
--- file
js
--- prompt
Search for **Atlantis**: nothing happens, and the Console shows nothing useful. Let's tell the user what is going on.
--- steps
1. Find `#message`.
2. In `getWeather`, check `response.ok`. If it's not OK, `throw new Error("City not found")`.
3. In the submit listener: set the message to `Loading...` **before** fetching.
4. Use `try` / `catch`: in `try`, get and show the weather, then clear the message; in `catch`, show `City not found. Try again!`
--- tests
test("While searching, the message says Loading...", () => { find("#city").value = "Oslo"; sendForm(find("#search")); expect(textOf("#message")).toBe("Loading..."); });
test("After the weather arrives, the message is empty again", async () => { find("#city").value = "Oslo"; sendForm(find("#search")); await new Promise((r) => setTimeout(r, 900)); check(textOf("#message") === "" && textOf("#place") === "Oslo", "Clear the message after showWeather"); });
test("A city that doesn't exist shows a friendly message", async () => { find("#city").value = "Atlantis"; sendForm(find("#search")); await new Promise((r) => setTimeout(r, 900)); check(/not found/i.test(textOf("#message")), "In catch: message.textContent = \"City not found. Try again!\""); });
--- hint
`response.ok` is `false` when the service answers with an error like 404.
--- solution_js
const form = document.querySelector("#search");
const input = document.querySelector("#city");

function showWeather(data) {
  document.querySelector("#place").textContent = data.city;
  document.querySelector("#temp").textContent = data.temp + "°";
  document.querySelector("#sky").textContent = data.sky;
}
const message = document.querySelector("#message");

async function getWeather(city) {
  const response = await fetch("https://api.example.com/weather?city=" + encodeURIComponent(city));
  if (!response.ok) {
    throw new Error("City not found");
  }
  return await response.json();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "Loading...";
  try {
    const data = await getWeather(input.value.trim());
    showWeather(data);
    message.textContent = "";
  } catch (error) {
    message.textContent = "City not found. Try again!";
  }
});
```

```exercise
--- title
Icons and colours
--- file
js
--- steps
1. Write `function iconFor(sky)` that returns ☀️ for `sunny`, ☁️ for `cloudy`, 🌧️ for `rainy`, 💨 for `windy`, ❄️ for `snowy`, and 🌈 for anything else.
2. In `showWeather`, put `iconFor(data.sky)` in `#icon`, and set the card's class to the sky: `card.className = data.sky`.
3. In **style.css**, give each sky its own card colour: `#card.sunny`, `#card.rainy`... (Use `#card.sunny`, not just `.sunny`: the `#card` rule is stronger.)
--- tests
test("iconFor gives the right icons", () => check(iconFor("sunny").includes("☀") && iconFor("rainy").includes("🌧") && iconFor("snowy").includes("❄") && iconFor("cloudy").includes("☁") && iconFor("windy").includes("💨"), "Return ☀️ ☁️ 🌧️ 💨 ❄️ for sunny, cloudy, rainy, windy, snowy"));
test("iconFor gives a rainbow for unknown weather", () => expect(iconFor("purple")).toBe("🌈"));
test("showWeather shows the icon", () => { showWeather({ city: "X", temp: 30, sky: "sunny" }); check(textOf("#icon").includes("☀"), "#icon gets iconFor(data.sky)"); });
test("The card gets the sky as its class", () => { showWeather({ city: "X", temp: 3, sky: "rainy" }); check(find("#card").classList.contains("rainy"), "Set the card's className to data.sky"); });
test("Sunny and rainy cards have different colours", () => { showWeather({ city: "X", temp: 30, sky: "sunny" }); const a = getComputedStyle(find("#card")).backgroundColor; showWeather({ city: "X", temp: 3, sky: "rainy" }); const b = getComputedStyle(find("#card")).backgroundColor; check(a !== b, "Add #card.sunny and #card.rainy colours in style.css"); });
--- hint
`if (sky === "sunny") return "☀️";` and so on. The `return` at the end is for anything else.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #d4e4ff;
}

.weather {
  max-width: 380px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#search {
  display: flex;
  gap: 8px;
}

#city {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

#card {
  text-align: center;
  margin-top: 16px;
  padding: 16px;
  border-radius: 12px;
  background-color: #f2f2f2;
}

#icon, #temp {
  font-size: 48px;
  margin: 0;
}

#card.sunny {
  background-color: #ffe27a;
}

#card.cloudy {
  background-color: #d9dde3;
}

#card.rainy {
  background-color: #b8d4f0;
}

#card.windy {
  background-color: #d6f5ea;
}

#card.snowy {
  background-color: #eef6ff;
}
--- solution_js
const form = document.querySelector("#search");
const input = document.querySelector("#city");

function iconFor(sky) {
  if (sky === "sunny") return "☀️";
  if (sky === "cloudy") return "☁️";
  if (sky === "rainy") return "🌧️";
  if (sky === "windy") return "💨";
  if (sky === "snowy") return "❄️";
  return "🌈";
}

function showWeather(data) {
  document.querySelector("#place").textContent = data.city;
  document.querySelector("#temp").textContent = data.temp + "°";
  document.querySelector("#sky").textContent = data.sky;
  document.querySelector("#icon").textContent = iconFor(data.sky);
  document.querySelector("#card").className = data.sky;
}
const message = document.querySelector("#message");

async function getWeather(city) {
  const response = await fetch("https://api.example.com/weather?city=" + encodeURIComponent(city));
  if (!response.ok) {
    throw new Error("City not found");
  }
  return await response.json();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "Loading...";
  try {
    const data = await getWeather(input.value.trim());
    showWeather(data);
    message.textContent = "";
  } catch (error) {
    message.textContent = "City not found. Try again!";
  }
});
```
