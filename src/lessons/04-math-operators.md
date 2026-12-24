---
number: 4
title: Math & Operators
tagline: Doing calculations and joining text together.
status: full
minutes: 45
---

The card shows JavaScript as a calculator: the four basic sums, the remainder operator `%`, shortcuts like `+=` and `++`, and using `+` to glue text together. Every game, shop and app does maths behind the scenes: scores, prices, timers, health bars. This lesson gives you all the tools for it.

## The basic four

The symbols that do maths are called **operators**. You've met them already:

| Operator | Does | Example | Result |
| --- | --- | --- | --- |
| `+` | add | `10 + 5` | `15` |
| `-` | subtract | `10 - 3` | `7` |
| `*` | multiply | `4 * 2` | `8` |
| `/` | divide | `20 / 4` | `5` |

They work with numbers and with variables that hold numbers:

```js run
const width = 8;
const height = 5;

const area = width * height;
const perimeter = width + height + width + height;

console.log("Area:", area);
console.log("Perimeter:", perimeter);
```

Division doesn't have to come out even. JavaScript gives you the decimal answer:

```js run
console.log(10 / 4);
console.log(7 / 2);
```

```try
--- title
Pocket money maths
--- steps
1. Create `weekly` holding `50` (pocket money per week).
2. Create `weeks` holding `6`.
3. Create `saved` holding `weekly * weeks`.
4. Print `saved`. It should be `300`.
--- starter

--- tests
test("saved is 300", () => expect(saved).toBe(300));
test("saved is worked out from the variables", () => check(/saved\s*=\s*weekly\s*\*\s*weeks/.test(source()), "Write const saved = weekly * weeks;"));
test("The console prints 300", () => expect(logged()).toEqual(["300"]));
--- hint
`const saved = weekly * weeks;`
--- solution
const weekly = 50;
const weeks = 6;
const saved = weekly * weeks;
console.log(saved);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(20 / 4);
--- right
`5`
--- wrong
`80`
`16`
--- why
`/` divides.
```

## Which comes first? Order of operations

JavaScript follows the same rules as maths class: **multiply and divide happen before add and subtract**. Use brackets `( )` to make something happen first.

```js run
console.log(2 + 3 * 4);    // 3 * 4 first, then + 2
console.log((2 + 3) * 4);  // brackets first: 5 * 4
```

When in doubt, add brackets. They make your meaning clear to JavaScript and to anyone reading your code.

```try
--- title
Fix the average
--- prompt
To find the average of three test scores, you add them up and then divide by 3. This code gives the wrong answer. Run it to see.
--- steps
1. Add brackets so the three scores are added up **before** dividing.
2. `average` should be `80`.
--- starter
const average = 70 + 80 + 90 / 3;
console.log(average);
--- tests
test("average is 80", () => expect(average).toBe(80));
test("You used brackets", () => check(source().includes("("), "Put brackets around the three scores."));
--- hint
`(70 + 80 + 90) / 3`
--- solution
const average = (70 + 80 + 90) / 3;
console.log(average);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log((2 + 3) * 4);
--- right
`20`
--- wrong
`14`
`24`
--- why
Brackets go first: 2 + 3 is 5, then 5 * 4 is 20.
```

## Remainder: `%`

`%` is called the **remainder** operator (some people say *modulo*). It doesn't do percentages! It tells you what's **left over** after dividing.

```js run
console.log(10 % 3); // 10 ÷ 3 = 3, with 1 left over
console.log(17 % 5); // 17 ÷ 5 = 3, with 2 left over
console.log(20 % 4); // divides exactly, 0 left over
```

Remainder is surprisingly useful:

- **Even or odd?** A number is even if `number % 2` is `0`.
- **Sharing:** 14 sweets between 4 friends: `14 % 4` is how many are left over.
- **Every 5th turn:** `turn % 5 === 0` is true on turns 5, 10, 15…

```js run
console.log(8 % 2);  // 0, so 8 is even
console.log(7 % 2);  // 1, so 7 is odd
```

