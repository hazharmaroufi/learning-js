const products = [
  {
    name: "Banana",
    price: 50000,
    inStock: true,
    category: "Fruits"
  },
  {
    name: "Pineapple",
    price: 90000,
    inStock: false,
    category: "Fruits"
  },
  {
    name: "Apple",
    price: 30000,
    inStock: true,
    category: "Fruits"
  },
  {
    name: "Carrot",
    price: 20000,
    inStock: true,
    category: "Vegetables"
  },
]
products.push(
  {
    name: "Garlic",
    price: 45000,
    inStock: true,
    category: "vegetables"

  })

console.log(products[1].name);
console.log(products.length);
console.log(products[products.length - 1].price);

