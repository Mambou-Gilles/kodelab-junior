---
number: 4
title: To-Do List
tagline: Never forget a thing!
status: full
minutes: 40
---

Build a to-do list that remembers your tasks! ✅

## What you'll build

| Part | Does |
| --- | --- |
| Input | Type a task, press Add |
| Tick | Cross it out |
| Delete | 🗑 removes it |
| Count | "2 left" |
| Remember | Still there after a refresh! |

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

## The big idea

All tasks live in **one array** called `tasks`. The `render()` function draws them on the page. Change the array → call `render()`.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| Arrays | [JavaScript Topic 9](#09-arrays) |
| Clicks | [JavaScript Topic 14](#14-dom-events) |
| Saving | [JavaScript Topic 17](#17-local-storage-json) |

## Make it your own

Add a "Clear done tasks" button!

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>To-Do List</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>


  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// Your JavaScript goes here
```

```exercise
--- title
Input and button
--- file
html
--- steps
1. In **index.html**: `<main class="todo">` and `<h1>To-Do List</h1>`
2. Then `<form id="add-form">`, `<input id="new-task" placeholder="New task..." required>`, `<button>Add</button>`, `</form>`
3. Then `<ul id="tasks"></ul>` and `<p id="left">0 left</p>` and `</main>`
4. In **style.css**: `.todo { max-width: 420px; margin: 40px auto; padding: 24px; background-color: white; border-radius: 16px; }`
5. And: `#add-form { display: flex; gap: 8px; }`
--- tests
test("There is a form with id add-form", () => check(find("form#add-form"), "Add <form id=\"add-form\">"));
test("The form has the input new-task with a placeholder, and it is required", () => { const i = find("#add-form input#new-task"); check(i && i.placeholder && i.required, "<input id=\"new-task\" placeholder=\"New task...\" required>"); });
test("The form has an Add button", () => check(find("#add-form button"), "Add <button>Add</button> inside the form"));
test("There is an empty list and a counter", () => check(find("ul#tasks") && find("#left"), "Add <ul id=\"tasks\"></ul> and <p id=\"left\">0 left</p>"));
test("The form is a flex row", () => expect(getComputedStyle(find("#add-form")).display).toBe("flex"));
--- hint
`required` stops the form sending an empty task.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>To-Do List</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="todo">
    <h1>To-Do List</h1>
    <form id="add-form">
      <input id="new-task" placeholder="New task..." required>
      <button>Add</button>
    </form>
    <ul id="tasks"></ul>
    <p id="left">0 left</p>
  </main>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #fff6d1;
}

.todo {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#add-form {
  display: flex;
  gap: 8px;
}

#new-task {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

#tasks {
  list-style: none;
  padding: 0;
}
```

```exercise
--- title
Add tasks
--- file
js
--- prompt
Type this in **app.js**:

    let tasks = [];

    const form = document.querySelector("#add-form");
    const input = document.querySelector("#new-task");
    const list = document.querySelector("#tasks");

    function render() {
      list.innerHTML = "";
      for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.text;
        li.appendChild(text);
        list.appendChild(li);
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (text === "") return;
      tasks.push({ text: text, done: false });
      input.value = "";
      render();
    });
--- steps
1. Click **app.js** and type the code above.
2. Press **Show my page**, type a task and press **Add**!
--- tests
test("Adding a task puts it in the tasks array", () => { tasks = []; render(); find("#new-task").value = "Feed the robot"; sendForm(find("#add-form")); check(tasks.length === 1 && tasks[0].text === "Feed the robot" && tasks[0].done === false, "Push { text: ..., done: false } into tasks"); });
test("The new task appears in the list", () => { tasks = []; render(); find("#new-task").value = "Water the plants"; sendForm(find("#add-form")); check(findAll("#tasks li").length === 1 && textOf("#tasks li").includes("Water the plants"), "Call render() after adding"); });
test("The input is emptied after adding", () => { tasks = []; render(); find("#new-task").value = "Read a book"; sendForm(find("#add-form")); expect(find("#new-task").value).toBe(""); });
test("The page doesn't really send the form (preventDefault)", () => { find("#new-task").value = "Test"; sendForm(find("#add-form")); check(!logged().some((l) => l.startsWith("Form sent")), "Call event.preventDefault() in the submit listener"); });
--- hint
Check that the ids in app.js (`#add-form`, `#new-task`, `#tasks`) match index.html.
--- solution_js
let tasks = [];

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#tasks");