```try
--- title
Share the sweets
--- steps
1. There are `23` sweets and `5` friends.
2. Create `leftOver` holding the number of sweets left after sharing them out equally. Use `%`.
3. Print it. It should be `3`.
--- starter
const sweets = 23;
const friends = 5;

--- tests
test("leftOver is 3", () => expect(leftOver).toBe(3));
test("You used %", () => check(/sweets\s*%\s*friends/.test(source()), "Use sweets % friends."));
test("The console prints 3", () => expect(logged()).toEqual(["3"]));
--- hint
`const leftOver = sweets % friends;`
--- solution
const sweets = 23;
const friends = 5;
const leftOver = sweets % friends;
console.log(leftOver);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(17 % 5);
--- right
`2`
--- wrong
`3`
`3.4`
--- why
5 goes into 17 three times (15), with 2 left over.
```

## Powers: `**`

`**` raises a number to a power. `2 ** 3` means 2 × 2 × 2.

```js run
console.log(2 ** 3);  // 8
console.log(5 ** 2);  // 25, five squared
console.log(10 ** 6); // a million
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(2 ** 3);
--- right
`8`
--- wrong
`6`
`5`
--- why
2 ** 3 means 2 × 2 × 2.
```

```quiz
--- kind
fill
--- question
Fill in the operator so this prints `100`.
--- code
console.log(10 ___ 2);
--- right
`**`
--- wrong
`*`
`%`
--- why
10 ** 2 is 10 × 10.
```

## Shortcuts for updating variables

In Topic 2 you added to a variable with `score = score + 10`. This happens so often that JavaScript has shortcuts:

| Shortcut | Means the same as |
| --- | --- |
| `score += 10` | `score = score + 10` |
| `score -= 10` | `score = score - 10` |
| `score *= 2` | `score = score * 2` |
| `score /= 2` | `score = score / 2` |
| `score++` | `score = score + 1` |
| `score--` | `score = score - 1` |

```js run
let score = 0;

score += 50;  // collected a gem
console.log(score);

score -= 20;  // hit a trap
console.log(score);

score *= 2;   // double-points bonus
console.log(score);

score++;      // one extra point
console.log(score);
```

`++` and `--` are everywhere in real code, especially in loops (Topic 7). Remember: shortcuts only work on `let` variables, because they change the value.

```try
--- title
Power-ups
--- steps
1. `health` starts at `100`.
2. Use `-=` to take away `30` (a monster hit you).
3. Use `+=` to add `15` (you found a potion).
4. Use `++` to add `1` more.
5. Print `health`. It should be `86`.
--- starter
let health = 100;

--- tests
test("health is 86", () => expect(health).toBe(86));
test("You used -=, += and ++", () => check(source().includes("-=") && source().includes("+=") && source().includes("++"), "Use each of the three shortcuts once."));
test("The console prints 86", () => expect(logged()).toEqual(["86"]));
--- hint
`health -= 30;` then `health += 15;` then `health++;`
--- solution
let health = 100;
health -= 30;
health += 15;
health++;
console.log(health);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let points = 10;
points += 5;
points++;
console.log(points);
--- right
`16`
--- wrong
`15`
`11`
--- why
`+= 5` adds 5 (15), then `++` adds 1 (16).
```

## Joining text with `+`

When `+` has a **string** on either side, it joins instead of adding. This is called **concatenation** (a long word for "joining together").

```js run
const firstName = "Super";
const lastName = "Hero";

console.log(firstName + lastName);       // no space!
console.log(firstName + " " + lastName); // add a space yourself
console.log("Level " + 5);               // a number joins as text
```

`+` doesn't add spaces for you. You have to put them inside the quotes yourself.

Watch out when mixing numbers and strings. JavaScript works from left to right:

```js run
console.log("Score: " + 10 + 5);   // "Score: 10" then + 5 joins: "Score: 105"
console.log("Score: " + (10 + 5)); // brackets do the maths first: "Score: 15"
```

`+=` works for strings too. It adds text onto the end:

```js run
let story = "Once upon a time";
story += ", there was a robot";
story += " who loved JavaScript.";
console.log(story);
```

