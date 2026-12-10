// Entry file: wires everything together.
import "./style.css";
import { output } from "./day3.js";
import { products } from "./data.js";
import { productCard } from "./templates.js";
import { pluralize } from "./utils/format.js";
import { setupTodoApp } from "./todo/todoApp.js";

// Parts 1 & 2: show the drills output on the page
document.querySelector("#drills-output").textContent = output.join("\n");

// Part 3: render the product cards into the Tailwind grid
document.querySelector("#product-grid").innerHTML = products.map(productCard).join("");

const inStock = products.filter(({ inStock }) => inStock).length;
document.querySelector("#product-summary").textContent =
  `Showing ${pluralize(products.length, "product")} · ${inStock} in stock`;

// Exercise 13: the refactored To-Do app
setupTodoApp();