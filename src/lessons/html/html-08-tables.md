---
number: 8
title: Tables
tagline: Arrange information in neat rows and columns.
status: full
minutes: 40
---

When information has **rows and columns**, like a timetable, a scoreboard or a price list, a table is the right tool. The card shows the pieces: `<table>` holds everything, `<tr>` makes each row, `<th>` makes header cells, and `<td>` makes the normal cells.

**About the lines:** plain HTML tables have no lines between cells. The examples below start with a tiny `<style>` that draws them, so tables are easier to see. That's **CSS**, which you'll meet in Topic 15. You don't need to type it in your own tasks.

## Rows and cells

A table is built **row by row**, from top to bottom:

- `<table>` wraps the whole table.
- `<tr>` (**table row**) makes one row.
- `<td>` (**table data**) makes one cell inside a row.

```html run
<style>table, th, td { border: 1px solid #999; border-collapse: collapse; padding: 6px 12px; }</style>
<table>
  <tr>
    <td>Alex</td>
    <td>95</td>
  </tr>
  <tr>
    <td>Mia</td>
    <td>88</td>
  </tr>
</table>
```

There's no tag for columns! Columns appear automatically: the first `<td>` in every row lines up in column 1, the second in column 2, and so on. So each row should have the **same number of cells**.

```try
--- lang
html
--- title
A tiny table
--- steps
1. Make a table with two rows.
2. Row 1: `Cat` and `Meow`. Row 2: `Dog` and `Woof`.
--- starter

--- tests
test("There is a table with two rows", () => expect(findAll("table tr").length).toBe(2));
test("Row 1 has Cat and Meow", () => expect(findAll("table tr")[0]?.textContent.replace(/\s+/g, " ").trim()).toBe("Cat Meow"));
test("Row 2 has Dog and Woof", () => expect(findAll("table tr")[1]?.textContent.replace(/\s+/g, " ").trim()).toBe("Dog Woof"));
test("Each row has two cells", () => expect(findAll("table tr").map((r) => r.querySelectorAll("td").length)).toEqual([2, 2]));
--- hint
`<table>`, then `<tr>` with two `<td>` cells, then another `<tr>`, then `</table>`.
--- solution
<table>
  <tr>
    <td>Cat</td>
    <td>Meow</td>
  </tr>
  <tr>
    <td>Dog</td>
    <td>Woof</td>
  </tr>
</table>
```

```quiz
--- kind
choice
--- question
Which tag makes a row in a table?
--- right
`<tr>`
--- wrong
`<td>`
`<row>`
```

## Header cells: `<th>`

The first row usually holds the **column titles**. Use `<th>` (**table header**) for those cells instead of `<td>`. Browsers make them bold and centred, and screen readers use them to explain each cell ("Score: 95").

```html run
<style>table, th, td { border: 1px solid #999; border-collapse: collapse; padding: 6px 12px; }</style>
<table>
  <tr>
    <th>Player</th>
    <th>Score</th>
  </tr>
  <tr>
    <td>Alex</td>
    <td>95</td>
  </tr>
  <tr>
    <td>Mia</td>
    <td>88</td>
  </tr>
</table>
```

```try
--- lang
html
--- title
Scoreboard
--- steps
1. Make a table with a header row: `Team` and `Goals`.
2. Add two rows: `Lions`, `3` and `Tigers`, `2`.
--- starter

--- tests
test("The header row uses <th>: Team, Goals", () => expect(findAll("table th").map((c) => c.textContent.trim())).toEqual(["Team", "Goals"]));
test("The data cells are right", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Lions", "3", "Tigers", "2"]));
test("There are three rows", () => expect(findAll("table tr").length).toBe(3));
--- hint
First `<tr>` has two `<th>` cells. The other two rows have `<td>` cells.
--- solution
<table>
  <tr>
    <th>Team</th>
    <th>Goals</th>
  </tr>
  <tr>
    <td>Lions</td>
    <td>3</td>
  </tr>
  <tr>
    <td>Tigers</td>
    <td>2</td>
  </tr>
</table>
```

