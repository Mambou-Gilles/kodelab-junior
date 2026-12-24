---
number: 3
title: Power Moves
tagline: Write functions to heal your robot and check if it's out.
after: 8
status: full
minutes: 10
---

```exercise
--- title
Hacking Task #3: Repair Shop
--- case
**Robo Arena** needs a repair shop! Write two functions:

| Function | What it gives back |
|---|---|
| `heal(energy)` | `energy + 10`, but never more than `100` |
| `isOut(energy)` | `true` if energy is `0` or less, else `false` |

Then print `heal(95)` (it should show `100`) and `isOut(0)` (it should show `true`).
--- steps
1. Write `function heal(energy) {`. Inside, make `let newEnergy = energy + 10;`.
2. If `newEnergy > 100`, set it to `100`. Then `return newEnergy;`.
3. Write `function isOut(energy) {` with `return energy <= 0;` inside.
4. Print `heal(95)` and `isOut(0)`.
--- starter
// Your functions go here
--- tests
test("heal() adds 10", () => expect(heal(50)).toBe(60));
test("heal() never goes over 100", () => { expect(heal(95)).toBe(100); expect(heal(100)).toBe(100); });
test("isOut() is true at 0 or less, false above 0", () => { expect(isOut(0)).toBe(true); expect(isOut(-3)).toBe(true); expect(isOut(1)).toBe(false); });
test("The console shows 100, then true", () => expect(logged().slice(0, 2)).toEqual(["100", "true"]));
--- hint
Use `return` to give the answer back. An `if` can fix the energy before you return it.
--- solution
function heal(energy) {
  let newEnergy = energy + 10;
  if (newEnergy > 100) {
    newEnergy = 100;
  }
  return newEnergy;
}

function isOut(energy) {
  return energy <= 0;
}

console.log(heal(95));
console.log(isOut(0));
```
