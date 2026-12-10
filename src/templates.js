// Part 3, exercise 12: productCard built with a template literal
// and destructured parameters.
//
// Using innerHTML with a template literal is safe here because the products
// come from our own data.js file. Text typed by a user (like the to-do tasks)
// is built with textContent instead. See src/todo/todoApp.js.
import { formatPrice } from "./utils/format.js";

export function productCard({ name, category, price, image, inStock = true }) {
  return `
    <article class="flex flex-col rounded-xl border bg-white p-4 shadow-sm">
      <div class="flex aspect-square items-center justify-center rounded-lg bg-slate-100 text-7xl" role="img" aria-label="${name}">
        ${image}
      </div>
      <p class="mt-3 text-xs uppercase tracking-wide text-slate-500">${category}</p>
      <h3 class="font-semibold">${name}</h3>
      <p class="text-slate-600">${formatPrice(price)}</p>
      ${
        inStock
          ? `<button class="mt-auto w-full rounded bg-emerald-600 py-2 text-white hover:bg-emerald-700">Add to cart</button>`
          : `<p class="mt-auto pt-2 text-sm font-medium text-red-600">Out of stock</p>`
      }
    </article>
  `;
}