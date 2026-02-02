// Cart page functionality

document.addEventListener("DOMContentLoaded", function() {
    // Load cart items
    loadCartItems();
    
    // Set up checkout button
    setupCheckoutButton();
    
    // Update cart badge
    updateCartBadge();
});

// Load cart items
function loadCartItems() {
    const cartContent = document.getElementById("cartContent");
    const emptyCart = document.getElementById("emptyCart");
    const orderSummary = document.getElementById("orderSummary");
    
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
    
    if (cart.length === 0) {
        // Show empty cart message
        cartContent.innerHTML = "";
        orderSummary.style.display = "none";
        emptyCart.style.display = "flex";
        return;
    }
    
    // Show cart content and order summary
    emptyCart.style.display = "none";
    orderSummary.style.display = "block";
    
    // Render cart items
    let cartHTML = "";
    
    cart.forEach((item, index) => {
        const product = getProductById(item.productId);
        if (!product) return;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image" style="background-image: url('${product.image}')"></div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${product.name}</h3>
                    <p class="cart-item-options">
                        ${item.size}, ${item.temperature}, ${item.sugarPercentage}% sugar, ${item.milk}
                    </p>
                    <p class="cart-item-price">${product.price}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="cart-quantity-btn decrease" data-index="${index}">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button class="cart-quantity-btn increase" data-index="${index}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="cart-item-remove" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartContent.innerHTML = cartHTML;
    
    // Set up quantity buttons
    setupQuantityButtons();
    
    // Set up remove buttons
    setupRemoveButtons();
    
    // Update order summary
    updateOrderSummary();
}

// Set up quantity buttons
function setupQuantityButtons() {
    // Decrease quantity
    document.querySelectorAll(".cart-quantity-btn.decrease").forEach(button => {
        button.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
            
            if (cart[index] && cart[index].quantity > 1) {
                cart[index].quantity--;
                localStorage.setItem("terasCoffeeCart", JSON.stringify(cart));
                loadCartItems();
                updateCartBadge();
            }
        });
    });
    
    // Increase quantity
    document.querySelectorAll(".cart-quantity-btn.increase").forEach(button => {
        button.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
            
            if (cart[index]) {
                cart[index].quantity++;
                localStorage.setItem("terasCoffeeCart", JSON.stringify(cart));
                loadCartItems();
                updateCartBadge();
            }
        });
    });
}

// Set up remove buttons
function setupRemoveButtons() {
    document.querySelectorAll(".cart-item-remove").forEach(button => {
        button.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
            
            if (cart[index]) {
                cart.splice(index, 1);
                localStorage.setItem("terasCoffeeCart", JSON.stringify(cart));
                loadCartItems();
                updateCartBadge();
            }
        });
    });
}

// Update order summary
function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("terasCoffeeCart")) || [];
    
    // Calculate subtotal
    const subtotal = cart.reduce((total, item) => {
        const product = getProductById(item.productId);
        return total + (product ? product.numericPrice * item.quantity : 0);
    }, 0);
    
    // Fixed delivery fee
    const deliveryFee = 2.0;
    
    // Calculate tax (10%)
    const tax = subtotal * 0.1;
    
    // Calculate total
    const total = subtotal + deliveryFee + tax;
    
    // Update summary values
    document.getElementById("subtotalValue").textContent = formatPrice(subtotal);
    document.getElementById("deliveryFeeValue").textContent = formatPrice(deliveryFee);
    document.getElementById("taxValue").textContent = formatPrice(tax);
    document.getElementById("totalValue").textContent = formatPrice(total);
}

// Set up checkout button
function setupCheckoutButton() {
    const checkoutBtn = document.getElementById("checkoutBtn");
    
    checkoutBtn.addEventListener("click", function() {
        // Generate random order number
        const orderNumber = Math.floor(Math.random() * 900000) + 100000;
        
        // Clear cart
        localStorage.setItem("terasCoffeeCart", "[]");
        
        // Show success message
        alert(`Order placed successfully! Your order number is #${orderNumber}`);
        
        // Redirect to home page
        window.location.href = "index.html";
    });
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