function render() {
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = task.text;
    li.appendChild(text);
    list.appendChild(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  render();
});
```

```exercise
--- title
Tick tasks off
--- file
js
--- prompt
1) In `render`, right after `const li = document.createElement("li");`, add:

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    li.appendChild(box);

2) Just before `list.appendChild(li);`, add:

    if (task.done) {
      li.classList.add("done");
    }

3) In **style.css**, add:

    .done span { text-decoration: line-through; color: gray; }
--- steps
1. Do the 3 parts above.
2. Add a task and tick it!
--- tests
test("Each task has a checkbox", () => { tasks = [{ text: "A", done: false }]; render(); check(find("#tasks li input[type=checkbox]"), "Add an <input type=checkbox> to each li"); });
test("Ticking the box sets done to true", () => { tasks = [{ text: "A", done: false }]; render(); find("#tasks input[type=checkbox]").click(); expect(tasks[0].done).toBe(true); });
test("A done task gets the class done", () => { tasks = [{ text: "A", done: true }]; render(); check(find("#tasks li").classList.contains("done"), "Add the class done when task.done is true"); });
test("Done tasks are crossed out", () => { tasks = [{ text: "A", done: true }]; render(); check(getComputedStyle(find("#tasks li.done span")).textDecorationLine.includes("line-through"), ".done span { text-decoration: line-through; }"); });
--- hint
Use the `change` event for checkboxes. `box.checked` is `true` or `false`.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #fff6d1;
}

.todo {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#add-form {
  display: flex;
  gap: 8px;
}

#new-task {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

#tasks {
  list-style: none;
  padding: 0;
}

#tasks li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}

.done span {
  text-decoration: line-through;
  color: gray;
}
--- solution_js
let tasks = [];

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#tasks");

function render() {
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    li.appendChild(box);

    const text = document.createElement("span");
    text.textContent = task.text;
    li.appendChild(text);

    if (task.done) {
      li.classList.add("done");
    }
    list.appendChild(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  render();
});
```

```exercise
--- title
Delete tasks
--- file
js
--- prompt
1) In `render`, after the span (`li.appendChild(text);`), add:

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.className = "delete";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      render();
    });
    li.appendChild(del);

2) In **style.css**:

    .delete { margin-left: auto; border: none; background: none; cursor: pointer; }
--- steps
1. Do the 2 parts above.
2. Add two tasks and delete one!
--- tests
test("Each task has a delete button", () => { tasks = [{ text: "A", done: false }]; render(); check(find("#tasks li button.delete"), "Add a button with class delete to each li"); });
test("Clicking delete removes that task from the array", () => { tasks = [{ text: "A", done: false }, { text: "B", done: false }]; render(); find("#tasks .delete").click(); check(tasks.length === 1 && tasks[0].text === "B", "Use tasks.splice(i, 1)"); });
test("The list is drawn again after deleting", () => { tasks = [{ text: "A", done: false }, { text: "B", done: false }]; render(); find("#tasks .delete").click(); expect(findAll("#tasks li").length).toBe(1); });
--- hint
`splice(i, 1)` removes 1 item at position `i`.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #fff6d1;
}

.todo {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#add-form {
  display: flex;
  gap: 8px;
}

#new-task {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

#tasks {
  list-style: none;
  padding: 0;
}

#tasks li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}

.done span {
  text-decoration: line-through;
  color: gray;
}

