---
number: 5
title: String Methods
tagline: Built-in tools for editing and searching text.
status: full
minutes: 45
---

The card shows strings as toys with built-in tools: one makes text shout in capitals, one checks if a word is inside, one swaps words, and one cuts out a piece. These tools are called **methods**. Usernames, search boxes, chat messages and passwords all need them. This lesson shows the most useful ones, and the mistakes people make with them.

## What is a method?

A **method** is a tool that belongs to a value. You use it by writing a **dot**, the method's name, and round brackets:

```
text.toUpperCase()
```

Read it as: "take `text`, and use its `toUpperCase` tool". The brackets `()` mean "do it now". Some methods need extra information inside the brackets, like which word to look for.

```js run
const hero = "Super Alex";
console.log(hero.toUpperCase());          // SUPER ALEX
console.log(hero.includes("Super"));      // true
console.log(hero.replace("Alex", "Max")); // Super Max
console.log(hero.slice(0, 5));            // Super
```

This is the card's example. Four tools, four different jobs. The rest of the lesson looks at each one.

```quiz
--- kind
choice
--- question
In `"hello".toUpperCase()`, what is `toUpperCase`?
--- right
A method: an action the string can do
--- wrong
A variable
A comment
--- why
A method is an action that belongs to a value. You call it with a dot and brackets.
```

```quiz
--- kind
choice
--- question
What do the brackets `()` at the end of a method do?
--- right
They make the method run
--- wrong
They are just decoration
They turn the text into a number
```

## Length and single letters

`.length` tells you how many characters a string has. Spaces and symbols count too. It has **no brackets**: it's a fact about the string, not an action.

```js run
const name = "Alex";
console.log(name.length);       // 4
console.log("Hi there!".length); // 9
```

You can get one character with square brackets and its **position number**, called an **index**. Counting starts at **0**, not 1:

| Letter | A | l | e | x |
| --- | --- | --- | --- | --- |
| Index | 0 | 1 | 2 | 3 |

```js run
const name = "Alex";
console.log(name[0]); // A
console.log(name[3]); // x
console.log(name[name.length - 1]); // x, the last letter
```

The last letter is always at `length - 1`, because counting starts at 0.

```try
--- title
First and last
--- steps
1. Create `word` holding `"Robot"`.
2. Print its first letter.
3. Print its last letter, using `word.length - 1`.
4. Print its length.
--- starter

--- tests
test("The console prints R, t, then 5", () => expect(logged()).toEqual(["R", "t", "5"]));
test("You used word.length - 1 for the last letter", () => check(/word\[\s*word\.length\s*-\s*1\s*\]/.test(source()), "Write word[word.length - 1]"));
--- hint
`word[0]`, `word[word.length - 1]` and `word.length`.
--- solution
const word = "Robot";
console.log(word[0]);
console.log(word[word.length - 1]);
console.log(word.length);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let word = "pizza";
console.log(word.length, word[0]);
--- right
`5 p`
--- wrong
`5 i`
`4 p`
--- why
`length` counts the letters. Positions start at 0, so `word[0]` is the first letter.
```

## Changing case

| Method | Does | `"Hello"` becomes |
| --- | --- | --- |
| `.toUpperCase()` | ALL CAPITALS | `"HELLO"` |
| `.toLowerCase()` | all small letters | `"hello"` |

Lower case is very useful for comparing. People type `"YES"`, `"Yes"` and `"yes"`. Turn them all to lower case first, and they match.

```js run
const answer = "YeS";
console.log(answer.toLowerCase());           // yes
console.log(answer.toLowerCase() === "yes"); // true
```

```try
--- title
Shout it
--- steps
1. Create `message` holding `"we won"`.
2. Create `shout` holding `message` in capital letters.
3. Print `shout`.
--- starter

--- tests
test('shout is "WE WON"', () => expect(shout).toBe("WE WON"));
test("You used toUpperCase()", () => check(source().includes("toUpperCase()"), "Use message.toUpperCase()"));
--- hint
`const shout = message.toUpperCase();`
--- solution
const message = "we won";
const shout = message.toUpperCase();
console.log(shout);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("Robot".toLowerCase());
--- right
`robot`
--- wrong
`ROBOT`
`Robot`
```

