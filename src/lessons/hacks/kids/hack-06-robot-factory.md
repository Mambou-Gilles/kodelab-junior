---
number: 6
title: Robot Factory
tagline: Give your Robo Arena robot its own methods.
after: 13
status: full
minutes: 15
---

```exercise
--- title
Hacking Task #6: Smart Robot
--- case
Let's teach your **Robo Arena** robot some tricks! Add two **methods** to the `robot` object:

| Method | What it does |
|---|---|
| `charge()` | adds `10` to `this.energy`, but never more than `100` |
| `status()` | gives back a string like `"Bolt has 60 energy"` |

Then charge the robot **twice** and print `robot.status()`. It should show `Bolt has 70 energy`.
--- steps
1. Inside the object, after `energy: 50,`, write `charge() {`. Add 10 to `this.energy`, and if it's over 100, set it to 100. Close with `},`.
2. Write `status() {` with `` return `${this.name} has ${this.energy} energy`; `` inside. Close with `},`.
3. After the object, call `robot.charge();` two times.
4. Print `robot.status()`.
--- starter
const robot = {
  name: "Bolt",
  energy: 50,
  // add charge() and status() here
};
// Your code goes here
--- tests
test("The console shows Bolt has 70 energy", () => expect(logged()[0]).toBe("Bolt has 70 energy"));
test("charge() never goes over 100", () => { robot.energy = 95; robot.charge(); expect(robot.energy).toBe(100); });
test("status() uses the robot's own name and energy", () => { robot.name = "Nova"; robot.energy = 30; expect(robot.status()).toBe("Nova has 30 energy"); });
test("You used this", () => check(source().includes("this."), "Inside a method, use this.energy and this.name."));
--- hint
Inside a method, `this` means "this robot". Use `this.energy`, not `robot.energy`.
--- solution
const robot = {
  name: "Bolt",
  energy: 50,
  charge() {
    this.energy = this.energy + 10;
    if (this.energy > 100) {
      this.energy = 100;
    }
  },
  status() {
    return `${this.name} has ${this.energy} energy`;
  },
};
robot.charge();
robot.charge();
console.log(robot.status());
```