.delete {
  margin-left: auto;
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
}
--- solution_js
let tasks = [];

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#tasks");

function render() {
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    li.appendChild(box);

    const text = document.createElement("span");
    text.textContent = task.text;
    li.appendChild(text);

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.className = "delete";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      render();
    });
    li.appendChild(del);

    if (task.done) {
      li.classList.add("done");
    }
    list.appendChild(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  render();
});
```

```exercise
--- title
Count what's left
--- file
js
--- prompt
In `render`:

1) At the top, after `list.innerHTML = "";`, add `let left = 0;`
2) Inside the loop, before `list.appendChild(li);`, add:

    if (!task.done) {
      left = left + 1;
    }

3) At the very end of `render`, after the loop, add:

    document.querySelector("#left").textContent = left + " left";
--- steps
1. Do the 3 parts above.
2. Add tasks, tick some: the counter changes!
--- tests
test("The counter shows how many tasks are not done", () => { tasks = [{ text: "A", done: false }, { text: "B", done: true }, { text: "C", done: false }]; render(); expect(textOf("#left")).toBe("2 left"); });
test("The counter changes after ticking", () => { tasks = [{ text: "A", done: false }, { text: "B", done: false }]; render(); find("#tasks input[type=checkbox]").click(); expect(textOf("#left")).toBe("1 left"); });
test("The counter shows 0 left when the list is empty", () => { tasks = []; render(); expect(textOf("#left")).toBe("0 left"); });
--- hint
Count with `let left = 0;` before the loop and `left = left + 1;` for every task that isn't done.
--- solution_js
let tasks = [];

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#tasks");

function render() {
  list.innerHTML = "";
  let left = 0;
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    li.appendChild(box);

    const text = document.createElement("span");
    text.textContent = task.text;
    li.appendChild(text);

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.className = "delete";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      render();
    });
    li.appendChild(del);

    if (task.done) {
      li.classList.add("done");
    }
    if (!task.done) {
      left = left + 1;
    }
    list.appendChild(li);
  }
  document.querySelector("#left").textContent = left + " left";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  render();
});
```

```exercise
--- title
Remember the tasks
--- file
js
--- prompt
1) Change the first line of **app.js** to:

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

2) At the end of `render`, add:

    localStorage.setItem("tasks", JSON.stringify(tasks));

3) At the very end of **app.js**, add `render();`
--- steps
1. Do the 3 changes above.
2. Add tasks, then press **Show my page** again: they're still there!
--- tests
test("render() saves the tasks in localStorage", () => { const t = "Saved " + Math.random(); tasks = [{ text: t, done: true }]; render(); const saved = JSON.parse(localStorage.getItem("tasks") || "[]"); check(saved.length === 1 && saved[0].text === t && saved[0].done === true, "In render(): localStorage.setItem(\"tasks\", JSON.stringify(tasks));"); });
test("The tasks are loaded with getItem and JSON.parse", () => check(/getItem\(\s*["']tasks["']\s*\)/.test(files().js) && files().js.includes("JSON.parse"), "let tasks = JSON.parse(localStorage.getItem(\"tasks\")) || [];"));
test("render() is called when the page starts", () => check(/^render\(\);?\s*$/m.test(files().js), "Add render(); on its own line at the end of app.js"));
--- hint
`localStorage` only stores text. `JSON.stringify` turns the array into text; `JSON.parse` turns it back.
--- solution_js
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#tasks");

function render() {
  list.innerHTML = "";
  let left = 0;
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    li.appendChild(box);

    const text = document.createElement("span");
    text.textContent = task.text;
    li.appendChild(text);

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.className = "delete";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      render();
    });
    li.appendChild(del);

    if (task.done) {
      li.classList.add("done");
    }
    if (!task.done) {
      left = left + 1;
    }
    list.appendChild(li);
  }
  document.querySelector("#left").textContent = left + " left";
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  render();
});

render();
```