```quiz
--- kind
choice
--- question
Which tag makes a header cell (bold, at the top of a column)?
--- right
`<th>`
--- wrong
`<td>`
`<head>`
```

## A title for the table: `<caption>`

`<caption>` gives the table a title. It must be the **first thing** inside `<table>`:

```html run
<style>table, th, td { border: 1px solid #999; border-collapse: collapse; padding: 6px 12px; }</style>
<table>
  <caption>Lunch Menu</caption>
  <tr>
    <th>Food</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Pizza</td>
    <td>R45</td>
  </tr>
</table>
```

```quiz
--- kind
choice
--- question
Which tag gives the table a title?
--- right
`<caption>`
--- wrong
`<title>`
`<h1>` inside `<tr>`
```

```quiz
--- kind
choice
--- question
Where does `<caption>` go?
--- right
Right after the opening `<table>` tag
--- wrong
At the very end of the page
Inside a `<td>`
```

## Head and body of a table

Bigger tables are split into a head and a body: `<thead>` holds the header row, and `<tbody>` holds the data rows. This helps browsers, screen readers and CSS understand which part is which. (The `<thead>` and `<tbody>` here are different from the page's `<head>` and `<body>`!)

```html run
<style>table, th, td { border: 1px solid #999; border-collapse: collapse; padding: 6px 12px; }</style>
<table>
  <caption>Class Timetable</caption>
  <thead>
    <tr>
      <th>Time</th>
      <th>Monday</th>
      <th>Tuesday</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>9:00</td>
      <td>Maths</td>
      <td>Art</td>
    </tr>
    <tr>
      <td>10:00</td>
      <td>Science</td>
      <td>Music</td>
    </tr>
  </tbody>
</table>
```

```quiz
--- kind
choice
--- question
Which tag groups the header row of a table?
--- right
`<thead>`
--- wrong
`<head>`
`<th>`
```

```quiz
--- kind
choice
--- question
Which tag groups the data rows?
--- right
`<tbody>`
--- wrong
`<body>`
`<tdata>`
```

## Joining cells: `colspan`

Sometimes one cell should stretch across several columns, like a "Lunch break" across the whole week. `colspan="3"` makes a cell 3 columns wide. That row then needs fewer cells.

```html run
<style>table, th, td { border: 1px solid #999; border-collapse: collapse; padding: 6px 12px; }</style>
<table>
  <tr>
    <th>Time</th>
    <th>Monday</th>
    <th>Tuesday</th>
  </tr>
  <tr>
    <td>12:00</td>
    <td colspan="2">Lunch break</td>
  </tr>
</table>
```

There's also `rowspan`, which stretches a cell down across several rows.

```try
--- lang
html
--- title
Stretch a cell
--- steps
1. Finish the second row: after `Friday`, add **one** cell that says `Sports day` and stretches across 2 columns.
--- starter
<table>
  <tr>
    <th>Day</th>
    <th>Morning</th>
    <th>Afternoon</th>
  </tr>
  <tr>
    <td>Friday</td>

  </tr>
</table>
--- tests
test('The second row has a cell saying "Sports day"', () => expect(findAll("table tr")[1]?.querySelectorAll("td")[1]?.textContent.trim()).toBe("Sports day"));
test("It stretches across 2 columns", () => expect(findAll("table tr")[1]?.querySelectorAll("td")[1]?.getAttribute("colspan")).toBe("2"));
test("The second row has just two cells", () => expect(findAll("table tr")[1]?.querySelectorAll("td").length).toBe(2));
--- hint
`<td colspan="2">Sports day</td>`
--- solution
<table>
  <tr>
    <th>Day</th>
    <th>Morning</th>
    <th>Afternoon</th>
  </tr>
  <tr>
    <td>Friday</td>
    <td colspan="2">Sports day</td>
  </tr>
</table>
```

```quiz
--- kind
fill
--- question
Fill in the attribute that makes a cell 2 columns wide.
--- code
<td ___="2">Weekend</td>
--- right
`colspan`
--- wrong
`rowspan`
`width`
```

## When to use a table

Use a table only for information that really is a **grid**: things you'd compare across rows and columns. Don't use tables to arrange a page layout (putting a menu on the left, for example). People did that long ago, and it made pages hard for screen readers and phones. Page layout is a job for CSS.

```quiz
--- kind
choice
--- question
When should you use a table?
--- right
For data in rows and columns, like a timetable
--- wrong
To lay out a whole page
For a single paragraph
```

```quiz
--- kind
choice
--- question
Which is a good use for a table?
--- right
A football league with teams, points and goals
--- wrong
A menu of links
A photo with a caption
```

## Common mistakes

**1. Rows with different numbers of cells.** The columns stop lining up. Count the cells in each row.

**2. Cells outside a row.** `<td>` must always be inside a `<tr>`.

**3. Using `<td>` for the column titles.** Use `<th>` for headers.

**4. Forgetting to close `</tr>`.** Each row needs its own closing tag.

**5. Using a table for page layout.** Tables are for data, not for arranging a page.

```quiz
--- kind
choice
--- question
Which table has a mistake?
--- right
`<table><td>Ana</td></table>`
--- wrong
`<table><tr><td>Ana</td></tr></table>`
`<table><tr><th>Name</th></tr></table>`
--- why
Cells must go inside a row (`<tr>`).
```

## Recap

- `<table>` holds the table, `<tr>` makes rows, `<td>` makes cells.
- `<th>` is a header cell for column titles.
- `<caption>` gives the table a title. `<thead>` and `<tbody>` split it into head and body.
- `colspan` stretches a cell across columns, `rowspan` down rows.
- Tables are for grids of data, not page layout.

Next up is **Topic 9: Div, Span, Class & ID**, where you'll group parts of the page and give them names.

```exercise
--- lang
html
--- title
One row
--- case
An art class compares colours. Make a table with one row of three cells: `Red`, `Green`, `Blue`.
--- steps
1. Make a table with one row and three cells: `Red`, `Green`, `Blue`.
--- starter

--- tests
test("The table has one row", () => expect(findAll("table tr").length).toBe(1));
test("The three cells are right", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Red", "Green", "Blue"]));
--- hint
`<table><tr>` then three `<td>` cells, then `</tr></table>`.
--- solution
<table>
  <tr>
    <td>Red</td>
    <td>Green</td>
    <td>Blue</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Player scores
--- case
A game shows scores in a table: a header row with `Player` and `Score`, and one data row with `Alex` and `95`.
--- steps
1. Header row: `Player`, `Score`.
2. One data row: `Alex`, `95`.
--- starter

--- tests
test("The headers are Player and Score", () => expect(findAll("table th").map((c) => c.textContent.trim())).toEqual(["Player", "Score"]));
test("The data row is Alex, 95", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Alex", "95"]));
--- hint
This is the card's example.
--- solution
<table>
  <tr>
    <th>Player</th>
    <th>Score</th>
  </tr>
  <tr>
    <td>Alex</td>
    <td>95</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Use header cells
--- case
The first row of this fruit table holds column titles, but they're written as normal cells. Make those two cells proper header cells.
--- steps
1. The first row holds column titles, but uses `<td>`. Change those two cells to `<th>`.
--- starter
<table>
  <tr>
    <td>Fruit</td>
    <td>Colour</td>
  </tr>
  <tr>
    <td>Banana</td>
    <td>Yellow</td>
  </tr>
</table>
--- tests
test("The first row uses <th>", () => expect(findAll("table tr")[0]?.querySelectorAll("th").length).toBe(2));
test("The second row still uses <td>", () => expect(findAll("table tr")[1]?.querySelectorAll("td").length).toBe(2));
--- hint
Change `<td>` and `</td>` to `<th>` and `</th>` in the first row only.
--- solution
<table>
  <tr>
    <th>Fruit</th>
    <th>Colour</th>
  </tr>
  <tr>
    <td>Banana</td>
    <td>Yellow</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Add a row
--- case
A new player joined the points table. Add a third row for `Sam` with `72` points.
--- steps
1. Add a third row to the table: `Sam`, `72`.
--- starter
<table>
  <tr>
    <th>Name</th>
    <th>Points</th>
  </tr>
  <tr>
    <td>Lee</td>
    <td>80</td>
  </tr>
</table>
--- tests
test("There are three rows", () => expect(findAll("table tr").length).toBe(3));
test("The last row is Sam, 72", () => expect(Array.from(findAll("table tr")[2]?.querySelectorAll("td") || []).map((c) => c.textContent.trim())).toEqual(["Sam", "72"]));
--- hint
Copy the Lee row and change the words. Put it before `</table>`.
--- solution
<table>
  <tr>
    <th>Name</th>
    <th>Points</th>
  </tr>
  <tr>
    <td>Lee</td>
    <td>80</td>
  </tr>
  <tr>
    <td>Sam</td>
    <td>72</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Fix the missing cell
--- case
The Juice row is missing its price cell, so the columns don't line up. Add the price `R20` to the Juice row.
--- prompt
Row 2 is missing a cell, so the columns don't line up.
--- steps
1. Add the missing price `R20` to the Juice row.
--- starter
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Juice</td>
  </tr>
  <tr>
    <td>Muffin</td>
    <td>R15</td>
  </tr>
</table>
--- tests
test("Every row has two cells", () => expect(findAll("table tr").map((r) => r.children.length)).toEqual([2, 2, 2]));
test("Juice costs R20", () => expect(findAll("table tr")[1]?.children[1]?.textContent.trim()).toBe("R20"));
--- hint
Add `<td>R20</td>` after the Juice cell.
--- solution
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Juice</td>
    <td>R20</td>
  </tr>
  <tr>
    <td>Muffin</td>
    <td>R15</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Give it a title
--- case
The tuck shop table needs a title. Add a `<caption>` that says `Tuck Shop` as the first thing inside the table.
--- steps
1. Add a `<caption>` that says `Tuck Shop` as the first thing inside the table.
--- starter
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chips</td>
    <td>R10</td>
  </tr>
</table>
--- tests
test('The caption says "Tuck Shop"', () => expect(textOf("table caption")).toBe("Tuck Shop"));
test("The caption is the first thing in the table", () => expect(find("table")?.firstElementChild?.tagName).toBe("CAPTION"));
--- hint
`<caption>Tuck Shop</caption>` straight after `<table>`.
--- solution
<table>
  <caption>Tuck Shop</caption>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chips</td>
    <td>R10</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Head and body
--- case
Group the planet table into its parts: wrap the header row in `<thead>` and the two data rows in `<tbody>`.
--- steps
1. Wrap the header row in `<thead>`.
2. Wrap the two data rows in `<tbody>`.
--- starter
<table>
  <tr>
    <th>Planet</th>
    <th>Moons</th>
  </tr>
  <tr>
    <td>Earth</td>
    <td>1</td>
  </tr>
  <tr>
    <td>Mars</td>
    <td>2</td>
  </tr>
</table>
--- tests
test("The header row is inside <thead>", () => check(/<thead>\s*<tr>\s*<th>Planet<\/th>/.test(source()), "Put <thead> before the first <tr> and </thead> after it."));
test("The data rows are inside <tbody>", () => { check(/<tbody>/.test(source()) && /<\/tbody>/.test(source()), "Add <tbody> and </tbody> around the data rows."); expect(findAll("tbody tr").length).toBe(2); });
test("The header row is not in the body", () => expect(findAll("tbody th").length).toBe(0));
--- hint
`<thead>` + first row + `</thead>`, then `<tbody>` + the other two rows + `</tbody>`.
--- solution
<table>
  <thead>
    <tr>
      <th>Planet</th>
      <th>Moons</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Earth</td>
      <td>1</td>
    </tr>
    <tr>
      <td>Mars</td>
      <td>2</td>
    </tr>
  </tbody>
</table>
```

```exercise
--- lang
html
--- title
Lunch for everyone
--- case
Lunch is at the same time every day. In the last row, after `12:00`, add one cell `Lunch` that stretches across all 3 day columns.
--- steps
1. Finish the last row: after `12:00`, add one cell `Lunch` that stretches across 3 columns.
--- starter
<table>
  <tr>
    <th>Time</th>
    <th>Mon</th>
    <th>Tue</th>
    <th>Wed</th>
  </tr>
  <tr>
    <td>9:00</td>
    <td>Maths</td>
    <td>Art</td>
    <td>PE</td>
  </tr>
  <tr>
    <td>12:00</td>
  </tr>
</table>
--- tests
test('The last row has a "Lunch" cell 3 columns wide', () => { const cell = findAll("table tr")[2]?.querySelectorAll("td")[1]; expect(cell?.textContent.trim()).toBe("Lunch"); expect(cell?.getAttribute("colspan")).toBe("3"); });
--- hint
`<td colspan="3">Lunch</td>`
--- solution
<table>
  <tr>
    <th>Time</th>
    <th>Mon</th>
    <th>Tue</th>
    <th>Wed</th>
  </tr>
  <tr>
    <td>9:00</td>
    <td>Maths</td>
    <td>Art</td>
    <td>PE</td>
  </tr>
  <tr>
    <td>12:00</td>
    <td colspan="3">Lunch</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Planets table
--- case
A space table compares planets. Its headers are `Planet`, `Colour` and `Moons`, with a row for `Mars`, `Red`, `2` and a row for `Jupiter`, `Orange`, `95`.
--- steps
1. Headers: `Planet`, `Colour`, `Moons`.
2. Rows: `Mars`, `Red`, `2` and `Jupiter`, `Orange`, `95`.
--- starter

--- tests
test("The headers are right", () => expect(findAll("table th").map((c) => c.textContent.trim())).toEqual(["Planet", "Colour", "Moons"]));
test("The rows are right", () => expect(findAll("table tr").slice(1).map((r) => Array.from(r.querySelectorAll("td")).map((c) => c.textContent.trim()).join(","))).toEqual(["Mars,Red,2", "Jupiter,Orange,95"]));
--- hint
Three cells in every row: three `<th>` in the first, three `<td>` in the others.
--- solution
<table>
  <tr>
    <th>Planet</th>
    <th>Colour</th>
    <th>Moons</th>
  </tr>
  <tr>
    <td>Mars</td>
    <td>Red</td>
    <td>2</td>
  </tr>
  <tr>
    <td>Jupiter</td>
    <td>Orange</td>
    <td>95</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Challenge: league table
--- case
Build the football league table. It has the caption `Football League`, a `<thead>` with the headers `Team`, `Played` and `Points`, and a `<tbody>` with three rows: `Eagles`, `5`, `13`; `Sharks`, `5`, `10`; and `Bears`, `5`, `7`.
--- steps
1. A table with the caption `Football League`.
2. A `<thead>` with headers: `Team`, `Played`, `Points`.
3. A `<tbody>` with three rows: `Eagles`, `5`, `13` / `Sharks`, `5`, `10` / `Bears`, `5`, `7`.
--- starter

--- tests
test('The caption says "Football League"', () => expect(textOf("table caption")).toBe("Football League"));
test("The thead has the three headers", () => expect(findAll("thead th").map((c) => c.textContent.trim())).toEqual(["Team", "Played", "Points"]));
test("The tbody has the three rows", () => expect(findAll("tbody tr").map((r) => Array.from(r.querySelectorAll("td")).map((c) => c.textContent.trim()).join(","))).toEqual(["Eagles,5,13", "Sharks,5,10", "Bears,5,7"]));
test("You wrote <thead> and <tbody> yourself", () => check(/<thead>/.test(source()) && /<tbody>/.test(source()), "Add <thead> and <tbody>."));
--- hint
`<table>`, `<caption>`, `<thead>` with one row, `<tbody>` with three rows, `</table>`.
--- solution
<table>
  <caption>Football League</caption>
  <thead>
    <tr>
      <th>Team</th>
      <th>Played</th>
      <th>Points</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Eagles</td>
      <td>5</td>
      <td>13</td>
    </tr>
    <tr>
      <td>Sharks</td>
      <td>5</td>
      <td>10</td>
    </tr>
    <tr>
      <td>Bears</td>
      <td>5</td>
      <td>7</td>
    </tr>
  </tbody>
</table>
```
