// Profile page functionality
console.log("Profile.js loaded");

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM loaded in profile page");
    
    // Check if user is logged in
    const user = getUser();
    if (!user) {
        // Redirect to login if not logged in
        console.log("User not logged in, redirecting to login page");
        window.location.href = "login.html";
        return;
    }
    
    // Display user information
    displayUserInfo(user);
    
    // Set up dark mode toggle
    setupDarkModeToggle();
    
    // Set up logout button
    setupLogoutButton();
    
    // Update cart badge
    updateCartBadge();
});

// Display user information
function displayUserInfo(user) {
    console.log("Displaying user info:", user);
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    
    if (profileName && profileEmail) {
        profileName.textContent = user.name || "Coffee Lover";
        profileEmail.textContent = user.email || "user@example.com";
    }
}

// Set up dark mode toggle
function setupDarkModeToggle() {
    const darkModeToggle = document.getElementById("darkModeToggle");
    if (!darkModeToggle) {
        console.log("Dark mode toggle not found");
        return;
    }
    
    // Check if dark mode is enabled
    const isDarkMode = localStorage.getItem("terasCoffeeDarkMode") === "true";
    
    // Set initial state
    darkModeToggle.checked = isDarkMode;
    
    // Apply dark mode if enabled
    if (isDarkMode) {
        document.body.classList.add("dark-mode");
    }
    
    // Toggle dark mode
    darkModeToggle.addEventListener("change", function() {
        if (this.checked) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("terasCoffeeDarkMode", "true");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("terasCoffeeDarkMode", "false");
        }
    });
}

// Set up logout button
function setupLogoutButton() {
    const logoutBtn = document.getElementById("logoutBtn");
    if (!logoutBtn) {
        console.log("Logout button not found");
        return;
    }
    
    logoutBtn.addEventListener("click", function() {
        console.log("Logout button clicked");
        // Clear user data
        localStorage.removeItem("terasCoffeeUser");
        
        // Redirect to home page
        window.location.href = "index.html";
    });
}

// Mock functions if they don't exist in utils.js
// You can remove these if they're already defined in utils.js
function getUser() {
    const userJson = localStorage.getItem("terasCoffeeUser");
    if (!userJson) {
        return null;
    }
    try {
        return JSON.parse(userJson);
    } catch (e) {
        console.error("Error parsing user data:", e);
        return null;
    }
}

function updateCartBadge() {
    const cartBadge = document.getElementById("cartBadge");
    if (!cartBadge) return;
    
    // Get cart from localStorage
    const cartJson = localStorage.getItem("terasCoffeeCart");
    if (!cartJson) {
        cartBadge.style.display = "none";
        return;
    }
    
    try {
        const cart = JSON.parse(cartJson);
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        
        if (cartCount > 0) {
            cartBadge.textContent = cartCount;
            cartBadge.style.display = "flex";
        } else {
            cartBadge.style.display = "none";
        }
    } catch (e) {
        console.error("Error parsing cart data:", e);
        cartBadge.style.display = "none";
    }
}