```try
--- title
Build a message
--- steps
1. Create `player` holding `"Kai"` and `level` holding `7`.
2. Create `message` by joining them with `+` so it says exactly `Kai is on level 7`.
3. Print `message`.
--- starter

--- tests
test('message is "Kai is on level 7"', () => expect(message).toBe("Kai is on level 7"));
test("message is built from the variables", () => check(/message\s*=\s*player\s*\+/.test(source()) && source().includes("level"), "Build it as player + \" is on level \" + level"));
test("It is printed", () => expect(logged()).toEqual(["Kai is on level 7"]));
--- hint
`const message = player + " is on level " + level;` Notice the spaces inside the quotes.
--- solution
const player = "Kai";
const level = 7;
const message = player + " is on level " + level;
console.log(message);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let name = "Mia";
console.log("Hi " + name + "!");
--- right
`Hi Mia!`
--- wrong
`Hi name!`
`HiMia!`
--- why
The space is inside the first string, so it stays.
```

## Rounding numbers

JavaScript has a built-in toolbox called `Math`. Three of its tools round decimals:

| Tool | Does | `Math.___(4.3)` | `Math.___(4.7)` |
| --- | --- | --- | --- |
| `Math.round()` | to the nearest whole number | `4` | `5` |
| `Math.floor()` | always **down** (like a floor) | `4` | `4` |
| `Math.ceil()` | always **up** (like a ceiling) | `5` | `5` |

```js run
console.log(Math.round(4.3), Math.round(4.7));
console.log(Math.floor(4.3), Math.floor(4.7));
console.log(Math.ceil(4.3), Math.ceil(4.7));
```

When does each one make sense? If 10 people share 3 cars that seat 4, you need `Math.ceil(10 / 4)` = 3 cars, because you can't leave anyone behind. If you can afford 7.8 sweets, you can buy `Math.floor(7.8)` = 7.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(Math.round(4.5), Math.floor(4.9));
--- right
`5 4`
--- wrong
`4 4`
`5 5`
--- why
`Math.round` goes to the nearest whole number (4.5 goes up). `Math.floor` always goes down.
```

```quiz
--- kind
choice
--- question
Which one always rounds **up**?
--- right
`Math.ceil`
--- wrong
`Math.floor`
`Math.round`
```

## Random numbers for games

`Math.random()` gives a random decimal between 0 and 1 (it can be 0 but never quite 1). Run this a few times and you'll get a different answer each time:

```js run
console.log(Math.random());
```

To get a random **whole number**, like a dice roll from 1 to 6, use this recipe:

```js run
const roll = Math.floor(Math.random() * 6) + 1;
console.log("You rolled", roll);
```

Here's how it works, step by step:

1. `Math.random()` gives something like `0.53`.
2. `* 6` stretches it to between 0 and 5.99…, like `3.18`.
3. `Math.floor()` rounds down to a whole number from 0 to 5: `3`.
4. `+ 1` shifts it to between 1 and 6: `4`.

Change the `6` to get a different range: `Math.floor(Math.random() * 10) + 1` gives 1 to 10.

```try
--- title
Roll a 20-sided dice
--- prompt
Some board games use a dice with 20 sides.
--- steps
1. Create `roll` holding a random whole number from **1 to 20**, using the dice recipe.
2. Print it. Run it a few times to see it change.
--- starter

--- tests
test("roll is a whole number", () => expect(Number.isInteger(roll)).toBe(true));
test("roll is between 1 and 20", () => check(roll >= 1 && roll <= 20, "roll must be from 1 to 20. Got " + roll + "."));
test("You used Math.random and Math.floor", () => check(source().includes("Math.random()") && source().includes("Math.floor("), "Use the recipe: Math.floor(Math.random() * 20) + 1"));
test("It can reach 20", () => check(/\*\s*20/.test(source()) && /\+\s*1\b/.test(source()), "Multiply by 20 and add 1 so the range is 1 to 20."));
--- hint
Copy the dice recipe and change the `6` to `20`.
--- solution
const roll = Math.floor(Math.random() * 20) + 1;
console.log(roll);
```

```quiz
--- kind
choice
--- question
Which line gives a whole number from 1 to 6, like a dice?
--- right
`Math.floor(Math.random() * 6) + 1`
--- wrong
`Math.random(6)`
`Math.floor(Math.random() * 6)`
--- why
`Math.random() * 6` is between 0 and 5.99. Floor gives 0 to 5, and + 1 makes it 1 to 6.
```

```quiz
--- kind
choice
--- question
What does `Math.random()` give you?
--- right
A decimal from 0 up to (but not including) 1
--- wrong
A whole number from 1 to 100
The same number every time
```

## A quirk with decimals

Computers store decimals in a way that sometimes leaves tiny errors:

```js run
console.log(0.1 + 0.2);
```

This happens in almost every programming language, not just JavaScript. For money, programmers often count in **cents** (whole numbers) instead, or round the result when showing it.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(0.1 + 0.2 === 0.3);
--- right
`false`
--- wrong
`true`
`0.3`
--- why
Computers store some decimals slightly off: 0.1 + 0.2 is 0.30000000000000004.
```

