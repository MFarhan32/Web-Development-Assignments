// Product page: shows price x quantity next to the Add to Cart button
const qtyInput = document.getElementById("qty");
const totalPrice = document.getElementById("totalPrice");
const price = Number(totalPrice.dataset.price);

function showTotal() {
  const qty = Math.max(1, Number(qtyInput.value));
  const total = (price * qty).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  totalPrice.textContent = `Rs. ${total}`;
}

document.getElementById("minus").addEventListener("click", () => {
  qtyInput.stepDown();
  showTotal();
});

document.getElementById("plus").addEventListener("click", () => {
  qtyInput.stepUp();
  showTotal();
});

qtyInput.addEventListener("input", showTotal);
