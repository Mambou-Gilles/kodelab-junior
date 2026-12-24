---
number: 3
title: Power Moves
tagline: Turn the Robo Arena rules into functions you can use again and again.
after: 8
status: full
minutes: 25
---

```exercise
--- title
Hacking Task #3: Power Moves
--- case
The Robo Arena code is getting long, and the team keeps copying the same rules around. Your job: turn the rules into **functions**. Remember: drill breaks shield, shield blocks laser, laser melts drill.

Write three functions:

- `beats(move, otherMove)` returns `true` if `move` beats `otherMove`, and `false` otherwise (also for a draw).
- `damage(power, move, rivalMove)` returns how much damage a hit does: double the power (`power * 2`) if your move beats the rival's, half the power rounded down (`Math.floor(power / 2)`) if the rival's move beats yours, or just `power` for a draw. It must use `beats` to decide.
- `report(name, power, move, rivalMove)` returns a sentence like `"Bolt uses laser for 14 damage!"`. It must use `damage` to work out the number.

Finally, print the report for **Bolt**, with power `7`, using `"laser"` against a `"drill"`.
--- steps
1. In `beats`, return `true` for the three winning pairs (join them with `||`), and `false` for everything else.
2. In `damage`, use `if (beats(move, rivalMove))` to return `power * 2`, then `else if (beats(rivalMove, move))` to return `Math.floor(power / 2)`, and otherwise return `power`.
3. In `report`, return `name + " uses " + move + " for " + damage(power, move, rivalMove) + " damage!"`.
4. Print `report("Bolt", 7, "laser", "drill")`.
--- starter
// Robo Arena: drill breaks shield, shield blocks laser, laser melts drill.
function beats(move, otherMove) {
  // return true or false
}

function damage(power, move, rivalMove) {
}

function report(name, power, move, rivalMove) {
}

// Print what happens when Bolt (power 7) uses laser against a drill:
--- tests
test("beats() returns true for the three winning pairs", () => {
  expect(beats("drill", "shield")).toBe(true);
  expect(beats("shield", "laser")).toBe(true);
  expect(beats("laser", "drill")).toBe(true);
});
test("beats() returns false for losing pairs and draws", () => {
  for (const [a, b] of [["shield", "drill"], ["laser", "shield"], ["drill", "laser"], ["drill", "drill"], ["laser", "laser"]]) check(beats(a, b) === false, "beats(\"" + a + "\", \"" + b + "\") should return false.");
});
test("damage() doubles, halves (rounded down) or keeps the power", () => {
  expect(damage(10, "drill", "shield")).toBe(20);
  expect(damage(7, "drill", "laser")).toBe(3);
  expect(damage(9, "laser", "laser")).toBe(9);
});
test("damage() uses beats() and report() uses damage()", () => {
  const s = source();
  check(s.replace(/function\s+beats\s*\(/, "").includes("beats("), "Call beats(...) inside damage.");
  check(s.replace(/function\s+damage\s*\(/, "").includes("damage("), "Call damage(...) inside report.");
});
test("report() returns the sentence", () => expect(report("Nova", 5, "shield", "laser")).toBe("Nova uses shield for 10 damage!"));
test("The console shows: Bolt uses laser for 14 damage!", () => expect(logged()).toContain("Bolt uses laser for 14 damage!"));
--- hint
Each function should `return` its answer, not print it. Only the last line prints. In `damage`, ask `beats(move, rivalMove)` first, then `beats(rivalMove, move)`.
--- solution
// Robo Arena: drill breaks shield, shield blocks laser, laser melts drill.
function beats(move, otherMove) {
  return (move === "drill" && otherMove === "shield") || (move === "shield" && otherMove === "laser") || (move === "laser" && otherMove === "drill");
}

function damage(power, move, rivalMove) {
  if (beats(move, rivalMove)) {
    return power * 2;
  } else if (beats(rivalMove, move)) {
    return Math.floor(power / 2);
  }
  return power;
}

function report(name, power, move, rivalMove) {
  return name + " uses " + move + " for " + damage(power, move, rivalMove) + " damage!";
}

// Print what happens when Bolt (power 7) uses laser against a drill:
console.log(report("Bolt", 7, "laser", "drill"));
```
