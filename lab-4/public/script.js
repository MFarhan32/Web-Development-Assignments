async function loadProducts() {
    const message = document.getElementById("message");
    const productList = document.getElementById("productList");

    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const products = await response.json();

        products.forEach(function (product) {
            const item = document.createElement("li");
            item.textContent = `${product.name} - Rs. ${product.price}`;
            productList.appendChild(item);
        });

        message.textContent = "";
    } catch (error) {
        message.textContent = "Products could not be loaded.";
        console.error(error);
    }
}

loadProducts();
