---
number: 21
title: What Next: Your Coding Journey
tagline: Keep building, experimenting and levelling up.
status: starter
---

## The big idea

You've covered the core of JavaScript. The best way to get better now is to build small projects of your own, read error messages carefully, and use `console.log()` to investigate when something goes wrong. After that, popular next steps are React for bigger apps and Node.js for servers.

## The card's example

```js run
const skills = ["Variables", "Loops", "DOM", "APIs"];
const nextStep = "Build Something Awesome!";

console.log(`Mastered: ${skills.length} topics`); // "Mastered: 4 topics"
console.log(nextStep); // "Build Something Awesome!"
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to see your output, then **Check** to confirm it matches.
--- starter
// Type the example here

--- tests
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Mastered: 4 topics", "Build Something Awesome!"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const skills = ["Variables", "Loops", "DOM", "APIs"];
const nextStep = "Build Something Awesome!";

console.log(`Mastered: ${skills.length} topics`); // "Mastered: 4 topics"
console.log(nextStep); // "Build Something Awesome!"
```

## Coming in the full lesson

- Ten project ideas, from easy to hard
- Debugging like a pro with DevTools and breakpoints
- Using Git and GitHub to save and share your work
- Where to go next: React, Node.js and TypeScript
- Final challenge: plan and build your own app

[Open the playground](#playground)
