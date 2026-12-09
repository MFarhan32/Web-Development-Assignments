
if (document.getElementById("quantity")) {
    let quantity = 1;
    const display = document.getElementById("quantity");

    document.getElementById("plus").addEventListener("click", function () {
        quantity++;
        display.textContent = quantity;
    });

    document.getElementById("minus").addEventListener("click", function () {
        if (quantity > 1) {
            quantity--;
            display.textContent = quantity;
        }
    });
}

if (document.getElementById("search")) {
    const search = document.getElementById("search");
    const products = document.querySelectorAll("#productList li");
    const message = document.getElementById("message");

    search.addEventListener("input", function () {
        const query = search.value.trim().toLowerCase();
        let found = false;

        products.forEach(function (product) {
            const name = product.textContent.toLowerCase();
            const matches = name.includes(query);
            product.hidden = !matches;
            if (matches) {
                found = true;
            }
        });

        message.hidden = found;
    });
}

if (document.getElementById("email")) {
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    email.addEventListener("input", function () {
       
        if (emailPattern.test(email.value)) {
            message.textContent = "Valid email address";
            message.style.color = "green";
        } else {
            message.textContent = "Invalid email address";
            message.style.color = "red";
        }
    });
}
