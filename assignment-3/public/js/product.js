let product = {
  id: Number(document.getElementById("productId").value),
  name: document.getElementById("productName").textContent,
  price: Number(document.getElementById("productPrice").value),
  image: document.getElementById("imageName").value
};

let quantity = 1;

function updatePrice() {
  document.getElementById("quantity").value = quantity;
  document.getElementById("totalPrice").textContent = formatPrice(product.price * quantity);
}

document.getElementById("plus").addEventListener("click", function () {
  quantity++;
  updatePrice();
});

document.getElementById("minus").addEventListener("click", function () {
  if (quantity > 1) {
    quantity--;
    updatePrice();
  }
});

document.getElementById("addButton").addEventListener("click", function () {
  let note = document.getElementById("instructionText").value.trim();
  addToCart(product, quantity, note);
});
