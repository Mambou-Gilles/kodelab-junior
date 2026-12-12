---
number: 10
title: Objects
tagline: Grouping data together with key-value pairs.
status: starter
---

## The big idea

An object groups related values under named keys, inside curly braces. You read a value with a dot (`cat.name`) or with brackets (`cat["name"]`). You can also change values and add new ones at any time.

## The card's example

```js run
const cat = {
  name: "Whiskers",
  age: 3,
  likesMilk: true
};

cat.age = 4;
cat.color = "orange";

console.log(cat.name);  // "Whiskers"
console.log(cat.age);   // 4
console.log(cat.color); // "orange"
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Whiskers", "4", "orange"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const cat = {
  name: "Whiskers",
  age: 3,
  likesMilk: true
};

cat.age = 4;
cat.color = "orange";

console.log(cat.name);  // "Whiskers"
console.log(cat.age);   // 4
console.log(cat.color); // "orange"
```

## Coming in the full lesson

- When to use an object vs an array
- Brackets with variables: cat[key]
- Objects inside objects, and arrays of objects
- Deleting properties and checking if a key exists
- Practice: a character sheet and a shopping cart

[Open the playground](#playground)