```quiz
--- kind
choice
--- question
How can you show `0.1 + 0.2` as a neat 0.3 on the page?
--- right
`(0.1 + 0.2).toFixed(1)`
--- wrong
`Math.random(0.1 + 0.2)`
`0.1 + 0.2 + "neat"`
```

## Common mistakes

**1. Forgetting the order of operations.** `10 + 20 / 2` is `20`, not `15`. Use brackets: `(10 + 20) / 2`.

**2. Thinking `%` means percent.** `50 % 10` is `0` (the remainder), not 5. For 10% of 50, write `50 * 10 / 100`.

**3. Numbers stored as strings.** `"5" + 3` is `"53"`. Convert with `Number()` first (Topic 3).

**4. Missing spaces when joining.** `"Hello" + name` gives `HelloAlex`. Add the space: `"Hello " + name`.

**5. Using shortcuts on a `const`.** `const score = 0; score++;` is an error, because `++` changes the value. Use `let`.

```js run
console.log(10 + 20 / 2);   // 20
console.log((10 + 20) / 2); // 15
console.log(50 % 10);       // 0, not a percentage
console.log(50 * 10 / 100); // 5, that's 10% of 50
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("10" - 2, "10" + 2);
--- right
`8 102`
--- wrong
`8 12`
`102 102`
--- why
`-` only works with numbers, so "10" becomes 10. `+` with a string joins text.
```

## Recap

- `+ - * /` do the basic maths. `**` is "to the power of".
- Multiply and divide happen before add and subtract. Brackets go first.
- `%` gives the **remainder** after dividing: great for even/odd and sharing.
- `+=`, `-=`, `*=`, `/=`, `++` and `--` are shortcuts for updating `let` variables.
- With a string involved, `+` **joins** text. Add your own spaces.
- `Math.round`, `Math.floor` and `Math.ceil` round numbers. `Math.floor(Math.random() * n) + 1` gives a random whole number from 1 to n.

Next up is **Topic 5: String Methods**, with tools for changing and searching text.

```exercise
--- title
Add it up
--- case
Two classes are going on a trip: one has 15 students and the other has 27. Store `15 + 27` in `total` and print it. It should be `42`.
--- steps
1. Create `total` holding `15 + 27`.
2. Print it. It should be `42`.
--- starter

--- tests
test("total is 42", () => expect(total).toBe(42));
test("You wrote the sum", () => check(/15\s*\+\s*27/.test(source()), "Write 15 + 27 and let JavaScript work it out."));
--- hint
`const total = 15 + 27;`
--- solution
const total = 15 + 27;
console.log(total);
```

```exercise
--- title
Brackets first
--- case
A game gives you 10 points plus a 5-point bonus, and then doubles the whole thing. Store the result in `result`: it should be `30`. Watch the order of operations.
--- steps
1. Create `result` holding 10 plus 5, **then** times 2.
2. `result` should be `30`. You'll need brackets.
--- starter

--- tests
test("result is 30", () => expect(result).toBe(30));
test("You used brackets", () => check(source().includes("("), "Use brackets so the adding happens first."));
--- hint
`const result = (10 + 5) * 2;`
--- solution
const result = (10 + 5) * 2;
```

