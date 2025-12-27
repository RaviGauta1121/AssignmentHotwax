import { checkAuth, getCart, removeFromCart, updateCartQuantity, logout } from '../utils/storage.js';

checkAuth();

const cartItems = document.getElementById('cartItems');
const subtotalElement = document.getElementById('subtotal');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const logoutBtn = document.getElementById('logoutBtn');

const calculateTotals = (cart) => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    return { subtotal, tax, total };
};

const updateSummary = (cart) => {
    const { subtotal, tax, total } = calculateTotals(cart);
    
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
};

const renderCart = () => {
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. <a href="home.html">Continue shopping</a></p>';
        updateSummary([]);
        return;
    }

    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="item-details">
                <h3>${item.title}</h3>
                <p class="item-category">${item.category}</p>
                <p class="item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="item-actions">
                <div class="quantity-controls">
                    <button class="btn-quantity" data-id="${item.id}" data-action="decrease">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="btn-quantity" data-id="${item.id}" data-action="increase">+</button>
                </div>
                <p class="item-total">$${(item.price * item.quantity).toFixed(2)}</p>
                <button class="btn btn-remove" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    document.querySelectorAll('.btn-quantity').forEach(btn => {
        btn.addEventListener('click', handleQuantityChange);
    });

    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', handleRemove);
    });

    updateSummary(cart);
};

const handleQuantityChange = (e) => {
    const productId = parseInt(e.target.dataset.id);
    const action = e.target.dataset.action;
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
        updateCartQuantity(productId, newQuantity);
        renderCart();
    }
};

const handleRemove = (e) => {
    const productId = parseInt(e.target.dataset.id);
    if (confirm('Are you sure you want to remove this item?')) {
        removeFromCart(productId);
        renderCart();
    }
};

logoutBtn.addEventListener('click', logout);

renderCart();
