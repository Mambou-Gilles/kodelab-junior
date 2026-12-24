---
number: 7
title: The Arena Screen
tagline: Bring Robo Arena to a real web page: build the team list and a Battle button.
after: 15
status: full
minutes: 30
---

```exercise
--- title
Hacking Task #7: The Arena Screen
--- case
Robo Arena finally gets a screen! The page already has an empty list `#team`, a button `#battle` and a paragraph `#result`. The robots are in the `robots` array of objects.

Write two functions and connect the button:

- `strongest(list)` returns the robot **object** with the most power.
- `showTeam(list)` empties `#team`, then adds one `<li>` per robot with text like `Bolt (power 7)`. The strongest robot's `<li>` also gets the class `best`.
- Call `showTeam(robots)` when the page starts.
- When `#battle` is clicked, `#result` shows the strongest robot's win, like `Nova wins with power 9!`.

The checks will also call your functions with other robots, so don't type `"Nova"` in: let `strongest` find it.
--- steps
1. In `strongest`, start with `let best = list[0];`, loop over the list, and keep any robot with more power. Return `best`.
2. In `showTeam`, find `#team` and set its `innerHTML` to `""`. Work out `const top = strongest(list);`.
3. Still in `showTeam`, for each robot: `document.createElement("li")`, set its `textContent` to `robot.name + " (power " + robot.power + ")"`, add the class `best` if `robot === top`, and `appendChild` it.
4. Call `showTeam(robots);`.
5. Add a click listener to `#battle` that sets `#result`'s text to `` `${strongest(robots).name} wins with power ${strongest(robots).power}!` ``.
--- html
<h2>Robo Arena</h2>
<ul id="team"></ul>
<button id="battle">Battle!</button>
<p id="result">Press Battle to start.</p>
--- starter
const robots = [
  { name: "Bolt", power: 7 },
  { name: "Nova", power: 9 },
  { name: "Clank", power: 4 },
];

// Your code goes here
--- tests
test("The list shows one item per robot, like Bolt (power 7)", () => expect(findAll("#team li").map((li) => li.textContent.trim())).toEqual(["Bolt (power 7)", "Nova (power 9)", "Clank (power 4)"]));
test("Only the strongest robot's item has the class best", () => {
  const best = findAll("#team li.best");
  expect(best.length).toBe(1);
  expect(best[0].textContent.trim()).toBe("Nova (power 9)");
});
test("Clicking Battle shows: Nova wins with power 9!", () => {
  find("#battle").click();
  expect(textOf("#result")).toBe("Nova wins with power 9!");
});
test("strongest() returns the robot object with the most power", () => {
  const list = [{ name: "A", power: 2 }, { name: "B", power: 8 }, { name: "C", power: 5 }];
  expect(strongest(list)).toBe(list[1]);
});
test("showTeam() empties the list first, then shows the new robots", () => {
  showTeam([{ name: "Zip", power: 3 }, { name: "Zap", power: 6 }]);
  expect(findAll("#team li").map((li) => li.textContent.trim())).toEqual(["Zip (power 3)", "Zap (power 6)"]);
  expect(textOf("#team li.best")).toBe("Zap (power 6)");
});
--- hint
`innerHTML = ""` empties an element. `classList.add("best")` adds a class. Compare robots with `===`: the strongest is the same object as one in the list.
--- solution
const robots = [
  { name: "Bolt", power: 7 },
  { name: "Nova", power: 9 },
  { name: "Clank", power: 4 },
];

function strongest(list) {
  let best = list[0];
  for (const robot of list) {
    if (robot.power > best.power) {
      best = robot;
    }
  }
  return best;
}

function showTeam(list) {
  const team = document.querySelector("#team");
  team.innerHTML = "";
  const top = strongest(list);
  for (const robot of list) {
    const li = document.createElement("li");
    li.textContent = robot.name + " (power " + robot.power + ")";
    if (robot === top) {
      li.classList.add("best");
    }
    team.appendChild(li);
  }
}

showTeam(robots);

document.querySelector("#battle").addEventListener("click", () => {
  const top = strongest(robots);
  document.querySelector("#result").textContent = `${top.name} wins with power ${top.power}!`;
});
```
