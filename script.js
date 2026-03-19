const phoneNumber = "947XXXXXXXX";

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function renderProducts() {
    const products = getProducts();
    const grid = document.getElementById("productGrid");

    grid.innerHTML = "";

    products.forEach(p => {

        const msg = `Hello, I want to order Product Code: ${p.code}`;
        const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;

        const card = document.createElement("div");
        card.className = "card " + (p.sold ? "sold" : "");

        card.innerHTML = `
            ${p.sold ? '<div class="sold-label">SOLD OUT</div>' : ''}
            <img src="${p.img}">
            <h3>Code: ${p.code}</h3>
            <p>${p.price}</p>
            <p>Shipping: ${p.shipping}</p>

            <button class="btn ${p.sold ? 'sold-btn' : 'available'}">
                ${p.sold ? 'Sold Out' : 'Available'}
            </button>

            <a href="${link}" target="_blank">
                <button class="btn whatsapp">WhatsApp Order</button>
            </a>
        `;

        grid.appendChild(card);
    });
}

renderProducts();