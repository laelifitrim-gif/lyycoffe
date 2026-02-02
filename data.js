// This file contains all the data for the coffee shop app
// To update products, simply modify this array

const coffeeProducts = [
  {
    id: 1,
    name: "Cappuccino",
    subtitle: "with chocolate",
    description: "A classic cappuccino with a rich chocolate flavor, topped with creamy foam and cocoa powder.",
    price: "$4.99",
    numericPrice: 4.99,
    image: "images/cappuccino.jpg",
    // backgroundImage: "images\1.jpg"
    category: "cappuccino",
  },
  {
    id: 2,
    name: "Latte",
    subtitle: "with vanilla",
    description: "Smooth espresso with steamed milk and a light layer of foam, flavored with vanilla.",
    price: "$4.25",
    numericPrice: 4.25,
    image: "images/latte.jpg",
    category: "latte",
  },
  {
    id: 3,
    name: "Espresso",
    subtitle: "classic",
    description: "Strong concentrated coffee served in a small cup, perfect for a quick energy boost.",
    price: "$3.50",
    numericPrice: 3.5,
    image: "images/espresso.jpg",
    category: "espresso",
  },
  {
    id: 4,
    name: "Mocha",
    subtitle: "with chocolate",
    description: "Espresso with chocolate and steamed milk, topped with whipped cream.",
    price: "$5.00",
    numericPrice: 5.0,
    image: "images/mocha.jpg",
    category: "latte",
  },
  {
    id: 5,
    name: "Caramel Macchiato",
    subtitle: "with caramel",
    description: "Espresso with vanilla and caramel, topped with a caramel drizzle.",
    price: "$5.25",
    numericPrice: 5.25,
    image: "images/caramel-macchiato.jpg",
    category: "latte",
  },
  {
    id: 6,
    name: "Americano",
    subtitle: "classic",
    description: "Espresso diluted with hot water, resulting in a coffee similar to drip coffee.",
    price: "$3.75",
    numericPrice: 3.75,
    image: "images/americano.jpg",
    category: "espresso",
  },

  {
    id: 7, // Use a unique ID
    name: "New Coffee",
    subtitle: "with flavor",
    description: "Description of the new coffee.",
    price: "$X.XX",
    numericPrice: X.XX, // Numeric price for calculations
    image: "images/new-coffee.jpg", // Add image to images folder
    category: "category" // Use existing or create new category
}
]

// To add a new product, simply add a new object to the array above
// Example:
/*
{
    id: 7, // Make sure to use a unique ID
    name: "New Coffee",
    subtitle: "with flavor",
    description: "Description of the new coffee.",
    price: "$X.XX",
    numericPrice: X.XX, // Numeric price for calculations
    image: "images/new-coffee.jpg", // Add the image to the images folder
    category: "category" // Use one of the existing categories or create a new one
}
*/