## Searching inside text

These methods answer questions about a string:

| Method | Question | Answer |
| --- | --- | --- |
| `.includes("x")` | Is `"x"` anywhere inside? | `true` or `false` |
| `.startsWith("x")` | Does it begin with `"x"`? | `true` or `false` |
| `.endsWith("x")` | Does it end with `"x"`? | `true` or `false` |
| `.indexOf("x")` | Where does `"x"` start? | an index, or `-1` if not found |

```js run
const email = "alex@school.com";
console.log(email.includes("@"));      // true
console.log(email.startsWith("alex")); // true
console.log(email.endsWith(".com"));   // true
console.log(email.indexOf("@"));       // 4
console.log(email.indexOf("#"));       // -1
```

All of these are **case-sensitive**: `"Alex".includes("alex")` is `false`, because `A` and `a` are different characters.

```try
--- title
Secret word finder
--- steps
1. Create `note` holding `"Meet me at the secret base"`.
2. Print whether `note` includes the word `"secret"`.
3. Print where `"base"` starts, using `indexOf`.
--- starter

--- tests
test("The console prints true, then 22", () => expect(logged()).toEqual(["true", "22"]));
test("You used includes and indexOf", () => check(source().includes(".includes(") && source().includes(".indexOf("), "Use note.includes(...) and note.indexOf(...)"));
--- hint
`note.includes("secret")` and `note.indexOf("base")`.
--- solution
const note = "Meet me at the secret base";
console.log(note.includes("secret"));
console.log(note.indexOf("base"));
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let msg = "I love cats";
console.log(msg.includes("cat"), msg.indexOf("love"));
--- right
`true 2`
--- wrong
`true 3`
`false -1`
--- why
"cat" is inside "cats". "love" starts at position 2 (I is 0, the space is 1).
```

## Cutting and swapping

`.slice(start, end)` cuts out a piece. It starts **at** `start` and stops **just before** `end`. Leave out `end` to go to the finish.

```js run
const word = "Superhero";
console.log(word.slice(0, 5)); // Super  (indexes 0, 1, 2, 3, 4)
console.log(word.slice(5));    // hero   (from 5 to the end)
```

`.replace("old", "new")` swaps the **first** match. `.replaceAll` swaps every match.

```js run
const song = "la la la";
console.log(song.replace("la", "na"));    // na la la
console.log(song.replaceAll("la", "na")); // na na na
```

`.trim()` removes extra spaces from the start and end. People often type a space by mistake in forms.

```js run
const typed = "   alex   ";
console.log(typed.trim());        // alex
console.log(typed.trim().length); // 4
```

```try
--- title
Fix the name
--- steps
1. Create `typed` holding `"  sam  "` (with spaces).
2. Create `clean` holding `typed` with the spaces trimmed off.
3. Print `clean.length`. It should be `3`.
--- starter

--- tests
test('clean is "sam"', () => expect(clean).toBe("sam"));
test("The console prints 3", () => expect(logged()).toEqual(["3"]));
--- hint
`const clean = typed.trim();`
--- solution
const typed = "  sam  ";
const clean = typed.trim();
console.log(clean.length);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("sunflower".slice(0, 3));
--- right
`sun`
--- wrong
`sunf`
`flower`
--- why
`slice(0, 3)` takes positions 0, 1 and 2. The end number is not included.
```

## Methods give you a new string

String methods **never change the original**. They make a new string and give it back. If you want to keep the result, save it in a variable:

```js run
let name = "alex";
name.toUpperCase();
console.log(name); // alex, unchanged!

name = name.toUpperCase();
console.log(name); // ALEX, because we saved the result
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let name = "sam";
name.toUpperCase();
console.log(name);
--- right
`sam`
--- wrong
`SAM`
`Sam`
--- why
Methods don't change the original. You have to save the new string: `name = name.toUpperCase();`
```

```quiz
--- kind
choice
--- question
How do you keep the upper-case version?
--- right
`name = name.toUpperCase();`
--- wrong
`name.toUpperCase;`
`toUpperCase(name) = name;`
```

## Chaining methods

Because each method gives back a string, you can add another dot straight after it. This is called **chaining**. It runs from left to right:

```js run
const typed = "  HeLLo World  ";
console.log(typed.trim().toLowerCase()); // hello world
```

```try
--- title
Tidy username
--- steps
1. Create `typed` holding `"  CoolKid  "`.
2. Create `username` that trims `typed` and makes it lower case, in one line.
3. Print `username`.
--- starter

--- tests
test('username is "coolkid"', () => expect(username).toBe("coolkid"));
test("You chained trim() and toLowerCase()", () => check(/trim\(\)\s*\.\s*toLowerCase\(\)|toLowerCase\(\)\s*\.\s*trim\(\)/.test(source()), "Chain them: typed.trim().toLowerCase()"));
--- hint
`const username = typed.trim().toLowerCase();`
--- solution
const typed = "  CoolKid  ";
const username = typed.trim().toLowerCase();
console.log(username);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("  Hi there  ".trim().toUpperCase());
--- right
`HI THERE`
--- wrong
`  HI THERE  `
`Hi there`
--- why
`trim` removes the spaces at the ends, then `toUpperCase` runs on the result.
```

## A sneak peek: split and template literals

`.split(" ")` cuts a string into a **list** of pieces. You'll learn about lists, called arrays, in Topic 9:

```js run
console.log("red green blue".split(" "));
```

And you can build strings with **backticks** and `${ }` instead of lots of `+` signs. Topic 11 covers this properly:

```js run
const name = "Alex";
const age = 11;
console.log(`${name} is ${age} years old`); // Alex is 11 years old
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let pet = "dog";
console.log(`My ${pet} is happy`);
--- right
`My dog is happy`
--- wrong
`My ${pet} is happy`
`My pet is happy`
--- why
In backticks, `${...}` puts a value into the text.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("a,b,c".split(",").length);
--- right
`3`
--- wrong
`5`
`1`
--- why
`split(",")` cuts the text at each comma: `["a", "b", "c"]`.
```

## Common mistakes

**1. Forgetting the brackets.** `name.toUpperCase` (no brackets) doesn't run the tool. Write `name.toUpperCase()`.

**2. Adding brackets to length.** `name.length()` is an error. `length` is a fact, not an action: `name.length`.

**3. Expecting the original to change.** `name.trim();` on its own does nothing useful. Save it: `name = name.trim();`.

**4. Wrong capitals.** `toUppercase()` doesn't exist. It's `toUpperCase()`, with a capital C.

**5. Forgetting searches are case-sensitive.** Use `.toLowerCase()` on both sides before comparing.

**6. Off-by-one with slice.** `slice(0, 3)` gives 3 characters: indexes 0, 1 and 2. The end number is not included.

```quiz
--- kind
choice
--- question
Which line has a mistake?
--- right
`"hello".toUpperCase`
--- wrong
`"hello".toUpperCase()`
`"hello".length`
--- why
Methods need `()` to run. `length` is not a method, so it has no brackets.
```

## Recap

- Methods are tools on a value: `text.method()`.
- `.length` counts characters, `text[0]` is the first one, and the last is `text[text.length - 1]`.
- `.toUpperCase()`, `.toLowerCase()` and `.trim()` tidy text.
- `.includes()`, `.startsWith()`, `.endsWith()` and `.indexOf()` search it.
- `.slice()`, `.replace()` and `.replaceAll()` cut and swap.
- Methods give back a **new** string: save the result. You can chain them.

