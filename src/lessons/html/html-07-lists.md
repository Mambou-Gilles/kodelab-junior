---
number: 7
title: Lists
tagline: Bullet points and numbered steps.
status: full
minutes: 35
---

Lists are everywhere on the web: menus, shopping lists, top-ten charts, recipe steps. The card shows the two main kinds, **bullet lists** with `<ul>` and **numbered lists** with `<ol>`, and how to put a list inside another list.

## Bullet lists: `<ul>` and `<li>`

`<ul>` means **unordered list**: a list where the order doesn't matter. Each item goes in an `<li>` (**list item**). The browser adds the bullet points for you.

```html run
<h2>Backpack</h2>
<ul>
  <li>Snacks</li>
  <li>Water bottle</li>
  <li>Games</li>
</ul>
```

Notice the nesting: the `<li>` elements go **inside** the `<ul>`, and each `<li>` has its own closing tag. The indentation isn't needed, but it makes the list easy to read.

```try
--- lang
html
--- title
Shopping list
--- steps
1. Write a bullet list with three items: `Bread`, `Milk` and `Apples`.
--- starter

--- tests
test("There is a <ul> list", () => check(find("ul") !== null, "Start the list with <ul>."));
test("It has the three items in order", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Bread", "Milk", "Apples"]));
test("Every item is closed with </li>", () => check((source().match(/<\/li>/g) || []).length === 3, "Close each item with </li>."));
--- hint
`<ul>`, then three lines like `<li>Bread</li>`, then `</ul>`.
--- solution
<ul>
  <li>Bread</li>
  <li>Milk</li>
  <li>Apples</li>
</ul>
```

```quiz
--- kind
choice
--- question
Which tag makes a bullet list?
--- right
`<ul>`
--- wrong
`<ol>`
`<li>`
```

## Numbered lists: `<ol>`

`<ol>` means **ordered list**: a list where the order matters, like steps in a recipe or a top-three. The items are still `<li>`, but the browser numbers them.

```html run
<h2>How to plant a seed</h2>
<ol>
  <li>Fill a pot with soil.</li>
  <li>Push the seed in.</li>
  <li>Water it every day.</li>
</ol>
```

The best part: if you add or remove an item, the browser renumbers everything for you.

**Which one?** Ask yourself: "If I shuffled the items, would it still make sense?" If yes, use `<ul>`. If no, use `<ol>`.

```try
--- lang
html
--- title
Top three
--- steps
1. Write a numbered list of your top three fruits: `Mango`, `Banana`, `Grapes`.
--- starter

--- tests
test("There is an <ol> list", () => check(find("ol") !== null, "A numbered list starts with <ol>."));
test("It has the three items in order", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Mango", "Banana", "Grapes"]));
--- hint
Same as a bullet list, but `<ol>` and `</ol>` instead of `<ul>` and `</ul>`.
--- solution
<ol>
  <li>Mango</li>
  <li>Banana</li>
  <li>Grapes</li>
</ol>
```

### Numbered list options

`<ol>` has some handy attributes:

- `start="5"` starts counting at 5.
- `reversed` counts backwards. It has no value: just write the word.
- `type="A"` uses letters (A, B, C), and `type="i"` uses Roman numerals (i, ii, iii).

```html run
<ol reversed>
  <li>Third place</li>
  <li>Second place</li>
  <li>First place!</li>
</ol>
<ol type="A">
  <li>Paris</li>
  <li>London</li>
</ol>
```

```quiz
--- kind
choice
--- question
Which tag makes a numbered list, like steps in a recipe?
--- right
`<ol>`
--- wrong
`<ul>`
`<nl>`
```

## Lists inside lists

Any `<li>` can contain a whole new list. This is called a **nested** list. The inner list goes **inside** the `<li>`, before its closing `</li>`:

```html run
<h2>Backpack</h2>
<ul>
  <li>Snacks</li>
  <li>Games
    <ol>
      <li>Chess</li>
      <li>Cards</li>
    </ol>
  </li>
</ul>
```

Count the boxes carefully: `Games` opens an `<li>`, then the `<ol>` opens and closes, and only **then** does `</li>` close the Games item. Good indentation makes this much easier to see.

