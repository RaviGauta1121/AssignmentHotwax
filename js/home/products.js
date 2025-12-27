import { checkAuth, getCurrentUser, logout, addToCart, getCartCount } from '../utils/storage.js';
import { fetchProducts, fetchCategories } from '../utils/api.js';
import { showLoader, hideLoader, showToast } from '../components/loader.js';

checkAuth();

let allProducts = [];
let filteredProducts = [];

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cartCount = document.getElementById('cartCount');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

const updateCartCount = () => {
    cartCount.textContent = getCartCount();
};

const renderProducts = (products) => {
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found matching your criteria</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            <div class="product-info">
                <span class="category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-primary btn-add-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
};

const handleAddToCart = (e) => {
    const productId = parseInt(e.target.dataset.id);
    const product = allProducts.find(p => p.id === productId);
    
    if (product) {
        addToCart(product);
        updateCartCount();
        showToast(`${product.title.substring(0, 30)}... added to cart!`, 'success');
        
        e.target.textContent = '✓ Added';
        e.target.disabled = true;
        setTimeout(() => {
            e.target.textContent = 'Add to Cart';
            e.target.disabled = false;
        }, 1500);
    }
};

const filterProducts = () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                             product.category.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    renderProducts(filteredProducts);
};

const loadCategories = async () => {
    try {
        const categories = await fetchCategories();
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            categoryFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
};

const init = async () => {
    const user = getCurrentUser();
    userName.textContent = `Hello, ${user.name}`;
    
    showLoader();
    
    try {
        allProducts = await fetchProducts();
        filteredProducts = allProducts;
        await loadCategories();
        renderProducts(filteredProducts);
        updateCartCount();
    } catch (error) {
        productsGrid.innerHTML = '<p class="error-message">⚠️ Failed to load products. Please refresh the page.</p>';
        showToast('Failed to load products', 'error');
    } finally {
        hideLoader();
    }
};

// Debounce search for better performance
let searchTimeout;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(filterProducts, 300);
});

categoryFilter.addEventListener('change', filterProducts);
logoutBtn.addEventListener('click', logout);

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