```exercise
--- title
How long?
--- case
A space app shows how long each planet's name is. Store `"Jupiter"` in `planet`, then print its length.
--- steps
1. Create `planet` holding `"Jupiter"`.
2. Print its length.
--- starter

--- tests
test("The console prints 7", () => expect(logged()).toEqual(["7"]));
test("You used .length", () => check(source().includes(".length"), "Use planet.length"));
--- hint
`console.log(planet.length);`
--- solution
const planet = "Jupiter";
console.log(planet.length);
```

```exercise
--- title
Initials
--- case
The school is printing badges with people's initials. Store `"Maya"` in `first` and `"Diallo"` in `last`, then make `initials` from the first letter of each, joined into `"MD"`, and print `initials`.
--- steps
1. Create `first` holding `"Maya"` and `last` holding `"Diallo"`.
2. Create `initials` from the first letter of each, joined: `"MD"`.
3. Print `initials`.
--- starter

--- tests
test('initials is "MD"', () => expect(initials).toBe("MD"));
test("You used [0] on both names", () => check(/first\[0\]/.test(source()) && /last\[0\]/.test(source()), "Use first[0] and last[0]"));
--- hint
`const initials = first[0] + last[0];`
--- solution
const first = "Maya";
const last = "Diallo";
const initials = first[0] + last[0];
console.log(initials);
```

```exercise
--- title
Quiet please
--- case
Someone typed their message in capitals and it looks like shouting. Store `"STOP SHOUTING"` in `loud`, and print it in lower case instead.
--- steps
1. Create `loud` holding `"STOP SHOUTING"`.
2. Print it in lower case.
--- starter

--- tests
test('The console prints "stop shouting"', () => expect(logged()).toEqual(["stop shouting"]));
--- hint
`loud.toLowerCase()`
--- solution
const loud = "STOP SHOUTING";
console.log(loud.toLowerCase());
```

```exercise
--- title
Fix the brackets
--- case
The code in the editor has two mistakes with brackets: one method is missing them and one property shouldn't have them. Fix both lines so the console shows `5` and `HELLO`.
--- prompt
This code has two mistakes with brackets. Run it to see the errors.
--- steps
1. Fix both lines so they print `5` and `HELLO`.
--- starter
const word = "hello";
console.log(word.length());
console.log(word.toUpperCase);
--- tests
test("The console prints 5, then HELLO", () => expect(logged()).toEqual(["5", "HELLO"]));
--- hint
`length` has no brackets. `toUpperCase` needs them.
--- solution
const word = "hello";
console.log(word.length);
console.log(word.toUpperCase());
```

```exercise
--- title
Is it an email?
--- case
A sign-up form wants a quick check that an email address looks right. Store `"sam@mail.com"` in `email`, and make `looksRight` be `true` when `email` includes `"@"`. Print `looksRight`.
--- steps
1. Create `email` holding `"sam@mail.com"`.
2. Create `looksRight` that is `true` if `email` includes `"@"`.
3. Print `looksRight`.
--- starter

--- tests
test("looksRight is true", () => expect(looksRight).toBe(true));
test("You used includes", () => check(source().includes(".includes("), "Use email.includes(\"@\")"));
--- hint
`const looksRight = email.includes("@");`
--- solution
const email = "sam@mail.com";
const looksRight = email.includes("@");
console.log(looksRight);
```

```exercise
--- title
Cut out the word
--- case
A word game cuts words into pieces. Store `"Rainbow"` in `phrase`, then use `slice` to print `"Rain"`, and use `slice` again to print `"bow"`.
--- steps
1. Create `phrase` holding `"Rainbow"`.
2. Use `slice` to print `"Rain"`.
3. Use `slice` to print `"bow"`.
--- starter

--- tests
test("The console prints Rain, then bow", () => expect(logged()).toEqual(["Rain", "bow"]));
test("You used slice", () => check(source().includes(".slice("), "Use phrase.slice(...)"));
--- hint
`phrase.slice(0, 4)` and `phrase.slice(4)`.
--- solution
const phrase = "Rainbow";
console.log(phrase.slice(0, 4));
console.log(phrase.slice(4));
```

