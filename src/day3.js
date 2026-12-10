// Week 5 · Day 3: Parts 1 & 2 (destructuring, spread and rest drills)
// Run in the terminal with: npm run drills
// The output also shows on the page and in the browser console.

export const output = [];

// Prints to the console AND saves the line so the page can show it.
function log(...values) {
  console.log(...values);
  const line = values
    .map((value) => (typeof value === "string" ? value : JSON.stringify(value)))
    .join(" ");
  output.push(line);
}

// =====================================================================
// PART 1: Destructuring drills
// =====================================================================
log("===== PART 1: Destructuring =====");

// 1. Destructure red, green, blue from an array
const rgb = [255, 128, 0];
const [red, green, blue] = rgb;
log("1. red:", red, "| green:", green, "| blue:", blue);

// 2. Top three, and the rest in "others"
const places = ["gold", "silver", "bronze", "4th", "5th"];
const [gold, silver, bronze, ...others] = places;
log("2. top three:", [gold, silver, bronze], "| others:", others);

// 3. title, year renamed to releaseYear, nested imdb, director with a default
const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } };
const {
  title,
  year: releaseYear,
  rating: { imdb },
  director = "Unknown",
} = movie;
log("3. title:", title, "| releaseYear:", releaseYear, "| imdb:", imdb, "| director:", director);

// 4. describePlace with destructured parameters and a default
function describePlace({ name, district, population = "unknown" }) {
  const people = typeof population === "number" ? population.toLocaleString("en-US") : population;
  return `${name} is in ${district} district. Population: ${people}.`;
}
log("4.", describePlace({ name: "Kimironko", district: "Gasabo" }));
log("4.", describePlace({ name: "Huye", district: "Huye", population: 381_900 }));

// 5. Object.entries + destructuring in a for...of
const scores = { math: 85, english: 92, science: 78 };
log("5. scores:");
for (const [subject, score] of Object.entries(scores)) {
  log(`   ${subject}: ${score}`);
}

// 6. Swap two variables with destructuring
let a = "left";
let b = "right";
[a, b] = [b, a];
log("6. after swap → a:", a, "| b:", b);

// =====================================================================
// PART 2: Spread and rest drills
// =====================================================================
log("");
log("===== PART 2: Spread and rest =====");

// 7. Merge two arrays and remove duplicates
const listA = [1, 2, 3, 4];
const listB = [3, 4, 5, 6];
const merged = [...new Set([...listA, ...listB])];
log("7. merged without duplicates:", merged);

// 8. Merge defaults and userPrefs so the user's preferences win
const defaults = { theme: "light", lang: "en", pageSize: 10 };
const userPrefs = { theme: "dark", lang: "rw" };
const settings = { ...defaults, ...userPrefs };
log("8. settings:", settings);

// 9. Remove password without using delete (rest in object destructuring)
const user = { name: "Aline", email: "aline@example.rw", password: "secret123" };
const { password: _removed, ...safeUser } = user;
log("9. safeUser:", safeUser, "| original still has password:", "password" in user);

// 10. Immutable task helpers, one line each
let tasks = [
  { id: 1, text: "Read the class notes", done: false },
  { id: 2, text: "Do the destructuring drills", done: true },
];
const originalTasks = tasks;

const addTask = (task) => (tasks = [...tasks, task]);
const removeTask = (id) => (tasks = tasks.filter((t) => t.id !== id));
const toggleTask = (id) => (tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
const renameTask = (id, text) => (tasks = tasks.map((t) => (t.id === id ? { ...t, text } : t)));

addTask({ id: 3, text: "Build the product grid", done: false });
log("10. after addTask(3):", tasks.map(({ id }) => id));
toggleTask(1);
log("10. after toggleTask(1):", tasks.find(({ id }) => id === 1));
renameTask(3, "Build the product grid with modules");
log("10. after renameTask(3):", tasks.find(({ id }) => id === 3));
removeTask(2);
log("10. after removeTask(2):", tasks.map(({ id }) => id));
log("10. original array unchanged:", originalTasks.length === 2 && originalTasks[0].done === false);

// 11. average(...nums) using rest parameters
const average = (...nums) =>
  nums.length === 0 ? 0 : nums.reduce((sum, n) => sum + n, 0) / nums.length;
log("11. average(4, 8, 15, 16, 23, 42):", average(4, 8, 15, 16, 23, 42));
log("11. average():", average());