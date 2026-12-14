let form = document.getElementById("checkoutForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let address = document.getElementById("address").value.trim();

  let emailRegex = /^[\w.+-]+@[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-zA-Z]{2,}$/;
  let phoneRegex = /^(03|\+923)[0-9]{2}[ -]?[0-9]{7}$/;

  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("addressError").textContent = "";

  if (!/^[A-Za-z][A-Za-z .'-]+$/.test(name)) {
    document.getElementById("nameError").textContent = "Enter your name in English letters.";
    valid = false;
  }

  if (!emailRegex.test(email) || email.includes("..") || email.startsWith(".") || email.includes(".@")) {
    document.getElementById("emailError").textContent = "Enter a valid email like ali@example.com.";
    valid = false;
  }

  if (!phoneRegex.test(phone)) {
    document.getElementById("phoneError").textContent = "Use 03001234567 or +923001234567.";
    valid = false;
  }

  if (address.length < 5) {
    document.getElementById("addressError").textContent = "Enter an address of at least 5 characters.";
    valid = false;
  }

  if (valid && cart.length > 0) {
    form.reset();
    cart = [];
    updateCart();
    document.getElementById("emptyCart").textContent = "Thank you! Your demo order is complete.";
  }
});
