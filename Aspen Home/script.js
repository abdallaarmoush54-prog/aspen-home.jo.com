// ========== نظام السلة الموحد ==========
let cart = JSON.parse(localStorage.getItem('aspenCart')) || [];

function saveCart() {
    localStorage.setItem('aspenCart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartDisplay() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const countSpan = document.getElementById('count');
    if(countSpan) countSpan.innerText = count;
    
    const itemsContainer = document.getElementById("items");
    const totalSpan = document.getElementById("total");
    if(itemsContainer) {
        let total = 0, html = "";
        cart.forEach((item, i) => {
            total += item.price * (item.quantity || 1);
            html += `<li>${item.name} ${item.size ? `(${item.size})` : ''} x${item.quantity || 1} - ${(item.price * (item.quantity || 1)).toFixed(2)} دينار <button onclick="removeItem(${i})">❌</button></li>`;
        });
        itemsContainer.innerHTML = html;
        if(totalSpan) totalSpan.innerText = "المجموع: " + total.toFixed(2) + " دينار";
    }
}

function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
}

function addToCart(name, price, size = null, quantity = 1) {
    const existingItem = cart.find(item => item.name === name && item.size === size);
    if(existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + quantity;
    } else {
        cart.push({ name: name, price: price, size: size, quantity: quantity });
    }
    saveCart();
    alert(`✅ تمت إضافة ${name} إلى السلة`);
}