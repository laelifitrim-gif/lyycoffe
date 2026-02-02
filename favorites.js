// Favorites page functionality

document.addEventListener("DOMContentLoaded", function() {
    // Load favorites
    loadFavorites();
    
    // Update cart badge
    updateCartBadge();
});

// Load favorites
function loadFavorites() {
    const favoritesContent = document.getElementById("favoritesContent");
    const emptyFavorites = document.getElementById("emptyFavorites");
    
    // Get favorites from localStorage
    const favorites = JSON.parse(localStorage.getItem("terasCoffeeFavorites")) || [];
    
    if (favorites.length === 0) {
        // Show empty favorites message
        favoritesContent.innerHTML = "";
        emptyFavorites.style.display = "flex";
        return;
    }
    
    // Show favorites content
    emptyFavorites.style.display = "none";
    
    // Render favorite products
    let favoritesHTML = '<div class="products-container">';
    
    favorites.forEach(productId => {
        const product = getProductById(productId);
        if (!product) return;
        
        favoritesHTML += `
            <a href="product.html?id=${product.id}" class="product-card">
                <div class="product-image" style="background-image: url('${product.image}')"></div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">${product.price}</p>
                </div>
            </a>
        `;
    });
    
    favoritesHTML += '</div>';
    favoritesContent.innerHTML = favoritesHTML;
}

// Update cart badge
function updateCartBadge() {
    const cartBadge = document.getElementById("cartBadge");
    
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount > 0) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = "flex";
    } else {
        cartBadge.style.display = "none";
    }
}