```exercise
--- title
Average score
--- case
A student scored `60`, `75` and `90` in three tests. Work out the `average` (add them, then divide by 3 with `/ 3`) so it comes out as `75`.
--- steps
1. Create `average` holding the average of `60`, `75` and `90`.
2. Add them up, then divide by 3. It should be `75`.
--- starter

--- tests
test("average is 75", () => expect(average).toBe(75));
test("You added the three scores and divided by 3", () => check(source().includes("(") && source().includes("/ 3") || source().includes("/3"), "Write (60 + 75 + 90) / 3"));
--- hint
`const average = (60 + 75 + 90) / 3;`
--- solution
const average = (60 + 75 + 90) / 3;
```

```exercise
--- title
Odd or even?
--- case
To tell odd from even numbers, check the remainder after dividing by 2. Store `14 % 2` in `a` and `9 % 2` in `b`, then print both on one line: `0 1`.
--- steps
1. Create `a` holding `14 % 2`.
2. Create `b` holding `9 % 2`.
3. Print both on one line. It should print `0 1`, because 14 is even and 9 is odd.
--- starter

--- tests
test("a is 0", () => expect(a).toBe(0));
test("b is 1", () => expect(b).toBe(1));
test('The console prints "0 1"', () => expect(logged()).toEqual(["0 1"]));
test("You used %", () => check((source().match(/%/g) || []).length >= 2, "Use % to find each remainder."));
--- hint
`const a = 14 % 2;` and `const b = 9 % 2;` then `console.log(a, b);`
--- solution
const a = 14 % 2;
const b = 9 % 2;
console.log(a, b);
```

```exercise
--- title
Pizza party
--- case
8 slices of pizza are shared equally between 3 friends, and nobody gets a part-slice. Using the variables in the editor, work out how many whole slices `each` friend gets (with `Math.floor`), and how many are `left` over (with `%`). Both should be `2`.
--- prompt
8 slices of pizza are shared equally between 3 friends. Nobody gets a part-slice.
--- steps
1. Create `each` holding how many **whole** slices each friend gets. Use `Math.floor` and `/`.
2. Create `left` holding how many slices are left over. Use `%`.
3. `each` should be `2` and `left` should be `2`.
--- starter
const slices = 8;
const friends = 3;

--- tests
test("each is 2", () => expect(each).toBe(2));
test("left is 2", () => expect(left).toBe(2));
test("You used Math.floor and %", () => check(source().includes("Math.floor(") && source().includes("%"), "Use Math.floor(slices / friends) and slices % friends."));
--- hint
`const each = Math.floor(slices / friends);` and `const left = slices % friends;`
--- solution
const slices = 8;
const friends = 3;
const each = Math.floor(slices / friends);
const left = slices % friends;
```

```exercise
--- title
Shortcut combo
--- case
Your `points` start at `50`. During the game you use the shortcut operators: `+=` adds `25`, `-=` takes away `10`, then `*=` doubles it. `points` should end up as `130`.
--- steps
1. `points` starts at `50`.
2. Use `+=` to add `25`.
3. Use `-=` to take away `10`.
4. Use `*=` to double it.
5. `points` should end up as `130`.
--- starter
let points = 50;

--- tests
test("points is 130", () => expect(points).toBe(130));
test("You used +=, -= and *=", () => check(source().includes("+=") && source().includes("-=") && source().includes("*="), "Use each of the three shortcuts."));
--- hint
`points += 25;` then `points -= 10;` then `points *= 2;`
--- solution
let points = 50;
points += 25;
points -= 10;
points *= 2;
```

```exercise
--- title
Countdown with --
--- case
The player has `3` lives and gets hit twice. Take one life away each time with `--`, then print `lives`. It should be `1`.
--- steps
1. `lives` starts at `3`.
2. Use `--` twice to take away 2 lives.
3. Print `lives`. It should be `1`.
--- starter
let lives = 3;

--- tests
test("lives is 1", () => expect(lives).toBe(1));
test("You used -- twice", () => check((source().match(/--/g) || []).length >= 2, "Write lives--; twice."));
test("The console prints 1", () => expect(logged()).toEqual(["1"]));
--- hint
`lives--;` on two lines.
--- solution
let lives = 3;
lives--;
lives--;
console.log(lives);
```