```try
--- lang
html
--- title
A nested list
--- steps
1. Make a bullet list with two items: `Fruit` and `Vegetables`.
2. Inside the `Fruit` item, add a bullet list: `Apple`, `Pear`.
--- starter

--- tests
test("The main list has two items", () => expect(findAll("body > ul > li").length).toBe(2));
test("The inner list is inside the Fruit item", () => expect(findAll("body > ul > li:first-child ul > li").map((li) => li.textContent.trim())).toEqual(["Apple", "Pear"]));
test("The second item is Vegetables", () => expect(findAll("body > ul > li")[1]?.textContent.trim()).toBe("Vegetables"));
--- hint
`<li>Fruit` then a whole `<ul>...</ul>` with two items, then `</li>`.
--- solution
<ul>
  <li>Fruit
    <ul>
      <li>Apple</li>
      <li>Pear</li>
    </ul>
  </li>
  <li>Vegetables</li>
</ul>
```

```quiz
--- kind
choice
--- question
Where does a list inside a list go?
--- right
Inside an `<li>` of the outer list
--- wrong
Between two `<li>` elements, on its own
After the closing `</ul>`
```

## Lists of links: menus

Most website menus are actually lists of links! It makes sense: a menu is a list of places to go.

```html run
<ul>
  <li><a href="index.html">Home</a></li>
  <li><a href="games.html">Games</a></li>
  <li><a href="contact.html">Contact</a></li>
</ul>
```

With CSS later, you can remove the bullets and line the links up side by side.

```quiz
--- kind
choice
--- question
Why are website menus often made with a `<ul>` of links?
--- right
A menu is a list of links, and screen readers can count the items
--- wrong
Links only work inside lists
Lists make links blue
```

```quiz
--- kind
choice
--- question
What goes inside each `<li>` of a menu?
--- right
An `<a>` link
--- wrong
A `<title>`
Nothing
```

## Description lists (bonus)

A third kind of list is the **description list**, `<dl>`, for words and their meanings, like a glossary. Each term is a `<dt>`, and its description is a `<dd>`:

```html run
<dl>
  <dt>HTML</dt>
  <dd>The language that structures web pages.</dd>
  <dt>CSS</dt>
  <dd>The language that styles web pages.</dd>
</dl>
```

```quiz
--- kind
choice
--- question
Which tags make a list of words and their meanings?
--- right
`<dl>`, `<dt>` and `<dd>`
--- wrong
`<ul>`, `<li>` and `<p>`
`<ol>`, `<li>` and `<em>`
```

```quiz
--- kind
choice
--- question
In a description list, which tag holds the meaning?
--- right
`<dd>`
--- wrong
`<dt>`
`<dl>`
```

## Common mistakes

**1. Text straight inside `<ul>`.** Every item must be in an `<li>`: `<ul><li>Milk</li></ul>`, never `<ul>Milk</ul>`.

**2. Typing the numbers yourself.** Inside `<ol>`, don't write "1." in your items. The browser numbers them.

**3. Closing the outer `</li>` too early.** In a nested list, the inner list must be inside the `<li>`, before `</li>`.

**4. Using a list just to indent text.** Lists are for lists. Indenting is CSS's job.

```quiz
--- kind
choice
--- question
Which list has a mistake?
--- right
`<ul><p>Apples</p></ul>`
--- wrong
`<ul><li>Apples</li></ul>`
`<ol><li>Step 1</li></ol>`
--- why
Only `<li>` can go straight inside `<ul>` and `<ol>`.
```

## Recap

- `<ul>` makes a bullet list, `<ol>` makes a numbered list.
- Every item goes in an `<li>`.
- Use `<ol>` when the order matters.
- `start`, `reversed` and `type` change how `<ol>` counts.
- Put a list inside an `<li>` to nest it.
- Menus are usually lists of links.

Next up is **Topic 8: Tables**, for organising information into rows and columns.

```exercise
--- lang
html
--- title
Pets list
--- case
A pet shop lists its animals in no particular order. Make a bullet list: `Cat`, `Dog`, `Fish`.
--- steps
1. Write a bullet list: `Cat`, `Dog`, `Fish`.
--- starter

--- tests
test("It's a <ul> with the three items", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Cat", "Dog", "Fish"]));
--- hint
`<ul>`, three `<li>` lines, `</ul>`.
--- solution
<ul>
  <li>Cat</li>
  <li>Dog</li>
  <li>Fish</li>
</ul>
```

