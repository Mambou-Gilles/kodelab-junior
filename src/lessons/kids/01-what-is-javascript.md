---
number: 1
title: What is JavaScript?
tagline: The language that makes websites move!
status: full
minutes: 15
---

Hi, coder! 👋 In this lesson you will write your very first code.

Here's how it works: in **Learn**, read the **Example** and press **Run example**. Then go to **Practice**: answer the questions and try it yourself in the **Your turn** box. Press **Check** to see if you got it right. Get it right to open the next lesson!

## Three languages, three jobs

Websites are made with three languages. Think of a house:

| Language | Its job | In a house |
| --- | --- | --- |
| **HTML** | What is on the page | The walls |
| **CSS** | How it looks | The paint |
| **JavaScript** | What it does | The electricity |

JavaScript makes things happen. Press **Run example**, then click the button in the little page.

```page
--- html
<h1 id="title">Hello!</h1>
<button id="btn">Click me</button>
--- js
const button = document.getElementById("btn");
const title = document.getElementById("title");

button.addEventListener("click", () => {
  title.innerText = "JavaScript did this!";
});
```

You don't need to understand this code yet. You'll learn it later!

```quiz
--- kind
choice
--- question
Which language makes the page **do** things?
--- right
JavaScript
--- wrong
HTML
CSS
```

```quiz
--- kind
choice
--- question
Which language makes the page look nice?
--- right
CSS
--- wrong
JavaScript
HTML
```

## Make the computer talk

`console.log()` shows a message in the **Console** (the dark box). Put your words inside **quotes**.

```js run
console.log("Hello!");
console.log("I am learning to code.");
```

```try
--- title
Say hello
--- steps
1. Use `console.log` to show `Hello, Kodelab!`
--- starter

--- tests
test('The console shows "Hello, Kodelab!"', () => expect(logged()).toEqual(["Hello, Kodelab!"]));
--- hint
Type `console.log("Hello, Kodelab!");` Check the comma and the capital K.
--- solution
console.log("Hello, Kodelab!");
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("Hi!");
--- right
`Hi!`
--- wrong
`"Hi!"`
`console.log`
```

## A maths machine

JavaScript can do sums. Numbers do **not** need quotes.

- `*` means times
- `/` means divide

```js run
console.log(10 + 5);
console.log(6 * 7);
```

```try
--- title
Quick maths
--- steps
1. Show the answer to `9 * 8`.
2. Let JavaScript do the maths. Don't type the answer!
--- starter

--- tests
test("The console shows 72", () => expect(logged()).toEqual(["72"]));
test("You used * to multiply", () => check(source().includes("*"), "Write 9 * 8 inside console.log( )."));
--- hint
`console.log(9 * 8);`
--- solution
console.log(9 * 8);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(6 + 4);
--- right
`10`
--- wrong
`64`
`6 + 4`
```

## Notes for humans

A line that starts with `//` is a **comment**. JavaScript skips it. Comments are notes for people.

```js run
// This is a note. It does not run.
console.log("Only this shows up!");
```

```try
--- title
Write a note
--- steps
1. Write a comment that starts with `//`.
2. Then show `I can code!`
--- starter

--- tests
test("You wrote a comment with //", () => check(source().includes("//"), "Add a line that starts with //"));
test('The console shows "I can code!"', () => expect(logged()).toEqual(["I can code!"]));
--- hint
Line 1: `// my note`. Line 2: `console.log("I can code!");`
--- solution
// my note
console.log("I can code!");
```

```quiz
--- kind
fill
--- question
What starts a note for humans?
--- code
___ This is my note
--- right
`//`
--- wrong
`**`
`##`
```

## Oops! Errors are OK

Everyone makes mistakes. When code is wrong, you see a **red message**. It tells you what's wrong and which line.

```js run
console.log("This works");
consol.log("Oops, a typo!");
```

```try
--- title
Fix the typo
--- steps
1. Press **Run** and read the red message.
2. Fix the mistake.
3. It should show `Ready` and then `Go!`
--- starter
console.log("Ready");
Console.log("Go!");
--- tests
test("The console shows Ready, then Go!", () => expect(logged()).toEqual(["Ready", "Go!"]));
--- hint
Capital letters matter. It's `console`, with a small c.
--- solution
console.log("Ready");
console.log("Go!");
```

```quiz
--- kind
choice
--- question
You see a red error. What do you do?
--- right
Read it and fix the line it shows
--- wrong
Cry and stop
Turn off the computer
```

## What you learned

- JavaScript makes websites **do** things.
- `console.log()` shows a message. Words need quotes.
- JavaScript can do maths.
- `//` starts a comment.
- Red errors help you find mistakes.

