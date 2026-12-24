---
number: 4
title: Team Builder
tagline: Use an array to build your Robo Arena team.
after: 9
status: full
minutes: 10
---

```exercise
--- title
Hacking Task #4: My Team
--- case
Your **Robo Arena** team is in the `team` array. A new robot, `"Nova"`, wants to join!

1. Add `"Nova"` to the end of the team.
2. Print how big the team is: `Team size: 4`.
3. Use a loop to print every robot with its number:

    Robot 1: Bolt
    Robot 2: Zappy
    Robot 3: Clank
    Robot 4: Nova
--- steps
1. Write `team.push("Nova");`.
2. Print `"Team size: " + team.length`.
3. Write `for (let i = 0; i < team.length; i++) {` and print `"Robot " + (i + 1) + ": " + team[i]` inside.
--- starter
let team = ["Bolt", "Zappy", "Clank"];
// Your code goes here
--- tests
test("Nova is now at the end of the team", () => expect(team).toEqual(["Bolt", "Zappy", "Clank", "Nova"]));
test("The console shows Team size: 4, then each robot with its number", () => expect(logged()).toEqual(["Team size: 4", "Robot 1: Bolt", "Robot 2: Zappy", "Robot 3: Clank", "Robot 4: Nova"]));
test("You used push and a loop", () => check(source().includes(".push(") && /\b(for|while)\s*\(/.test(source()), "Use push to add Nova, and a loop to print the robots."));
--- hint
Index numbers start at 0, but people count from 1. Print `i + 1` (in brackets!).
--- solution
let team = ["Bolt", "Zappy", "Clank"];
team.push("Nova");
console.log("Team size: " + team.length);
for (let i = 0; i < team.length; i++) {
  console.log("Robot " + (i + 1) + ": " + team[i]);
}
```
