---
number: 12
title: Advanced Arrays
tagline: Change, pick and find in one line.
status: full
minutes: 15
---

Lists have super tools. Each tool uses a small arrow function on **every** item.

## `.map()`: change every item

```video
--- src
array-methods.mp4
--- title
map, filter and reduce
--- length
1 min 25 s
```

`map` makes a **new** list. Every item gets changed.

```js run
const scores = [40, 80, 95];
const doubled = scores.map(s => s * 2);
console.log(doubled);
```

```try
--- title
Add five
--- steps
1. Type `const prices = [10, 20];`
2. Type `const more = prices.map(p => p + 5);`
3. Show `more`.
--- starter

--- tests
test("more is 15, 25", () => expect(more).toEqual([15, 25]));
--- hint
`console.log(more);`
--- solution
const prices = [10, 20];
const more = prices.map(p => p + 5);
console.log(more);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log([1, 2, 3].map((n) => n + 1));
--- right
`[2, 3, 4]`
--- wrong
`[1, 2, 3]`
`6`
```

## `.filter()`: keep some

`filter` keeps only the items that pass the test.

```js run
const scores = [40, 80, 95];
const passed = scores.filter(s => s >= 50);
console.log(passed);
```

```try
--- title
Big ones only
--- steps
1. Type `const nums = [3, 12, 7, 20];`
2. Type `const big = nums.filter(n => n > 10);`
3. Show `big`.
--- starter

--- tests
test("big is 12, 20", () => expect(big).toEqual([12, 20]));
--- hint
`console.log(big);`
--- solution
const nums = [3, 12, 7, 20];
const big = nums.filter(n => n > 10);
console.log(big);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log([1, 8, 3, 9].filter((n) => n > 5));
--- right
`[8, 9]`
--- wrong
`[1, 3]`
`[8]`
```

## `.find()`: get the first match

`find` gives back **one** item: the first that passes.

```js run
const scores = [40, 80, 95];
console.log(scores.find(s => s > 90));
```

| Tool | Gives back |
| --- | --- |
| `map` | a new list, every item changed |
| `filter` | a new list, some items kept |
| `find` | one item |

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log([4, 7, 10].find((n) => n > 5));
--- right
`7`
--- wrong
`10`
`[7, 10]`
--- why
`find` gives only the first match.
```

```quiz
--- kind
choice
--- question
What does `.find()` give if nothing matches?
--- right
`undefined`
--- wrong
`0`
A list of everything
```

## What you learned

- `map` changes every item.
- `filter` keeps the ones that pass.
- `find` gets the first one that passes.

```exercise
--- title
Times ten
--- case
Make numbers bigger! Put `1`, `2` and `3` in `nums`, make `big` with `map` (each number times ten), and show `big`.
--- steps
1. Make `nums` with `1`, `2` and `3`.
2. Make `big` with `nums.map(n => n * 10)`.
3. Show `big`.
--- starter

--- tests
test("big is 10, 20, 30", () => expect(big).toEqual([10, 20, 30]));
--- hint
`const big = nums.map(n => n * 10);`
--- solution
const nums = [1, 2, 3];
const big = nums.map(n => n * 10);
console.log(big);
```

```exercise
--- title
Loud names
--- case
Shout the names! Put `"amy"` and `"bo"` in `names`, make `loud` with `map` (each name in capitals), and show `loud`.
--- steps
1. Make `names` with `"amy"` and `"bo"`.
2. Make `loud` with `map`: each name `.toUpperCase()`.
3. Show `loud`.
--- starter

--- tests
test("loud is AMY, BO", () => expect(loud).toEqual(["AMY", "BO"]));
--- hint
`names.map(n => n.toUpperCase())`
--- solution
const names = ["amy", "bo"];
const loud = names.map(n => n.toUpperCase());
console.log(loud);
```

```exercise
--- title
Passes only
--- case
Who passed? Put `30`, `70`, `45` and `90` in `marks`, make `passed` with `filter` (keep marks of `50` or more), and show `passed`.
--- steps
1. Make `marks` with `30`, `70`, `45` and `90`.
2. Make `passed` with `filter`: keep marks `>= 50`.
3. Show `passed`.
--- starter

--- tests
test("passed is 70, 90", () => expect(passed).toEqual([70, 90]));
--- hint
`marks.filter(m => m >= 50)`
--- solution
const marks = [30, 70, 45, 90];
const passed = marks.filter(m => m >= 50);
console.log(passed);
```

```exercise
--- title
Short words
--- case
Find the short words! From `"cat"`, `"elephant"` and `"dog"` in `words`, keep only the words with 3 letters, and show the result.
--- steps
1. Make `words` with `"cat"`, `"elephant"` and `"dog"`.
2. Keep words with `w.length === 3`.
3. Show the result.
--- starter

--- tests
test("The console shows cat and dog", () => expect(logged()).toEqual(["[\"cat\", \"dog\"]"]));
--- hint
`console.log(words.filter(w => w.length === 3));`
--- solution
const words = ["cat", "elephant", "dog"];
console.log(words.filter(w => w.length === 3));
```

```exercise
--- title
Find the winner
--- case
Find the winner! Put `40`, `95` and `60` in `scores`, and show the first score bigger than `90`, using `find`.
--- steps
1. Make `scores` with `40`, `95` and `60`.
2. Show `scores.find(s => s > 90)`.
--- starter

--- tests
test("The console shows 95", () => expect(logged()).toEqual(["95"]));
--- hint
`console.log(scores.find(s => s > 90));`
--- solution
const scores = [40, 95, 60];
console.log(scores.find(s => s > 90));
```

```exercise
--- title
Challenge: find a player
--- case
Find Ben! Make `players` with `{ name: "Ana", score: 120 }` and `{ name: "Ben", score: 95 }`. Use `find` to get the player named `"Ben"`, and show his `score`.
--- steps
1. Make `players` with `{ name: "Ana", score: 120 }` and `{ name: "Ben", score: 95 }`.
2. Use `find` to get the player whose `name === "Ben"`.
3. Show that player's `score`.
--- starter

--- tests
test("The console shows 95", () => expect(logged()).toEqual(["95"]));
test("You used find", () => check(source().includes(".find("), "Use players.find(p => p.name === \"Ben\")"));
--- hint
`const ben = players.find(p => p.name === "Ben");`
--- solution
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 }
];
const ben = players.find(p => p.name === "Ben");
console.log(ben.score);
```
