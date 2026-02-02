// Main JavaScript for the home page

document.addEventListener("DOMContentLoaded", function() {
    // Set up search functionality
    setupSearch();
    
    // Set up category tabs
    setupCategoryTabs();
    
    // Set up "See All" button
    setupSeeAllButton();
    
    // Initialize cart badge
    updateCartBadge();
});

// Set up search functionality
function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    const popularSection = document.getElementById("popularSection");
    const categoriesSection = document.getElementById("categoriesSection");
    const productsGrid = document.getElementById("productsGrid");
    const searchResults = document.getElementById("searchResults");
    const searchResultsContainer = document.getElementById("searchResultsContainer");
    
    // Get all products from the page
    const allProducts = Array.from(document.querySelectorAll(".product-card"));

    searchInput.addEventListener("input", function() {
        const query = this.value.trim().toLowerCase();

        if (query) {
            // Show search results, hide other sections
            popularSection.style.display = "none";
            categoriesSection.style.display = "none";
            productsGrid.style.display = "none";
            searchResults.style.display = "block";

            // Filter products by search query
            const filteredProducts = allProducts.filter(product => {
                const productName = product.querySelector(".product-name").textContent.toLowerCase();
                return productName.includes(query);
            });

            if (filteredProducts.length > 0) {
                // Clone the filtered products and add them to search results
                searchResultsContainer.innerHTML = "";
                filteredProducts.forEach(product => {
                    searchResultsContainer.appendChild(product.cloneNode(true));
                });
            } else {
                searchResultsContainer.innerHTML = `
                    <div class="empty-state">
                        <p>No coffee products found for "${query}"</p>
                    </div>
                `;
            }
        } else {
            // Show normal sections, hide search results
            popularSection.style.display = "block";
            categoriesSection.style.display = "block";
            productsGrid.style.display = "block";
            searchResults.style.display = "none";
        }
    });
}

// Set up category tabs
function setupCategoryTabs() {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const allProducts = document.querySelectorAll(".product-card");
    
    tabButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove("active"));
            
            // Add active class to clicked button
            this.classList.add("active");
            
            // Get selected category
            const category = this.getAttribute("data-category");
            
            // Filter products
            allProducts.forEach(product => {
                if (category === "all" || product.getAttribute("data-category") === category) {
                    product.style.display = "block";
                } else {
                    product.style.display = "none";
                }
            });
        });
    });
}

// Set up "See All" button
function setupSeeAllButton() {
    const seeAllBtn = document.getElementById("seeAllBtn");
    if (seeAllBtn) {
        seeAllBtn.addEventListener("click", function(e) {
            e.preventDefault();
            
            // Scroll to products section
            document.getElementById("productsGrid").scrollIntoView({ behavior: "smooth" });
            
            // Reset category filter to "All"
            const allTabBtn = document.querySelector('.tab-btn[data-category="all"]');
            if (allTabBtn) {
                allTabBtn.click();
            }
        });
    }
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