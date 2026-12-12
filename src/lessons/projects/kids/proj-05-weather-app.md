---
number: 5
title: Weather App
tagline: Live data on your page!
status: full
minutes: 40
---

Build a weather app that gets **live data** from the internet! ☀️🌧️

## What you'll build

| Part | Does |
| --- | --- |
| Card | Search box + weather card |
| Fetch | Asks for the weather |
| Show | City, temperature, sky |
| Loading | "Loading..." while waiting |
| Icons | ☀️ 🌧️ ❄️ and colours |

## The weather service

We use a pretend weather service. Ask it like this: `https://api.example.com/weather?city=Paris`

It answers: `{ city: "Paris", temp: 18, sky: "cloudy" }`

Try the city **Atlantis**: it doesn't exist!

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| fetch | [JavaScript Topic 18](#18-async-apis) |
| Errors | [JavaScript Topic 19](#19-advanced-async) |

## Make it your own

Show "Take an umbrella!" when it's rainy!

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
1. In **index.html**: `<main class="weather">` and `<h1>Weather</h1>`
2. Then `<form id="search">`, `<input id="city" placeholder="Search city..." required>`, `<button>Go</button>`, `</form>`
3. Then `<div id="card">` with `<h2 id="place">Your city</h2>`, `<p id="icon">🌈</p>`, `<p id="temp">--°</p>`, `<p id="sky">Search for a city</p>` and `</div>`
4. Then `<p id="message"></p>` and `</main>`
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
1. In **style.css**: `.weather { max-width: 380px; margin: 40px auto; padding: 24px; background-color: white; border-radius: 16px; }`
2. `#search { display: flex; gap: 8px; }`
3. `#card { text-align: center; padding: 16px; border-radius: 12px; background-color: #f2f2f2; }`
4. `#icon, #temp { font-size: 48px; margin: 0; }`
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
--- prompt
Type this in **app.js**:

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
--- steps
1. Click **app.js** and type the code above.
2. Search for a city, then look at the **Console** under your page!
--- tests
test("getWeather returns the weather for a city", async () => { const d = await getWeather("Paris"); check(d && d.city === "Paris" && typeof d.temp === "number" && typeof d.sky === "string", "fetch the address + city, then return await response.json()"); });
test("Searching logs the weather in the Console", async () => { find("#city").value = "Rome"; sendForm(find("#search")); await new Promise((r) => setTimeout(r, 900)); check(logged().some((l) => l.includes("Rome") && l.includes("temp")), "console.log(data) after getting it"); });
test("The form doesn't really send (preventDefault)", () => { find("#city").value = "Oslo"; sendForm(find("#search")); check(!logged().some((l) => l.startsWith("Form sent")), "Call event.preventDefault()"); });
--- hint
The address must be exactly `https://api.example.com/weather?city=` with the city added on the end.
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
--- prompt
1) Under the first two lines of **app.js**, add:

    function showWeather(data) {
      document.querySelector("#place").textContent = data.city;
      document.querySelector("#temp").textContent = data.temp + "°";
      document.querySelector("#sky").textContent = data.sky;
    }

2) Change the submit listener to:

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = await getWeather(input.value.trim());
      showWeather(data);
    });
--- steps
1. Do the 2 parts above.
2. Search for **Paris**, then **Tokyo**!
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
Replace everything from `async function getWeather` to the end of the file with:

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
--- steps
1. Replace the code as shown.
2. Search for **Atlantis**, then for **Paris**.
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
--- prompt
1) Above `function showWeather`, add:

    function iconFor(sky) {
      if (sky === "sunny") return "☀️";
      if (sky === "cloudy") return "☁️";
      if (sky === "rainy") return "🌧️";
      if (sky === "windy") return "💨";
      if (sky === "snowy") return "❄️";
      return "🌈";
    }

2) At the end of `showWeather`, add:

    document.querySelector("#icon").textContent = iconFor(data.sky);
    document.querySelector("#card").className = data.sky;

3) In **style.css**, add a colour for each sky, like:

    #card.sunny { background-color: #ffe27a; }
    #card.rainy { background-color: #b8d4f0; }
    #card.snowy { background-color: #eef6ff; }
--- steps
1. Do the 3 parts above.
2. Search for different cities to see different weather!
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
