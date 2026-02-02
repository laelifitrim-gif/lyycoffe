// Utility functions used across multiple pages

// Local Storage Keys
const CART_STORAGE_KEY = "terasCoffeeCart"
const FAVORITES_STORAGE_KEY = "terasCoffeeFavorites"
const USER_STORAGE_KEY = "terasCoffeeUser"

// Get cart from local storage
function getCart() {
  const cartJson = localStorage.getItem(CART_STORAGE_KEY)
  return cartJson ? JSON.parse(cartJson) : []
}

// Save cart to local storage
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  updateCartBadge()
}

// Add item to cart
function addToCart(item) {
  const cart = getCart()

  // Check if item already exists with same options
  const existingItemIndex = cart.findIndex(
    (cartItem) =>
      cartItem.productId === item.productId &&
      cartItem.size === item.size &&
      cartItem.temperature === item.temperature &&
      cartItem.sugarPercentage === item.sugarPercentage &&
      cartItem.milk === item.milk,
  )

  if (existingItemIndex >= 0) {
    // Update existing item
    cart[existingItemIndex].quantity += item.quantity
  } else {
    // Add new item
    cart.push(item)
  }

  saveCart(cart)
  return cart
}

// Remove item from cart
function removeFromCart(productId) {
  const cart = getCart()
  const updatedCart = cart.filter((item) => item.productId !== productId)
  saveCart(updatedCart)
  return updatedCart
}

// Update item quantity in cart
function updateCartItemQuantity(productId, quantity) {
  const cart = getCart()
  const updatedCart = cart.map((item) => {
    if (item.productId === productId) {
      return { ...item, quantity }
    }
    return item
  })
  saveCart(updatedCart)
  return updatedCart
}

// Clear cart
function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY)
  updateCartBadge()
}

// Get cart count
function getCartCount() {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}

// Update cart badge in navigation
function updateCartBadge() {
  const cartCount = getCartCount()
  const cartBadge = document.getElementById("cartBadge")

  if (cartBadge) {
    if (cartCount > 0) {
      cartBadge.textContent = cartCount
      cartBadge.style.display = "flex"
    } else {
      cartBadge.style.display = "none"
    }
  }
}

// Get favorites from local storage
function getFavorites() {
  const favoritesJson = localStorage.getItem(FAVORITES_STORAGE_KEY)
  return favoritesJson ? JSON.parse(favoritesJson) : []
}

// Save favorites to local storage
function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
}

// Toggle favorite status
function toggleFavorite(productId) {
  const favorites = getFavorites()
  const index = favorites.indexOf(productId)

  if (index >= 0) {
    favorites.splice(index, 1)
  } else {
    favorites.push(productId)
  }

  saveFavorites(favorites)
  return favorites
}

// Check if product is favorite
function isFavorite(productId) {
  const favorites = getFavorites()
  return favorites.includes(productId)
}

// Get user from local storage
function getUser() {
  const userJson = localStorage.getItem(USER_STORAGE_KEY)
  return userJson ? JSON.parse(userJson) : null
}

// Save user to local storage
function saveUser(user) {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

// Login user
function loginUser(email, password) {
  // In a real app, you would validate with a server
  // For demo purposes, we'll create a mock user
  const user = {
    id: "user-1",
    name: "Coffee Lover",
    email: email,
  }

  saveUser(user)
  return user
}

// Register user
function registerUser(name, email, password) {
  // In a real app, you would register with a server
  // For demo purposes, we'll create a mock user
  const user = {
    id: "user-" + Date.now(),
    name: name,
    email: email,
  }

  saveUser(user)
  return user
}

// Logout user
function logoutUser() {
  localStorage.removeItem(USER_STORAGE_KEY)
}

// Check if user is authenticated
function isAuthenticated() {
  return !!getUser()
}

// Format price for display
function formatPrice(price) {
  return "$" + price.toFixed(2)
}

// Show toast notification
function showToast(message, duration = 3000) {
  const toast = document.getElementById("toast")
  const toastMessage = document.getElementById("toastMessage")

  if (toast && toastMessage) {
    toastMessage.textContent = message
    toast.style.display = "block"

    setTimeout(() => {
      toast.style.display = "none"
    }, duration)
  }
}

// Initialize page - call this at the start of each page
function initPage() {
  updateCartBadge()
  updateProfileNavItem()
}

// Update profile nav item based on authentication status
function updateProfileNavItem() {
  const profileNavItem = document.getElementById("profileNavItem")

  if (profileNavItem) {
    if (isAuthenticated()) {
      profileNavItem.href = "profile.html"
    } else {
      profileNavItem.href = "login.html"
    }
  }
}

// Get product by ID
function getProductById(productId) {
  return coffeeProducts.find((product) => product.id === productId)
}

// Filter products by category
function filterProductsByCategory(category) {
  if (category === "all") {
    return coffeeProducts
  }
  return coffeeProducts.filter((product) => product.category === category)
}

// Search products
function searchProducts(query) {
  if (!query) return coffeeProducts

  const lowerQuery = query.toLowerCase()
  return coffeeProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) || product.description.toLowerCase().includes(lowerQuery),
  )
}

// Create product card HTML
function createProductCard(product) {
  return `
        <a href="product.html?id=${product.id}" class="product-card">
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
            </div>
        </a>
    `
}

// Create product card small HTML (for horizontal scroll)
function createProductCardSmall(product) {
  return `
        <a href="product.html?id=${product.id}" class="product-card-small">
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
            </div>
        </a>
    `
}

// Get URL parameter
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(name)
}
