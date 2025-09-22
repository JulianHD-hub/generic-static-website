// Optional JavaScript goes here
console.log("Static site loaded!");

// Mobile nav toggle
(function () {
  const toggle = document.getElementById("nav-toggle");
  const header = document.querySelector("header");
  if (toggle && header) {
    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
})();

// Simple client-side sorting for the product grid
(function () {
  const select = document.getElementById("sort");
  const grid = document.getElementById("products");
  if (!select || !grid) return;

  function sortCards(mode) {
    const cards = Array.from(grid.querySelectorAll(".card"));
    let sorted = cards.slice();

    if (mode === "price-asc") {
      sorted.sort((a, b) => (+a.dataset.price || 0) - (+b.dataset.price || 0));
    } else if (mode === "price-desc") {
      sorted.sort((a, b) => (+b.dataset.price || 0) - (+a.dataset.price || 0));
    } else if (mode === "rating") {
      sorted.sort((a, b) => (+b.dataset.rating || 0) - (+a.dataset.rating || 0));
    } else {
      // featured: leave as-is
      sorted = cards;
    }

    // Re-append in new order
    sorted.forEach(card => grid.appendChild(card));
  }

  select.addEventListener("change", () => sortCards(select.value));
})();