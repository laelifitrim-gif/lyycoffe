// Login page functionality
console.log("Login.js loaded");

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM loaded in login page");
    
    // Check if already logged in
    const user = getUser();
    if (user) {
        console.log("User already logged in, redirecting to profile page");
        window.location.href = "profile.html";
        return;
    }
    
    // Set up login form
    const loginForm = document.getElementById("loginForm");
    const errorMessage = document.getElementById("errorMessage");
    
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            console.log("Login form submitted");
            
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            
            // Simple validation
            if (!email || !password) {
                showError("Please enter both email and password");
                return;
            }
            
            // In a real app, you would validate credentials with a server
            // For demo purposes, accept any credentials
            
            // Create mock user
            const user = {
                name: "Coffee Lover",
                email: email
            };
            
            // Save user to localStorage
            localStorage.setItem("terasCoffeeUser", JSON.stringify(user));
            
            // Redirect to profile page
            window.location.href = "profile.html";
        });
    }
    
    // Helper function to show error message
    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = "block";
        }
    }
    
    // Helper function to get user from localStorage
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
});