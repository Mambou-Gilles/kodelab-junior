---
number: 7
title: The Arena Screen
tagline: Make a Charge button work on the Robo Arena page.
after: 15
status: full
minutes: 15
---

```exercise
--- title
Hacking Task #7: Charge Button
--- case
**Robo Arena** has a web page now! It shows `#energy` and a `#charge` button.

When the button is clicked:

1. Add `10` to `energy` (never more than `100`).
2. Show it in `#energy`, like `Energy: 60`.
3. When energy reaches `100`, add the class `full` to `#energy`, and change the button's text to `Full!`.
--- steps
1. Find the button: `const button = document.querySelector("#charge");`. Find `#energy` the same way.
2. Write `button.addEventListener("click", () => { ... });`.
3. Inside: add 10 to `energy`, and if it's over 100, set it to 100.
4. Still inside: set `#energy`'s `textContent` to `"Energy: " + energy`.
5. Still inside: if `energy === 100`, use `classList.add("full")` on `#energy`, and set the button's `textContent` to `"Full!"`.
--- html
<h2>Robo Arena</h2>
<p id="energy">Energy: 50</p>
<button id="charge">Charge</button>
--- starter
let energy = 50;
// Your code goes here
--- tests
test("One click shows Energy: 60", () => { find("#charge").click(); expect(textOf("#energy")).toBe("Energy: 60"); });
test("More clicks stop at Energy: 100", () => { for (let i = 0; i < 6; i++) find("#charge").click(); expect(textOf("#energy")).toBe("Energy: 100"); });
test("At 100, #energy gets the class full", () => check(find("#energy").classList.contains("full"), 'Add the class "full" to #energy when it reaches 100.'));
test("At 100, the button says Full!", () => expect(textOf("#charge")).toBe("Full!"));
--- hint
Everything that happens on a click goes **inside** the arrow function. Check `if (energy > 100)` before you show the number.
--- solution
let energy = 50;
const button = document.querySelector("#charge");
const energyText = document.querySelector("#energy");
button.addEventListener("click", () => {
  energy = energy + 10;
  if (energy > 100) {
    energy = 100;
  }
  energyText.textContent = "Energy: " + energy;
  if (energy === 100) {
    energyText.classList.add("full");
    button.textContent = "Full!";
  }
});
```