```exercise
--- title
Name tag
--- case
A conference needs name tags. Store `"Ada"` in `firstName` and `"Lovelace"` in `lastName`, join them with a space into `fullName`, then make `tag` say exactly `Hello, my name is Ada Lovelace` using `fullName`. Print `tag`.
--- steps
1. Create `firstName` holding `"Ada"` and `lastName` holding `"Lovelace"`.
2. Create `fullName` by joining them with a space in between.
3. Create `tag` that says exactly `Hello, my name is Ada Lovelace` using `fullName`.
4. Print `tag`.
--- starter

--- tests
test('fullName is "Ada Lovelace"', () => expect(fullName).toBe("Ada Lovelace"));
test("tag has the right text", () => expect(tag).toBe("Hello, my name is Ada Lovelace"));
test("tag is printed", () => expect(logged()).toEqual(["Hello, my name is Ada Lovelace"]));
test("You joined the variables with +", () => check(/fullName\s*=\s*firstName\s*\+/.test(source()), 'Build fullName as firstName + " " + lastName'));
--- hint
`const fullName = firstName + " " + lastName;` then `const tag = "Hello, my name is " + fullName;`
--- solution
const firstName = "Ada";
const lastName = "Lovelace";
const fullName = firstName + " " + lastName;
const tag = "Hello, my name is " + fullName;
console.log(tag);
```

```exercise
--- title
Round it three ways
--- case
A shop price is `19.6`. Round it three ways with `Math.round`, `Math.floor` and `Math.ceil`: `nearest` is `price` rounded to the nearest whole number, `down` is `price` rounded down, and `up` is `19.2` rounded up. They should be `20`, `19` and `20`.
--- steps
1. `price` is `19.6`.
2. Create `nearest` holding `price` rounded to the nearest whole number.
3. Create `down` holding `price` rounded down.
4. Create `up` holding `19.2` rounded up.
5. They should be `20`, `19` and `20`.
--- starter
const price = 19.6;

--- tests
test("nearest is 20", () => expect(nearest).toBe(20));
test("down is 19", () => expect(down).toBe(19));
test("up is 20", () => expect(up).toBe(20));
test("You used Math.round, Math.floor and Math.ceil", () => check(source().includes("Math.round(") && source().includes("Math.floor(") && source().includes("Math.ceil("), "Use one of each rounding tool."));
--- hint
`const nearest = Math.round(price);`, `const down = Math.floor(price);`, `const up = Math.ceil(19.2);`
--- solution
const price = 19.6;
const nearest = Math.round(price);
const down = Math.floor(price);
const up = Math.ceil(19.2);
```

```exercise
--- title
Challenge: time converter
--- case
A game timer counts `totalSeconds`, here `135`, but players want minutes and seconds. Work out how many whole `minutes` that is from `totalSeconds` (60 seconds in a minute, rounding down with `Math.floor`) and how many `seconds` are left over (with `%`), then build `display` to say exactly `2 min 15 sec` from your variables, and print `display`.
--- prompt
A game timer counts in seconds, but players want to see minutes and seconds.
--- steps
1. `totalSeconds` is `135`.
2. Create `minutes` holding how many **whole** minutes that is. (There are 60 seconds in a minute.)
3. Create `seconds` holding the seconds left over.
4. Create `display` that says exactly `2 min 15 sec`, built from your variables.
5. Print `display`.
--- starter
const totalSeconds = 135;

--- tests
test("minutes is 2", () => expect(minutes).toBe(2));
test("seconds is 15", () => expect(seconds).toBe(15));
test('display is "2 min 15 sec"', () => expect(display).toBe("2 min 15 sec"));
test("display is printed", () => expect(logged()).toEqual(["2 min 15 sec"]));
test("You calculated it from totalSeconds", () => check(source().includes("Math.floor(totalSeconds") && source().includes("totalSeconds %"), "Use Math.floor(totalSeconds / 60) and totalSeconds % 60."));
--- hint
`Math.floor(totalSeconds / 60)` gives the whole minutes. `totalSeconds % 60` gives what's left over. Then join: `minutes + " min " + seconds + " sec"`.
--- solution
const totalSeconds = 135;
const minutes = Math.floor(totalSeconds / 60);
const seconds = totalSeconds % 60;
const display = minutes + " min " + seconds + " sec";
console.log(display);
```
