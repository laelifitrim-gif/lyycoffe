// Checkout success page functionality

document.addEventListener("DOMContentLoaded", () => {
  // Initialize page
  initPage()

  // Get order number from URL
  const getUrlParameter = (key) => {
    const urlParams = new URLSearchParams(window.location.search)
    return urlParams.get(key)
  }
  const orderNumber = getUrlParameter("orderNumber") || "315365"

  // Set order number
  document.getElementById("orderNumber").textContent = "#" + orderNumber

  // Clear cart
  const clearCart = () => {
    localStorage.removeItem("cart")
  }
  clearCart()
})

function initPage() {
  //Initialization logic here
}
