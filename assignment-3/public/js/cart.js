let cart = [];

function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US") + ".00";
}

function loadCart() {
  let savedCart = sessionStorage.getItem("layersCart");

  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  updateCart();
}

function updateCart() {
  sessionStorage.setItem("layersCart", JSON.stringify(cart));

  let count = 0;
  for (let item of cart) {
    count += item.quantity;
  }

  document.getElementById("cartCount").textContent = count;

  if (document.getElementById("cartItems")) {
    showCart();
  }
}

function addToCart(product, quantity, note) {
  for (let item of cart) {
    if (item.id === product.id && item.note === note) {
      item.quantity += quantity;
      updateCart();
      return;
    }
  }

  cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: quantity,
    note: note
  });

  updateCart();
}

function changeQuantity(index, change) {
  if (cart[index].quantity + change >= 1) {
    cart[index].quantity += change;
    updateCart();
  }
}

function removeItem(index) {
  cart = cart.filter((item, i) => i !== index);
  updateCart();
}

function showCart() {
  let items = document.getElementById("cartItems");
  let form = document.getElementById("checkoutForm");
  let message = document.getElementById("emptyCart");

  if (cart.length === 0) {
    message.textContent = "Your cart is empty.";
    form.hidden = true;
  } else {
    message.textContent = "";
    form.hidden = false;
  }

  let rows = cart.map(function (item, index) {
    return `
      <div class="cart-row">
        <img id="image${index}" alt="" />
        <div class="item-info">
          <h3 id="name${index}"></h3>
          <p class="unit-price">${formatPrice(item.price)} each</p>
          <p class="note" id="note${index}"></p>
          <button class="remove" onclick="removeItem(${index})">Remove</button>
        </div>
        <div class="add-remove-div">
          <button class="button-add-remove" onclick="changeQuantity(${index}, -1)">-</button>
          <span class="item-count">${item.quantity}</span>
          <button class="button-add-remove" onclick="changeQuantity(${index}, 1)">+</button>
        </div>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>`;
  });

  items.innerHTML = rows.join("");


  cart.forEach(function (item, index) {
    document.getElementById("image" + index).src = "/images/" + item.image;
    document.getElementById("name" + index).textContent = item.name;
    document.getElementById("note" + index).textContent = item.note;
  });

  let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent = "Total: " + formatPrice(total);
}

window.addEventListener("pageshow", loadCart);
