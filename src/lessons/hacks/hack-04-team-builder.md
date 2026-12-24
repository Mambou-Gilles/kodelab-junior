---
number: 4
title: Team Builder
tagline: Use arrays to split Robo Arena robots into two fair teams.
after: 9
status: full
minutes: 25
---

```exercise
--- title
Hacking Task #4: Team Builder
--- case
Robo Arena is getting a team mode! The robots in the `robots` array need to be split into two teams, Team A and Team B, by taking turns: the 1st robot goes to Team A, the 2nd to Team B, the 3rd to Team A, and so on.

Write three functions:

- `makeTeams(list)` returns an array holding two arrays, `[teamA, teamB]`. It must not change `list` itself.
- `addRobot(teams, name)` adds a new robot to the **smaller** team (Team A if they're the same size), then returns `teams`.
- `printTeams(teams)` prints two lines, with the names joined by `", "`, like `Team A: Bolt, Clank, Gizmo`.

Then make the teams from `robots`, add a new robot called `"Sparky"`, and print the teams. Your console should show:

    Team A: Bolt, Clank, Gizmo, Sparky
    Team B: Zappy, Nova, Rusty
--- steps
1. In `makeTeams`, make two empty arrays. Loop over `list` with a `for` loop: if the index `i` is even (`i % 2 === 0`), push the robot into Team A, otherwise into Team B. Return `[teamA, teamB]`.
2. In `addRobot`, compare `teams[0].length` and `teams[1].length`, push the name into the right one, and return `teams`.
3. In `printTeams`, print `"Team A: " + teams[0].join(", ")` and the same for Team B.
4. Call them: `const teams = makeTeams(robots);`, `addRobot(teams, "Sparky");`, `printTeams(teams);`.
--- starter
const robots = ["Bolt", "Zappy", "Clank", "Nova", "Gizmo", "Rusty"];

// Your functions go here
--- tests
test("makeTeams() takes turns: 1st to Team A, 2nd to Team B, ...", () => expect(makeTeams(["a", "b", "c", "d", "e"])).toEqual([["a", "c", "e"], ["b", "d"]]));
test("makeTeams() doesn't change the list it was given", () => {
  const list = ["a", "b", "c"];
  makeTeams(list);
  expect(list).toEqual(["a", "b", "c"]);
});
test("addRobot() adds to the smaller team, or Team A when they're equal", () => {
  expect(addRobot([["a"], ["b", "c"]], "x")).toEqual([["a", "x"], ["b", "c"]]);
  expect(addRobot([["a", "b"], ["c"]], "x")).toEqual([["a", "b"], ["c", "x"]]);
  expect(addRobot([["a"], ["b"]], "x")).toEqual([["a", "x"], ["b"]]);
});
test("The console shows both teams, with Sparky in Team A", () => expect(logged().slice(0, 2)).toEqual(["Team A: Bolt, Clank, Gizmo, Sparky", "Team B: Zappy, Nova, Rusty"]));
test("You used a loop in makeTeams", () => check(/\b(for|while)\s*\(/.test(source()), "Loop over the list to share out the robots."));
--- hint
`i % 2 === 0` is true for index 0, 2, 4... (the 1st, 3rd, 5th robot). Build new arrays with `push` instead of changing `list`. `join(", ")` turns an array into one string.
--- solution
const robots = ["Bolt", "Zappy", "Clank", "Nova", "Gizmo", "Rusty"];

function makeTeams(list) {
  const teamA = [];
  const teamB = [];
  for (let i = 0; i < list.length; i++) {
    if (i % 2 === 0) {
      teamA.push(list[i]);
    } else {
      teamB.push(list[i]);
    }
  }
  return [teamA, teamB];
}

function addRobot(teams, name) {
  if (teams[1].length < teams[0].length) {
    teams[1].push(name);
  } else {
    teams[0].push(name);
  }
  return teams;
}

function printTeams(teams) {
  console.log("Team A: " + teams[0].join(", "));
  console.log("Team B: " + teams[1].join(", "));
}

const teams = makeTeams(robots);
addRobot(teams, "Sparky");
printTeams(teams);
```
