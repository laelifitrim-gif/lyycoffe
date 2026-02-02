// All Products page functionality

document.addEventListener("DOMContentLoaded", () => {
    // Initialize page
    initPage();

    // Load all products initially
    loadProducts("all");

    // Set up category tabs
    setupCategoryTabs();
});

// Load products by category
function loadProducts(category) {
    const productsContainer = document.getElementById("productsContainer");
    const noProducts = document.getElementById("noProducts");
    
    // Filter products by category
    let filteredProducts = coffeeProducts;
    if (category !== 'all') {
        filteredProducts = coffeeProducts.filter(product => product.category === category);
    }

    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = "";
        noProducts.style.display = "flex";
    } else {
        let html = '';
        filteredProducts.forEach(product => {
            html += `
                <a href="product.html?id=${product.id}" class="product-card">
                    <div class="product-image" style="background-image: url('${product.image}')"></div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                    </div>
                </a>
            `;
        });
        
        productsContainer.innerHTML = html;
        noProducts.style.display = "none";
    }
}

// Set up category tabs
function setupCategoryTabs() {
    const tabButtons = document.querySelectorAll(".tab-btn");

    tabButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove("active"));
            
            // Add active class to clicked button
            this.classList.add("active");
            
            // Load products for selected category
            const category = this.getAttribute("data-category");
            loadProducts(category);
        });
    });
}

// Update cart badge in navigation
function updateCartBadge() {
    const cartCount = getCartCount();
    const cartBadge = document.getElementById("cartBadge");

    if (cartBadge) {
        if (cartCount > 0) {
            cartBadge.textContent = cartCount;
            cartBadge.style.display = "flex";
        } else {
            cartBadge.style.display = "none";
        }
    }
}

// Get cart count - fallback implementation if utils.js doesn't provide it
function getCartCount() {
    // Try to use the function from utils.js first
    if (typeof window.getCartCount === 'function') {
        return window.getCartCount();
    }
    
    // Fallback implementation
    try {
        const cartJson = localStorage.getItem("terasCoffeeCart");
        const cart = cartJson ? JSON.parse(cartJson) : [];
        return cart.reduce((total, item) => total + item.quantity, 0);
    } catch (error) {
        console.error("Error getting cart count:", error);
        return 0;
    }
}

// Initialize page - fallback implementation if utils.js doesn't provide it
function initPage() {
    // Try to use the function from utils.js first
    if (typeof window.initPage === 'function') {
        window.initPage();
        return;
    }
    
    // Fallback implementation
    updateCartBadge();
    updateProfileNavItem();
}

// Update profile nav item based on authentication status
function updateProfileNavItem() {
    // Try to use the function from utils.js first
    if (typeof window.updateProfileNavItem === 'function') {
        window.updateProfileNavItem();
        return;
    }
    
    // Fallback implementation
    const profileNavItem = document.getElementById("profileNavItem");
    
    if (profileNavItem) {
        try {
            const userJson = localStorage.getItem("terasCoffeeUser");
            const isAuthenticated = !!userJson;
            
            if (isAuthenticated) {
                profileNavItem.href = "profile.html";
            } else {
                profileNavItem.href = "login.html";
            }
        } catch (error) {
            console.error("Error checking authentication:", error);
            profileNavItem.href = "login.html";
        }
    }
}