```exercise
--- title
Swap the pet
--- case
You're editing a story for a friend who has a dog, not a cat. Store `"I love my cat. My cat is fluffy."` in `story`, then make `newStory` where **every** `"cat"` becomes `"dog"`, and print `newStory`.
--- steps
1. Create `story` holding `"I love my cat. My cat is fluffy."`.
2. Create `newStory` where **every** `"cat"` becomes `"dog"`.
3. Print `newStory`.
--- starter

--- tests
test("Every cat became dog", () => expect(newStory).toBe("I love my dog. My dog is fluffy."));
--- hint
`replace` only changes the first one. Use `replaceAll`.
--- solution
const story = "I love my cat. My cat is fluffy.";
const newStory = story.replaceAll("cat", "dog");
console.log(newStory);
```

```exercise
--- title
Save the result
--- case
This code tries to tidy up a username, but it still prints with spaces and capitals. String methods don't change the original. Fix it so `name` really changes and the console shows `zara`.
--- prompt
This code tries to tidy `name`, but it still prints with spaces and capitals.
--- steps
1. Save the result back into `name` so it prints `zara`.
--- starter
let name = "  ZARA ";
name.trim().toLowerCase();
console.log(name);
--- tests
test('The console prints "zara"', () => expect(logged()).toEqual(["zara"]));
--- hint
Methods give back a new string. Write `name = name.trim().toLowerCase();`
--- solution
let name = "  ZARA ";
name = name.trim().toLowerCase();
console.log(name);
```

```exercise
--- title
Yes in any case
--- case
A quiz asks "Do you want to play again?" and people type answers in all sorts of ways. Store `"  YES "` in `reply`, and make `saidYes` be `true` only if `reply`, trimmed and changed with `toLowerCase()`, is exactly `"yes"`. Print `saidYes`.
--- steps
1. Create `reply` holding `"  YES "`.
2. Create `saidYes` that is `true` if `reply`, trimmed and lower case, is exactly `"yes"`.
3. Print `saidYes`.
--- starter

--- tests
test("saidYes is true", () => expect(saidYes).toBe(true));
test("You used trim and toLowerCase", () => check(source().includes("trim()") && source().includes("toLowerCase()"), "Tidy the reply first: reply.trim().toLowerCase()"));
--- hint
`const saidYes = reply.trim().toLowerCase() === "yes";`
--- solution
const reply = "  YES ";
const saidYes = reply.trim().toLowerCase() === "yes";
console.log(saidYes);
```

```exercise
--- title
Challenge: username checker
--- case
A game checks new usernames. Someone typed `"  Player_One  "`, stored in `typed`. Make `username` from it: trimmed and in lower case, and print it. Then print its length, print whether it starts with `"player"`, and print the part after the underscore, found with `indexOf("_")` and `slice`.
--- steps
1. Create `typed` holding `"  Player_One  "`.
2. Create `username`: `typed` trimmed and in lower case.
3. Print `username`.
4. Print its length.
5. Print whether it starts with `"player"`.
6. Print the part after the underscore, using `indexOf("_")` and `slice`.
--- starter

--- tests
test("username is player_one", () => expect(username).toBe("player_one"));
test("The console prints player_one, 10, true, one", () => expect(logged()).toEqual(["player_one", "10", "true", "one"]));
test("You used indexOf and slice", () => check(source().includes(".indexOf(") && source().includes(".slice("), "Find the underscore with indexOf, then slice after it."));
--- hint
The part after the underscore starts at `username.indexOf("_") + 1`.
--- solution
const typed = "  Player_One  ";
const username = typed.trim().toLowerCase();
console.log(username);
console.log(username.length);
console.log(username.startsWith("player"));
console.log(username.slice(username.indexOf("_") + 1));
```
