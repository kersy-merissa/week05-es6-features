# Week 05 · Day 3: ES6+ Features

Classwork **"Refactor to modern JavaScript"**: destructuring, spread/rest, template literals and ES modules, built with Vite + Tailwind CSS.

## Getting started

```bash
npm install
npm run dev      # open the page (all parts)
npm run drills   # run Parts 1 & 2 in the terminal
```

## Project structure

```
es6-lab/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js            # Entry: wires everything together
    ├── day3.js            # Parts 1 & 2: drills 1-11
    ├── data.js            # Part 3: array of 6 products (named export)
    ├── templates.js       # Part 3: productCard template literal
    ├── style.css          # Imports Tailwind
    ├── utils/
    │   └── format.js      # formatPrice, pluralize (pure helpers)
    └── todo/
        ├── storage.js     # Exercise 13: loadTasks / saveTasks
        ├── tasks.js       # Exercise 13: immutable update functions
        └── todoApp.js     # Exercise 13: To-Do UI
```

## Part 1: Destructuring drills (`src/day3.js`)

| # | Task | Technique |
|---|---|---|
| 1 | `red, green, blue` from `[255, 128, 0]` | Array destructuring |
| 2 | Top three + `others` | Rest element `...others` |
| 3 | `title`, `year` → `releaseYear`, nested `imdb`, `director = "Unknown"` | Renaming, nesting, default |
| 4 | `describePlace({ name, district, population = "unknown" })` | Parameter destructuring |
| 5 | Print a scores object | `for (const [subject, score] of Object.entries(scores))` |
| 6 | Swap two variables | `[a, b] = [b, a]` |

## Part 2: Spread/rest drills (`src/day3.js`)

| # | Task | Technique |
|---|---|---|
| 7 | Merge two arrays, remove duplicates | `[...new Set([...listA, ...listB])]` |
| 8 | Merge settings, user wins | `{ ...defaults, ...userPrefs }` |
| 9 | Remove `password` without `delete` | `const { password, ...safeUser } = user` |
| 10 | `addTask`, `removeTask(id)`, `toggleTask(id)`, `renameTask(id, text)` | One-line immutable updates |
| 11 | `average(...nums)` | Rest parameters |

## Part 3: Modules + templates

- **`data.js`** exports an array of 6 products.
- **`templates.js`** exports `productCard({ name, category, price, image, inStock = true })`, built with a template literal and a ternary for "Add to cart" or "Out of stock".
- **`main.js`** imports both and renders the cards into a Tailwind grid with `products.map(productCard).join("")`.

## Exercise 13: To-Do app refactored

- Storage functions moved into **`todo/storage.js`** (with `try/catch` so the app works even when localStorage is blocked).
- All updates use the immutable patterns from class, in **`todo/tasks.js`**:

```js
tasks = [...tasks, newTask]                                         // add
tasks = tasks.filter(t => t.id !== id)                              // remove
tasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)) // toggle
tasks = tasks.map(t => (t.id === id ? { ...t, text } : t))          // rename
```

- Tasks typed by the user are added with `textContent`, not `innerHTML`, so typed HTML can't run.
- Committed as **"Refactor todo app with ES6+ features"**.

## Self-check answers

1. **Array vs object destructuring:** arrays match by **position**, objects match by **property name**.
2. `const { title: heading = "Untitled" } = obj`
3. In `const [a, ...b] = [...x, ...y]`, the `...b` on the left is **rest** (collects), and `...x`, `...y` on the right are **spread** (expand).
4. `tasks = tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t))`
5. `{ ...user }` is a **shallow** copy. `user.address` is still the same object, so changing `copy.address.city` also changes the original. You need `{ ...user, address: { ...user.address, city: "Huye" } }`.
6. **Named export:** many per file, imported with `{ exactName }`. **Default export:** one per file, imported with any name.
7. When the values come from a **user or an unknown API**. They could contain HTML or scripts. Escape them, or build elements with `textContent`.

## Author

Derrick Mugisha