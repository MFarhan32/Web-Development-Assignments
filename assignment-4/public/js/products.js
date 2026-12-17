async function loadProducts() {
  let message = document.getElementById("menuMessage");

  try {
    let response = await fetch("/api/products");

    if (!response.ok) {
      message.textContent = "Products not found.";
      return;
    }

    let products = await response.json();

    showProducts(products.filter(product => product.category === "cakes"), "cakesGrid");
    showProducts(products.filter(product => product.category === "sundaes"), "sundaesGrid");
    showProducts(products.filter(product => product.category === "cookies"), "cookiesGrid");

    message.textContent = "";
  } catch (error) {
    message.textContent = "Please refresh the page to load products.";
  }
}

function showProducts(products, gridId) {
  let grid = document.getElementById(gridId);
  let html = "";

  products.forEach(function (product) {
    html += `
      <div class="product">
        <a href="/product/${product.id}">
          <img class="product-img" src="/images/${product.image}" alt="${product.name}" />
          <h2 class="product-h2">${product.name}</h2>
          <p class="product-p">${product.description}</p>
          <h3 class="product-h3">${formatPrice(product.price)}</h3>
        </a>
        <button class="product-btn" id="add${product.id}">Add to Cart</button>
      </div>`;
  });

  grid.innerHTML = html;

  products.forEach(function (product) {
    let button = document.getElementById("add" + product.id);

    button.addEventListener("click", function () {
      addToCart(product, 1, "");
    });
  });
}

loadProducts();
