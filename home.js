// Home page functionality

document.addEventListener("DOMContentLoaded", () => {
  // Initialize page
  initPage()

  // Load popular products
  loadPopularProducts()

  // Load all products
  loadProducts("all")

  // Set up search functionality
  setupSearch()

  // Set up category tabs
  setupCategoryTabs()
})

// Load popular products (first 4 products)
function loadPopularProducts() {
  const popularProductsContainer = document.getElementById("popularProducts")
  const popularProducts = coffeeProducts.slice(0, 4)

  popularProductsContainer.innerHTML = popularProducts.map((product) => createProductCardSmall(product)).join("")
}

// Load products by category
function loadProducts(category) {
  const productsContainer = document.getElementById("productsContainer")
  const filteredProducts = filterProductsByCategory(category)

  // Show only first 6 products on home page
  const displayProducts = filteredProducts.slice(0, 6)

  productsContainer.innerHTML = displayProducts.map((product) => createProductCard(product)).join("")
}

// Set up search functionality
function setupSearch() {
  const searchInput = document.getElementById("searchInput")
  const popularSection = document.getElementById("popularSection")
  const categoriesSection = document.getElementById("categoriesSection")
  const productsGrid = document.getElementById("productsGrid")
  const searchResults = document.getElementById("searchResults")
  const searchResultsContainer = document.getElementById("searchResultsContainer")

  searchInput.addEventListener("input", function () {
    const query = this.value.trim()

    if (query) {
      // Show search results, hide other sections
      popularSection.style.display = "none"
      categoriesSection.style.display = "none"
      productsGrid.style.display = "none"
      searchResults.style.display = "block"

      // Filter products by search query
      const results = searchProducts(query)

      if (results.length > 0) {
        searchResultsContainer.innerHTML = results.map((product) => createProductCard(product)).join("")
      } else {
        searchResultsContainer.innerHTML = `
                    <div class="empty-state">
                        <p>No coffee products found for "${query}"</p>
                    </div>
                `
      }
    } else {
      // Show normal sections, hide search results
      popularSection.style.display = "block"
      categoriesSection.style.display = "block"
      productsGrid.style.display = "block"
      searchResults.style.display = "none"
    }
  })
}

// Set up category tabs
function setupCategoryTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn")

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      tabButtons.forEach((btn) => btn.classList.remove("active"))

      // Add active class to clicked button
      this.classList.add("active")

      // Load products for selected category
      const category = this.getAttribute("data-category")
      loadProducts(category)
    })
  })
}
