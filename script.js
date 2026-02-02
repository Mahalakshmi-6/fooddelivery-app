const foodData = [
    { id: 1, name: "Hyderabadi Biryani", price: 250, img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
    { id: 2, name: "Schezwan Fried Rice", price: 180, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 3, name: "Malabar Parotta", price: 60, img: "https://images.unsplash.com/photo-1589183412158-23b0dcfa0097?w=500" },
    { id: 4, name: "Butter Chicken", price: 320, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" }
];

let cart = [];

// Initialize App
window.onload = () => {
    loadFoodItems();
    showPage('home');
};

function loadFoodItems() {
    const grid = document.getElementById('food-items');
    grid.innerHTML = foodData.map(item => `
        <div class="card">
            <img src="${item.img}" alt="${item.name}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>⭐ 4.5 • 30 mins</p>
                <p>₹${item.price}</p>
                <button class="orange-btn" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active');
    if(pageId === 'cart') renderCart();
}

function addToCart(id) {
    const item = foodData.find(f => f.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    alert(item.name + " added!");
}

function renderCart() {
    const container = document.getElementById('cart-content');
    const footer = document.getElementById('cart-footer');
    if (cart.length === 0) {
        container.innerHTML = "<h3>Your cart is empty</h3>";
        footer.classList.add('hidden');
    } else {
        container.innerHTML = cart.map(item => `
            <div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #ddd">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
            </div>
        `).join('');
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        document.getElementById('cart-total').innerText = total;
        footer.classList.remove('hidden');
    }
}

function confirmPayment() {
    alert("Payment Successful! Your order is placed.");
    cart = [];
    document.getElementById('cart-count').innerText = "0";
    showPage('tracking');
}