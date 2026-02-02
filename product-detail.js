// Product detail page functionality

document.addEventListener("DOMContentLoaded", function() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"));
    
    if (!productId) {
        window.location.href = "index.html";
        return;
    }
    
    // Get product details
    const product = getProductById(productId);
    
    if (!product) {
        window.location.href = "index.html";
        return;
    }
    
    // Load product details
    loadProductDetails(product);
    
    // Set up quantity controls
    setupQuantityControls();
    
    // Set up option buttons
    setupOptionButtons();
    
    // Set up sugar slider
    setupSugarSlider();
    
    // Set up favorite button
    setupFavoriteButton(productId);
    
    // Set up add to cart button
    setupAddToCartButton(product);
    
    // Update cart badge
    updateCartBadge();
});

// Load product details
function loadProductDetails(product) {
    // Set product image
    const productImageContainer = document.getElementById("productImageContainer");
    productImageContainer.style.backgroundImage = `url('${product.image}')`;
    
    // Set product details
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productSubtitle").textContent = product.subtitle;
    document.getElementById("productDescription").textContent = product.description;
    document.getElementById("productPrice").textContent = product.price;
    
    // Update add to cart button text
    document.getElementById("addToCartBtn").textContent = `Add to Cart - ${product.price}`;
    
    // Set page title
    document.title = `${product.name} - Teras Coffee`;
}

// Set up quantity controls
function setupQuantityControls() {
    const decreaseBtn = document.getElementById("decreaseBtn");
    const increaseBtn = document.getElementById("increaseBtn");
    const quantityValue = document.getElementById("quantityValue");
    let quantity = 1;
    
    decreaseBtn.addEventListener("click", function() {
        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
        }
    });
    
    increaseBtn.addEventListener("click", function() {
        quantity++;
        quantityValue.textContent = quantity;
    });
}

// Set up option buttons
function setupOptionButtons() {
    // Size options
    const sizeOptions = document.querySelectorAll("#sizeOptions .option-btn");
    setupOptionGroup(sizeOptions);
    
    // Temperature options
    const tempOptions = document.querySelectorAll("#tempOptions .option-btn");
    setupOptionGroup(tempOptions);
    
    // Milk options
    const milkOptions = document.querySelectorAll("#milkOptions .option-btn");
    setupOptionGroup(milkOptions);
}

// Set up option group (for size, temperature, milk)
function setupOptionGroup(options) {
    options.forEach(option => {
        option.addEventListener("click", function() {
            // Remove active class from all options in this group
            options.forEach(opt => opt.classList.remove("active"));
            
            // Add active class to clicked option
            this.classList.add("active");
        });
    });
}

// Set up sugar slider
function setupSugarSlider() {
    const sugarSlider = document.getElementById("sugarSlider");
    const sugarValue = document.getElementById("sugarValue");
    
    sugarSlider.addEventListener("input", function() {
        sugarValue.textContent = this.value + "%";
    });
}

// Set up favorite button
function setupFavoriteButton(productId) {
    const favoriteBtn = document.getElementById("favoriteBtn");
    const favoriteIcon = favoriteBtn.querySelector("i");
    
    // Get favorites from localStorage
    const favorites = JSON.parse(localStorage.getItem("terasCoffeeFavorites")) || [];
    const isFavorite = favorites.includes(productId);
    
    // Set initial state
    if (isFavorite) {
        favoriteBtn.classList.add("active");
        favoriteIcon.classList.remove("far");
        favoriteIcon.classList.add("fas");
    } else {
        favoriteBtn.classList.remove("active");
        favoriteIcon.classList.remove("fas");
        favoriteIcon.classList.add("far");
    }
    
    favoriteBtn.addEventListener("click", function() {
        // Toggle favorite status
        const favorites = JSON.parse(localStorage.getItem("terasCoffeeFavorites")) || [];
        const index = favorites.indexOf(productId);
        
        if (index >= 0) {
            favorites.splice(index, 1);
            this.classList.remove("active");
            favoriteIcon.classList.remove("fas");
            favoriteIcon.classList.add("far");
        } else {
            favorites.push(productId);
            this.classList.add("active");
            favoriteIcon.classList.remove("far");
            favoriteIcon.classList.add("fas");
        }
        
        localStorage.setItem("terasCoffeeFavorites", JSON.stringify(favorites));
    });
}

// Set up add to cart button
function setupAddToCartButton(product) {
    const addToCartBtn = document.getElementById("addToCartBtn");
    
    addToCartBtn.addEventListener("click", function() {
        // Get selected options
        const quantity = parseInt(document.getElementById("quantityValue").textContent);
        const size = document.querySelector("#sizeOptions .option-btn.active").getAttribute("data-size");
        const temperature = document.querySelector("#tempOptions .option-btn.active").getAttribute("data-temp");
        const sugarPercentage = parseInt(document.getElementById("sugarSlider").value);
        const milk = document.querySelector("#milkOptions .option-btn.active").getAttribute("data-milk");
        
        // Create cart item
        const cartItem = {
            productId: product.id,
            quantity,
            size,
            temperature,
            sugarPercentage,
            milk
        };
        
        // Add to cart
        addToCart(cartItem);
        
        // Show toast notification
        showToast(`${quantity} ${product.name} added to your cart`);
        
        // Update cart badge
        updateCartBadge();
    });
}

// Add item to cart
function addToCart(item) {
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
    
    // Check if item already exists with same options
    const existingItemIndex = cart.findIndex(cartItem => 
        cartItem.productId === item.productId &&
        cartItem.size === item.size &&
        cartItem.temperature === item.temperature &&
        cartItem.sugarPercentage === item.sugarPercentage &&
        cartItem.milk === item.milk
    );
    
    if (existingItemIndex >= 0) {
        // Update existing item
        cart[existingItemIndex].quantity += item.quantity;
    } else {
        // Add new item
        cart.push(item);
    }
    
    // Save cart to localStorage
    localStorage.setItem("terasCoffeeCart", JSON.stringify(cart));
}

// Show toast notification
function showToast(message, duration = 3000) {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    
    toastMessage.textContent = message;
    toast.style.display = "block";
    
    setTimeout(() => {
        toast.style.display = "none";
    }, duration);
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