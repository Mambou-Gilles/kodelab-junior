---
number: 1
title: What is JavaScript?
tagline: The language that makes websites move, react and think.
status: full
minutes: 35
---

Welcome to your first lesson! The card shows the big picture: websites are built from three languages working together, JavaScript runs inside your browser, and you can use it to build games, websites and apps. In this lesson you'll write your first real lines of code.

**How lessons work:** each topic is split into short lessons. In **Learn**, read each **Example** and press **Run example** to see what it does. Then open **Practice**: answer a few quick questions and do the **Your turn** task, typing your own code and pressing **Check** to find out straight away if it's right. Passing the practice opens the next lesson. Press **Maximise** on a task to work full screen.

## The web trio: HTML, CSS and JavaScript

Almost every website you visit is made from three languages. Each one has its own job:

| Language | Its job | Like a house… |
| --- | --- | --- |
| **HTML** | The structure: headings, paragraphs, buttons, images | The walls and rooms |
| **CSS** | The look: colours, sizes, fonts, layout | The paint and furniture |
| **JavaScript** | The behaviour: what happens when you click, type or play | The electricity: lights, doorbell, TV |

A page with only HTML and CSS can look great, but it just sits there. JavaScript makes it **do** things: show a message when you click, keep score in a game, load new posts as you scroll.

Here's a tiny page with a button. The HTML makes the heading and the button. The JavaScript makes the button work. Run it, then click the button in the preview. Don't worry about understanding this code yet: you'll learn how it works in Topic 14.

```page
--- html
<h1 id="title">Hello!</h1>
<button id="btn">Click me</button>
--- js
const button = document.getElementById("btn");
const title = document.getElementById("title");

button.addEventListener("click", () => {
  title.innerText = "JavaScript did this!";
  console.log("The button was clicked");
});
```

```quiz
--- kind
choice
--- question
Which language makes a web page **do** things, like react to a click?
--- right
JavaScript
--- wrong
HTML
CSS
--- why
HTML is the structure, CSS is the look, and JavaScript is the behaviour.
```

```quiz
--- kind
choice
--- question
A web page is like a house. What is CSS?
--- right
The paint and decoration
--- wrong
The walls and rooms
The electricity that makes things work
--- why
CSS is how the page looks: colours, fonts and spacing.
```

## Where JavaScript runs

JavaScript runs inside your **web browser**: Chrome, Edge, Safari or Firefox. Every browser has a hidden tool called the **console**, where programmers test code and see messages. That's what the dark **Console** box on this site copies.

You can open the real one on a computer:

- **Windows:** press `F12` or `Ctrl + Shift + J`
- **Mac:** press `Cmd + Option + J`

You don't need it for these lessons, but it's fun to know that every website you visit has one.

JavaScript isn't only for websites any more. It also runs on servers (with a tool called Node.js), inside mobile apps, and even in some games and robots.

```quiz
--- kind
choice
--- question
Where does the JavaScript of a web page run?
--- right
In the visitor's web browser
--- wrong
Only on the company's big computers
Inside the CSS file
--- why
Every browser has a JavaScript engine that runs the page's code.
```

```quiz
--- kind
choice
--- question
Which tool shows the browser's console, where you can see `console.log` messages?
--- right
The developer tools (press F12)
--- wrong
The address bar
The bookmarks menu
```

## Your first line of code: `console.log`

`console.log()` prints something in the console. Whatever you put inside the brackets is shown. Text has to go inside **quotes**.

```js run
console.log("Hello, world!");
console.log("I am learning JavaScript.");
```

