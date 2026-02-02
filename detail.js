// Debug information
console.log("Loading product-detail.js");

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM loaded in product detail page");
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"));
    console.log("Product ID from URL:", productId);
    
    if (!productId) {
        console.error("No product ID found in URL");
        window.location.href = "index.html";
        return;
    }
    
    // Get product details
    const product = getProductById(productId);
    console.log("Product details:", product);
    
    if (!product) {
        console.error("Product not found");
        window.location.href = "index.html";
        return;
    }
    
    // Rest of your code...
});