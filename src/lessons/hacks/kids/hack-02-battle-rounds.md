---
number: 2
title: Battle Rounds
tagline: Use a loop to charge up your Robo Arena robot.
after: 7
status: full
minutes: 10
---

```exercise
--- title
Hacking Task #2: Charge Up
--- case
Before a battle in **Robo Arena**, your robot charges up from 0% to 100%. Each charge adds `step` percent.

Use a loop to print each charge, then a last line:

    Charge: 25%
    Charge: 50%
    Charge: 75%
    Charge: 100%
    Ready to battle!

The checks will change `step` (to 20 or 50), so let the loop do the counting.
--- steps
1. Write `for (let charge = step; charge <= 100; charge += step) {`.
2. Inside, print `"Charge: " + charge + "%"`.
3. After the loop, print `"Ready to battle!"`.
--- starter
let step = 25;
// Your code goes here
--- tests
test("With step 25, it prints 4 charges, then Ready to battle!", () => expect(logged()).toEqual(["Charge: 25%", "Charge: 50%", "Charge: 75%", "Charge: 100%", "Ready to battle!"]));
test("With step 50, it prints Charge: 50%, Charge: 100%, Ready to battle!", () => expect(rerun({ step: 50 })).toEqual(["Charge: 50%", "Charge: 100%", "Ready to battle!"]));
test("With step 20, it prints 5 charges and ends at 100%", () => {
  const out = rerun({ step: 20 });
  expect(out.length).toBe(6);
  expect(out[4]).toBe("Charge: 100%");
});
test("You used a loop", () => check(/\b(for|while)\s*\(/.test(source()), "Use a for loop."));
--- hint
Start the loop at `step`, keep going while it's `<= 100`, and add `step` each time.
--- solution
let step = 25;
for (let charge = step; charge <= 100; charge += step) {
  console.log("Charge: " + charge + "%");
}
console.log("Ready to battle!");
```