```exercise
--- title
Hello, world!
--- case
Your robot wants to say its first words! Make the console show `Hello, world!`
--- steps
1. Show `Hello, world!`
--- starter

--- tests
test('The console shows "Hello, world!"', () => expect(logged()).toEqual(["Hello, world!"]));
--- hint
`console.log("Hello, world!");`
--- solution
console.log("Hello, world!");
```

```exercise
--- title
Two lines
--- case
Tell the console two things about you: `I like games` on the first line, and `I like code` on the next line.
--- steps
1. Show `I like games` on the first line.
2. Show `I like code` on the second line.
--- starter

--- tests
test('The console shows "I like games" then "I like code"', () => expect(logged()).toEqual(["I like games", "I like code"]));
--- hint
Use `console.log` two times.
--- solution
console.log("I like games");
console.log("I like code");
```

```exercise
--- title
Add it up
--- case
A shop got 25 boxes and then 17 more. Show the answer to `25 + 17`, and let JavaScript do the adding.
--- steps
1. Show the answer to `25 + 17`.
2. Let JavaScript do the adding.
--- starter

--- tests
test("The console shows 42", () => expect(logged()).toEqual(["42"]));
test("You wrote 25 + 17", () => check(/25\s*\+\s*17/.test(source()), "Write 25 + 17, not the answer."));
--- hint
`console.log(25 + 17);`
--- solution
console.log(25 + 17);
```

```exercise
--- title
Words or maths?
--- case
Quotes change everything! First show the words `5 + 5` exactly, then show the real answer to 5 + 5.
--- steps
1. Show the words `5 + 5` (use quotes).
2. Show the answer to 5 + 5 (no quotes).
--- starter

--- tests
test('First line shows "5 + 5"', () => expect(logged()[0]).toBe("5 + 5"));
test("Second line shows 10", () => expect(logged()[1]).toBe("10"));
--- hint
Quotes mean "show it as words". No quotes means "do the maths".
--- solution
console.log("5 + 5");
console.log(5 + 5);
```

```exercise
--- title
Bug hunt
--- case
Oops! This code has **two** mistakes. Fix them so the console shows `Hi` and then `4`.
--- steps
1. This code has **two** mistakes. Fix them.
2. It should show `Hi` and then `4`.
--- starter
Console.log("Hi");
console.log(2 + 2;
--- tests
test("The console shows Hi, then 4", () => expect(logged()).toEqual(["Hi", "4"]));
--- hint
Line 1: small `c`. Line 2: a bracket `)` is missing.
--- solution
console.log("Hi");
console.log(2 + 2);
```

```exercise
--- title
Challenge: my receipt
--- case
Print a receipt for the pizza shop. Show `Pizza: 80`, then `Drink: 20` the same way, then `Total:` with the answer to `80 + 20`.
--- steps
1. Show `Pizza: 80` using `console.log("Pizza:", 80);`
2. Show `Drink: 20` the same way.
3. Show `Total:` and the answer to `80 + 20`.
--- starter

--- tests
test('Line 1 is "Pizza: 80"', () => expect(logged()[0]).toBe("Pizza: 80"));
test('Line 2 is "Drink: 20"', () => expect(logged()[1]).toBe("Drink: 20"));
test('Line 3 is "Total: 100"', () => expect(logged()[2]).toBe("Total: 100"));
test("JavaScript does the adding", () => check(/80\s*\+\s*20/.test(source()), "Write 80 + 20 for the total."));
--- hint
A comma lets you show words and a number together: `console.log("Total:", 80 + 20);`
--- solution
console.log("Pizza:", 80);
console.log("Drink:", 20);
console.log("Total:", 80 + 20);
```