Each `console.log` prints one line. The text inside quotes is called a **string** (you'll learn more about strings in Topic 3).

```try
--- title
Say hello
--- steps
1. Use `console.log` to print exactly `Hello, Kodelab!`
2. On the next line, print `This is my first code.`
3. Press **Check**.
--- starter

--- tests
test('The first line prints "Hello, Kodelab!"', () => expect(logged()[0]).toBe("Hello, Kodelab!"));
test('The second line prints "This is my first code."', () => expect(logged()[1]).toBe("This is my first code."));
--- hint
Copy the shape of the example in Learn: `console.log("Hello, Kodelab!");` Watch the comma, the capital K and the full stop on the second line.
--- solution
console.log("Hello, Kodelab!");
console.log("This is my first code.");
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("Hello, world!");
--- right
`Hello, world!`
--- wrong
`"Hello, world!"`
`console.log`
--- why
The quotes tell JavaScript where the text starts and ends. They are not printed.
```

## JavaScript can do maths

Put numbers inside `console.log` **without quotes** and JavaScript works out the answer before printing it.

```js run
console.log(10 + 5);
console.log(20 - 8);
console.log(6 * 7);
console.log(100 / 4);
```

Notice that multiply is `*` (a star) and divide is `/` (a slash). Your keyboard doesn't have × or ÷, so programmers use these instead.

Quotes change everything. With quotes, it's just text, and JavaScript prints it exactly as written:

```js run
console.log("10 + 5"); // text, printed as it is
console.log(10 + 5);   // maths, worked out first
```

```try
--- title
Let JavaScript do the maths
--- steps
1. Print the answer to `9 * 8`. Let JavaScript work it out: don't type the answer yourself.
2. Print the answer to `144 / 12`.
--- starter

--- tests
test("The first line prints 72", () => expect(logged()[0]).toBe("72"));
test("The second line prints 12", () => expect(logged()[1]).toBe("12"));
test("You let JavaScript do the maths with * and /", () => check(source().includes("*") && source().includes("/"), "Write the sums in your code (9 * 8 and 144 / 12), not just the answers."));
--- hint
`console.log(9 * 8);` with no quotes around the sum.
--- solution
console.log(9 * 8);
console.log(144 / 12);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(3 + 4 * 2);
--- right
`11`
--- wrong
`14`
`3 + 4 * 2`
--- why
Multiplication comes first: 4 * 2 is 8, then 3 + 8 is 11.
```

## Printing several things at once

You can give `console.log` more than one thing, separated by **commas**. It prints them on one line with spaces in between. This is perfect for labelling numbers.

```js run
console.log("Score:", 250);
console.log("Lives:", 3, "Level:", 7);
console.log("Total:", 40 + 60);
```

```try
--- title
Label your numbers
--- steps
1. Print the label `"Coins:"` and the number `50` in one `console.log`, using a comma.
2. On the next line, print `"Gems:"` and the answer to `12 + 8`.
--- starter

--- tests
test('The first line prints "Coins: 50"', () => expect(logged()[0]).toBe("Coins: 50"));
test('The second line prints "Gems: 20"', () => expect(logged()[1]).toBe("Gems: 20"));
test("You used commas to join the label and the number", () => check(source().includes(","), "Separate the label and the number with a comma inside console.log( )."));
--- hint
`console.log("Coins:", 50);` Then the same shape with `12 + 8` instead of the number.
--- solution
console.log("Coins:", 50);
console.log("Gems:", 12 + 8);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("Score:", 10);
--- right
`Score: 10`
--- wrong
`Score:10`
`"Score:", 10`
--- why
A comma puts a space between the things you print.
```

## Comments: notes for humans

A **comment** is a note in your code that JavaScript completely ignores. Programmers use comments to explain what code does, for themselves and for other people.

- `//` starts a comment that lasts until the end of the line.
- `/* ... */` can wrap a comment over several lines.

```js run
// This line is a comment. JavaScript skips it.
console.log("Comments don't print"); // a comment can go at the end of a line too

/*
  This is a longer comment.
  It can cover many lines.
*/
console.log("Done!");
```

Comments are also handy for switching a line off without deleting it: put `//` in front of it.

```try
--- title
Leave yourself a note
--- steps
1. Write a comment that starts with `//` and says what your code does.
2. Under it, print `Comments help people understand code`
--- starter

--- tests
test("Your code has a comment starting with //", () => check(source().includes("//"), "Add a line that starts with // and a short note."));
test('It prints "Comments help people understand code"', () => expect(logged()).toEqual(["Comments help people understand code"]));
--- hint
Two lines: `// This prints a message` and then `console.log("Comments help people understand code");`
--- solution
// This prints a message
console.log("Comments help people understand code");
```

```quiz
--- kind
fill
--- question
Which symbols start a one-line comment?
--- code
___ This line is a note for humans
console.log("Hi");
--- right
`//`
--- wrong
`##`
`<!--`
--- why
In JavaScript, `//` starts a comment. The computer skips the rest of the line.
```

## Code runs from top to bottom

JavaScript reads your code like a book: from the first line to the last, one line at a time. Each instruction is called a **statement**, and we usually end each one with a semicolon `;`.

```js run
console.log("1. Wake up");
console.log("2. Brush teeth");
console.log("3. Go to school");
```

If the lines are in the wrong order, the output is in the wrong order too. Computers do exactly what you say, in exactly the order you say it.

```try
--- title
Put it in order
--- prompt
This rocket launch is printing in the wrong order. Press **Run** to see.
--- steps
1. Move the lines so the output is: `3`, `2`, `1`, `Lift off!`
2. Press **Check**.
--- starter
console.log("Lift off!");
console.log(1);
console.log(3);
console.log(2);
--- tests
test("The output is 3, 2, 1, Lift off!", () => expect(logged()).toEqual(["3", "2", "1", "Lift off!"]));
--- hint
Cut and paste whole lines. The line printing 3 must come first and "Lift off!" last.
--- solution
console.log(3);
console.log(2);
console.log(1);
console.log("Lift off!");
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("one");
// console.log("two");
console.log("three");
--- right
`one` then `three`
--- wrong
`one` then `two` then `three`
`three` then `one`
--- why
The middle line is a comment, so it doesn't run. The rest run from top to bottom.
```

## Errors are normal

Every programmer, even experts, makes mistakes all day. When JavaScript can't understand your code, it stops and shows a **red error message**. The message tells you what went wrong and on which line. Reading it carefully is a superpower.

```js run
console.log("This line works");
consol.log("This line has a typo");
console.log("This line never runs, because the code stopped");
```

`consol` is missing an `e`, so JavaScript says `consol is not defined` on line 2. Fix the spelling and everything works again.

```try
--- title
Fix the typo
--- steps
1. Press **Run** and read the red error.
2. Fix the mistake on that line.
3. The code should print `Ready`, `Set` and `Go!`
--- starter
console.log("Ready");
console.log("Set");
Console.log("Go!");
--- tests
test("It prints Ready, Set, Go!", () => expect(logged()).toEqual(["Ready", "Set", "Go!"]));
--- hint
JavaScript cares about capital letters. `Console` and `console` are different words.
--- solution
console.log("Ready");
console.log("Set");
console.log("Go!");
```

```quiz
--- kind
choice
--- question
Your code shows a red error in the console. What should you do first?
--- right
Read the message and the line number it points to
--- wrong
Delete all your code and start again
Ignore it: errors never matter
--- why
The error message tells you what went wrong and where.
```

## Common mistakes

**1. Forgetting the quotes around text.** `console.log(Hello)` makes JavaScript look for something *named* Hello, and you get an error. Text always needs quotes: `console.log("Hello")`.

**2. Mismatched quotes.** Start and end with the same kind: `"Hi"` or `'Hi'`, but not `"Hi'`.

**3. Wrong capital letters.** `Console.log` and `console.LOG` don't work. It's always `console.log`.

**4. Missing brackets.** Every `(` needs a matching `)`. `console.log("Hi"` gives an error.

**5. Curly quotes.** If you copy code from a word processor, it may turn `"` into `“` or `”`. JavaScript doesn't understand curly quotes. Always type code in a code editor.

```js run
console.log("These quotes are fine");
console.log(“These curly quotes break the code”);
```

```quiz
--- kind
choice
--- question
Which line has a mistake?
--- right
`console.log("Hello);`
--- wrong
`console.log("Hello");`
`console.log(5 + 5);`
--- why
The text is missing its closing quote.
```

```quiz
--- kind
choice
--- question
Which line will print the number 7?
--- right
`console.log(3 + 4);`
--- wrong
`console.log("3 + 4");`
`Console.log(3 + 4);`
--- why
Text in quotes is printed as it is, and JavaScript cares about capital letters: `Console` is not `console`.
```

## Recap

- **HTML** builds the page, **CSS** styles it, and **JavaScript** makes it do things.
- JavaScript runs in every web browser, and also on servers and in apps.
- `console.log()` prints a value. Text goes in quotes; maths without quotes gets worked out.
- Commas print several things on one line.
- `//` and `/* */` are comments: notes that JavaScript ignores.
- Code runs top to bottom, and red errors tell you what went wrong and where.

Next up is **Topic 2: Variables**, where you'll learn to store values and use them again.

```exercise
--- title
Hello, world!
--- case
Every programmer's first program greets the world. Your new robot friend is waiting to say its first words. Make the console show exactly `Hello, world!`, with the same capital letter, comma and exclamation mark.
--- prompt
The most famous first program in the world.
--- steps
1. Print exactly `Hello, world!`
--- starter

--- tests
test('It prints "Hello, world!"', () => expect(logged()).toEqual(["Hello, world!"]));
--- hint
`console.log("Hello, world!");` The comma and exclamation mark must match exactly.
--- solution
console.log("Hello, world!");
```

```exercise
--- title
About me
--- case
Your coding club wants each member to introduce themselves in the console. Your introduction is two lines long: first `I am learning JavaScript`, then `It is fun!` underneath.
--- steps
1. Print `I am learning JavaScript` on the first line.
2. Print `It is fun!` on the second line.
--- starter

--- tests
test('The first line is "I am learning JavaScript"', () => expect(logged()[0]).toBe("I am learning JavaScript"));
test('The second line is "It is fun!"', () => expect(logged()[1]).toBe("It is fun!"));
test("Exactly two lines are printed", () => expect(logged().length).toBe(2));
--- hint
Two separate `console.log` lines, one for each sentence.
--- solution
console.log("I am learning JavaScript");
console.log("It is fun!");
```

```exercise
--- title
Adding up
--- case
A shopkeeper is adding up two deliveries: 25 boxes and 17 boxes. Show the total in the console, but don't do the sum yourself: let JavaScript work out `25 + 17`.
--- steps
1. Print the answer to `25 + 17`.
2. Let JavaScript work it out: write the sum, not the answer.
--- starter

--- tests
test("It prints 42", () => expect(logged()).toEqual(["42"]));
test("You wrote the sum with +", () => check(source().includes("25") && source().includes("+") && source().includes("17"), "Write 25 + 17 inside console.log( ), not the answer."));
--- hint
`console.log(25 + 17);` with no quotes.
--- solution
console.log(25 + 17);
```

```exercise
--- title
Times tables
--- case
Your little brother is learning his times tables and wants you to check two answers. Print the answer to `12 * 12`, then on the next line the answer to `7 * 8`. JavaScript does the maths.
--- steps
1. Print the answer to `12 * 12`.
2. On the next line, print the answer to `7 * 8`.
--- starter

--- tests
test("The first line prints 144", () => expect(logged()[0]).toBe("144"));
test("The second line prints 56", () => expect(logged()[1]).toBe("56"));
test("You used * to multiply", () => check(source().includes("*"), "Use * (a star) to multiply."));
--- hint
Multiply uses a star: `console.log(12 * 12);`
--- solution
console.log(12 * 12);
console.log(7 * 8);
```

```exercise
--- title
Text or maths?
--- case
Your friend doesn't believe that quotes change everything. Prove it: first print the text `5 + 5` exactly as written, then on the next line print the real answer to 5 + 5.
--- prompt
Quotes decide whether JavaScript prints your sum as text or works it out.
--- steps
1. Print the text `5 + 5`, exactly as written.
2. On the next line, print the **answer** to 5 + 5.
--- starter

--- tests
test('The first line prints the text "5 + 5"', () => expect(logged()[0]).toBe("5 + 5"));
test("The second line prints 10", () => expect(logged()[1]).toBe("10"));
--- hint
The first one needs quotes around it. The second one needs no quotes.
--- solution
console.log("5 + 5");
console.log(5 + 5);
```

```exercise
--- title
Scoreboard
--- case
You're building the scoreboard for a game. The first line should show the label `"Score:"` next to the number `100`, using one `console.log` with a comma between them. The second line shows `"Level:"` and the number `3` the same way.
--- steps
1. In one `console.log`, print the label `"Score:"` and the number `100`, separated by a comma.
2. On the next line, print `"Level:"` and the number `3`.
--- starter

--- tests
test('The first line prints "Score: 100"', () => expect(logged()[0]).toBe("Score: 100"));
test('The second line prints "Level: 3"', () => expect(logged()[1]).toBe("Level: 3"));
test("You used commas", () => check(source().split(",").length >= 3, "Put a comma between each label and its number."));
--- hint
`console.log("Score:", 100);`
--- solution
console.log("Score:", 100);
console.log("Level:", 3);
```

```exercise
--- title
Comment it out
--- case
The code in the editor prints three lines, but the game designer wants to switch the middle one off without deleting it, in case they need it later. Make it so only `First` and `Third` print.
--- prompt
Comments can switch a line off without deleting it.
--- steps
1. Press **Run**: it prints three lines.
2. Turn the **middle** line into a comment by putting `//` in front of it.
3. Now only `First` and `Third` should print.
--- starter
console.log("First");
console.log("Second");
console.log("Third");
--- tests
test("Only First and Third are printed", () => expect(logged()).toEqual(["First", "Third"]));
test('The "Second" line is still in your code, as a comment', () => check(source().includes('// console.log("Second")') || source().includes('//console.log("Second")'), 'Keep the line, but put // at the start of it.'));
--- hint
Change the middle line to `// console.log("Second");`
--- solution
console.log("First");
// console.log("Second");
console.log("Third");
```

```exercise
--- title
Countdown order
--- case
The rocket's countdown has been jumbled up! Put the lines in the right order so the console shows `5`, `4`, `3`, `2`, `1`, then `Blast off!`.
--- steps
1. Reorder the lines so the output is `5`, `4`, `3`, `2`, `1`, `Blast off!`
--- starter
console.log(3);
console.log("Blast off!");
console.log(5);
console.log(1);
console.log(4);
console.log(2);
--- tests
test("The output counts down from 5 and ends with Blast off!", () => expect(logged()).toEqual(["5", "4", "3", "2", "1", "Blast off!"]));
--- hint
Start with the line printing 5 and work down. "Blast off!" is always last.
--- solution
console.log(5);
console.log(4);
console.log(3);
console.log(2);
console.log(1);
console.log("Blast off!");
```

```exercise
--- title
Bug hunt
--- case
A classmate wrote this code but it won't run: there are **three** mistakes. It should print `Hi`, then `Bye`, then `4`. Run it, read each red error carefully, fix one mistake at a time, and check capital letters, quotes and brackets.
--- prompt
This code has **three** mistakes. Fix them one at a time: run, read the red error, fix, and run again.
--- steps
1. The code should print `Hi`, then `Bye`, then `4`.
2. Look closely at capital letters, quotes and brackets.
--- starter
Console.log("Hi");
console.log("Bye);
console.log(2 + 2;
--- tests
test("It prints Hi, Bye and 4", () => expect(logged()).toEqual(["Hi", "Bye", "4"]));
--- hint
Line 1 has a capital letter that shouldn't be there. Line 2 is missing a closing quote. Line 3 is missing a closing bracket.
--- solution
console.log("Hi");
console.log("Bye");
console.log(2 + 2);
```

```exercise
--- title
Challenge: the receipt
--- case
The pizza shop needs a small receipt printed in the console. Line one shows `"Pizza:"` with `80`, line two shows `"Drink:"` with `20`, and line three shows `"Total:"` with the answer to `80 + 20`, worked out by JavaScript. The shop owner wants to understand your code, so add at least one comment (with `//`) explaining it.
--- prompt
Put everything together to print a small shop receipt.
--- steps
1. Print `"Pizza:"` and `80` on the first line.
2. Print `"Drink:"` and `20` on the second line.
3. Print `"Total:"` and the answer to `80 + 20` on the third line. Let JavaScript do the adding.
4. Add at least one comment explaining your code.
--- starter

--- tests
test('Line 1 is "Pizza: 80"', () => expect(logged()[0]).toBe("Pizza: 80"));
test('Line 2 is "Drink: 20"', () => expect(logged()[1]).toBe("Drink: 20"));
test('Line 3 is "Total: 100"', () => expect(logged()[2]).toBe("Total: 100"));
test("JavaScript works out the total", () => check(source().replace(/\s/g, "").includes("80+20"), "Write 80 + 20 in your code so JavaScript adds it up."));
test("You added a comment", () => check(source().includes("//") || source().includes("/*"), "Add a comment with // to explain your code."));
--- hint
Use the label-comma-number shape three times. The last one is `console.log("Total:", 80 + 20);`
--- solution
// My shop receipt
console.log("Pizza:", 80);
console.log("Drink:", 20);
console.log("Total:", 80 + 20);
```