```exercise
--- lang
html
--- title
Recipe steps
--- case
A cooking site lists steps that must happen in order. Make a numbered list: `Crack the eggs`, `Whisk them`, `Cook in a pan`.
--- steps
1. Write a numbered list: `Crack the eggs`, `Whisk them`, `Cook in a pan`.
--- starter

--- tests
test("It's an <ol> with the three steps in order", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Crack the eggs", "Whisk them", "Cook in a pan"]));
--- hint
`<ol>` for steps, because the order matters.
--- solution
<ol>
  <li>Crack the eggs</li>
  <li>Whisk them</li>
  <li>Cook in a pan</li>
</ol>
```

```exercise
--- lang
html
--- title
Bullets or numbers?
--- case
These tooth-brushing steps must happen in order, but they're in a bullet list. Make it a numbered list instead.
--- prompt
These are steps for brushing your teeth, so the order matters. But they're in a bullet list.
--- steps
1. Change the list to a numbered list.
--- starter
<ul>
  <li>Put toothpaste on the brush</li>
  <li>Brush for two minutes</li>
  <li>Rinse your mouth</li>
</ul>
--- tests
test("It's now a numbered list", () => { check(find("ol") !== null, "Change <ul> to <ol>."); expect(find("ul")).toBe(null); });
test("The steps are still in order", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Put toothpaste on the brush", "Brush for two minutes", "Rinse your mouth"]));
--- hint
Change both `<ul>` and `</ul>` to `<ol>` and `</ol>`.
--- solution
<ol>
  <li>Put toothpaste on the brush</li>
  <li>Brush for two minutes</li>
  <li>Rinse your mouth</li>
</ol>
```

```exercise
--- lang
html
--- title
Fix the list
--- case
The colours in this list are missing their list item tags, so the browser doesn't see them as items. Make each one a proper list item.
--- steps
1. The items are missing their `<li>` tags. Add them, so each item is a proper list item.
--- starter
<ul>
  Red
  Green
  Blue
</ul>
--- tests
test("The list has three proper items", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Red", "Green", "Blue"]));
--- hint
Wrap each colour: `<li>Red</li>`
--- solution
<ul>
  <li>Red</li>
  <li>Green</li>
  <li>Blue</li>
</ul>
```

```exercise
--- lang
html
--- title
Countdown
--- case
A medal ceremony counts down from third place. Make a numbered list that counts **backwards** with `reversed`: `Bronze`, `Silver`, `Gold`.
--- steps
1. Make a numbered list that counts **backwards**, using `reversed`.
2. Items: `Bronze`, `Silver`, `Gold`.
--- starter

--- tests
test("It's a reversed <ol>", () => expect(find("ol")?.hasAttribute("reversed")).toBe(true));
test("The items are right", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Bronze", "Silver", "Gold"]));
--- hint
`<ol reversed>`
--- solution
<ol reversed>
  <li>Bronze</li>
  <li>Silver</li>
  <li>Gold</li>
</ol>
```

```exercise
--- lang
html
--- title
Start at 4
--- case
This recipe list continues from an earlier list that ended at step 3. Make its numbers start at 4.
--- steps
1. This list continues from a list that ended at 3. Make it start at 4.
--- starter
<ol>
  <li>Bake for 20 minutes</li>
  <li>Let it cool</li>
</ol>
--- tests
test('The list has start="4"', () => expect(find("ol")?.getAttribute("start")).toBe("4"));
--- hint
`<ol start="4">`
--- solution
<ol start="4">
  <li>Bake for 20 minutes</li>
  <li>Let it cool</li>
</ol>
```

```exercise
--- lang
html
--- title
Backpack (nested)
--- case
Pack a backpack list: a bullet list with `Snacks` and `Games`, and inside the `Games` item, a **numbered** list of `Chess` and `Cards`.
--- steps
1. Make a bullet list: `Snacks` and `Games`.
2. Inside the `Games` item, add a **numbered** list: `Chess`, `Cards`.
--- starter

--- tests
test("The main list is a <ul> with two items", () => expect(findAll("body > ul > li").length).toBe(2));
test("The first item is Snacks", () => expect(findAll("body > ul > li")[0]?.textContent.trim()).toBe("Snacks"));
test("Games holds a numbered list: Chess, Cards", () => expect(findAll("body > ul > li:nth-child(2) ol > li").map((li) => li.textContent.trim())).toEqual(["Chess", "Cards"]));
--- hint
This is the card's example. The `<ol>` goes inside the Games `<li>`, before `</li>`.
--- solution
<ul>
  <li>Snacks</li>
  <li>Games
    <ol>
      <li>Chess</li>
      <li>Cards</li>
    </ol>
  </li>
</ul>
```

