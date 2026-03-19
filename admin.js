function addProduct() {
    const product = {
        code: document.getElementById("code").value,
        category: document.getElementById("category").value,
        age: document.getElementById("age").value,
        price: document.getElementById("price").value,
        shipping: document.getElementById("shipping").value,
        img: document.getElementById("image").value,
        sold: document.getElementById("sold").checked
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(product);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added ✅");
}