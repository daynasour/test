// ====== Product List (Easy to Edit) ======
const products = [
    { id: 1, name: "Modern Necklace", price: 49, image: "https://via.placeholder.com/300" },
    { id: 2, name: "Classic Bracelet", price: 39, image: "https://via.placeholder.com/300" },
    { id: 3, name: "Minimal Ring", price: 29, image: "https://via.placeholder.com/300" }
];

// ===== Cart Storage =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== Utility =====
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("#cart-count, #cart-count-2").forEach(el => {
        if (el) el.textContent = count;
    });
}

// ===== Render Products on Home =====
function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    products.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}">
            <h4>${prod.name}</h4>
            <p>$${prod.price}</p>
            <button onclick="addToCart(${prod.id})">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

// ===== Add to Cart =====
function addToCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ===== Cart Page Render =====
function renderCart() {
    const container = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");
    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach(entry => {
        const prod = products.find(p => p.id === entry.id);
        if (!prod) return;

        const lineTotal = prod.price * entry.qty;
        total += lineTotal;

        const itemEl = document.createElement("div");
        itemEl.className = "cart-item";
        itemEl.innerHTML = `
            <span>${prod.name} x ${entry.qty}</span>
            <span>$${lineTotal.toFixed(2)}</span>
            <button onclick="removeFromCart(${entry.id})">Remove</button>
        `;
        container.appendChild(itemEl);
    });

    summary.innerHTML = `
        <div class="cart-summary">
            <strong>Total:</strong> $${total.toFixed(2)}
        </div>
    `;
    updateCartCount();
}

// ===== Remove from Cart =====
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();
    updateCartCount();
});