```exercise
--- lang
html
--- title
Menu of links
--- case
Website menus are often lists of links. Make a bullet list with three links: `Home` to `index.html`, `Photos` to `photos.html` and `About` to `about.html`.
--- steps
1. Make a bullet list with three links:
2. `Home` to `index.html`, `Photos` to `photos.html`, `About` to `about.html`.
--- starter

--- tests
test("There are three list items, each holding a link", () => expect(findAll("ul > li > a").length).toBe(3));
test("The links are right, in order", () => expect(findAll("ul a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "Photos > photos.html", "About > about.html"]));
--- hint
Each item looks like `<li><a href="index.html">Home</a></li>`.
--- solution
<ul>
  <li><a href="index.html">Home</a></li>
  <li><a href="photos.html">Photos</a></li>
  <li><a href="about.html">About</a></li>
</ul>
```

```exercise
--- lang
html
--- title
Mini glossary
--- case
A coding glossary explains words. Make a description list (`<dl>`) with two terms: `Tag`, meaning `A word in angle brackets.`, and `Element`, meaning `A tag and its content.`
--- steps
1. Make a description list (`<dl>`) with two terms:
2. `Tag`: `A word in angle brackets.` and `Element`: `A tag and its content.`
--- starter

--- tests
test("The terms are Tag and Element", () => expect(findAll("dl dt").map((d) => d.textContent.trim())).toEqual(["Tag", "Element"]));
test("The descriptions are right", () => expect(findAll("dl dd").map((d) => d.textContent.trim())).toEqual(["A word in angle brackets.", "A tag and its content."]));
--- hint
`<dl>`, then `<dt>Tag</dt>`, `<dd>A word in angle brackets.</dd>`, and the same for Element.
--- solution
<dl>
  <dt>Tag</dt>
  <dd>A word in angle brackets.</dd>
  <dt>Element</dt>
  <dd>A tag and its content.</dd>
</dl>
```

```exercise
--- lang
html
--- title
Challenge: holiday planner
--- case
Plan a beach holiday on a page. An `<h1>` `Holiday Plan`; an `<h2>` `Pack` with a bullet list of `Clothes`, `Toothbrush` and `Books`, where `Books` has its own bullet list of `Comics` and `Puzzles`; then an `<h2>` `Travel steps` with a numbered list: `Pack the car`, `Drive to the beach`, `Swim!`
--- steps
1. An `<h1>`: `Holiday Plan`.
2. An `<h2>`: `Pack`, then a bullet list: `Clothes`, `Toothbrush`, `Books`.
3. Inside `Books`, a bullet list: `Comics`, `Puzzles`.
4. An `<h2>`: `Travel steps`, then a numbered list: `Pack the car`, `Drive to the beach`, `Swim!`
--- starter

--- tests
test('The h1 says "Holiday Plan"', () => expect(textOf("h1")).toBe("Holiday Plan"));
test("The h2 headings are right", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["Pack", "Travel steps"]));
test("The packing list has three items", () => expect(findAll("body > ul > li").length).toBe(3));
test("Books holds Comics and Puzzles", () => expect(findAll("body > ul > li:nth-child(3) ul > li").map((li) => li.textContent.trim())).toEqual(["Comics", "Puzzles"]));
test("The travel steps are a numbered list in order", () => expect(findAll("body > ol > li").map((li) => li.textContent.trim())).toEqual(["Pack the car", "Drive to the beach", "Swim!"]));
--- hint
Build one part at a time. The inner list goes inside the Books `<li>`, before `</li>`.
--- solution
<h1>Holiday Plan</h1>
<h2>Pack</h2>
<ul>
  <li>Clothes</li>
  <li>Toothbrush</li>
  <li>Books
    <ul>
      <li>Comics</li>
      <li>Puzzles</li>
    </ul>
  </li>
</ul>
<h2>Travel steps</h2>
<ol>
  <li>Pack the car</li>
  <li>Drive to the beach</li>
  <li>Swim!</li>
</ol>
```
