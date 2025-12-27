
export const createNavbar = (currentPage = 'home') => {
    return `
        <nav class="navbar">
            <div class="nav-container">
                <h2 class="logo">ShopHub</h2>
                <div class="nav-menu">
                    <span class="user-name" id="userName"></span>
                    ${currentPage === 'home' ? `
                        <a href="cart.html" class="cart-link">
                            Cart <span class="cart-count" id="cartCount">0</span>
                        </a>
                    ` : `
                        <a href="home.html" class="btn btn-secondary">Continue Shopping</a>
                    `}
                    <button class="btn btn-logout" id="logoutBtn">Logout</button>
                </div>
            </div>
        </nav>
    `;
};

export const initNavbar = (userName, cartCount = 0) => {
    const userNameElement = document.getElementById('userName');
    const cartCountElement = document.getElementById('cartCount');
    
    if (userNameElement) {
        userNameElement.textContent = `Hello, ${userName}`;
    }
    
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
};
