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

// console.log(products[1].name);
// console.log(products.length);
// console.log(products[products.length - 1].price);



products.push(
  {
    name: "Garlic",
    price: 45000,
    inStock: true,
    category: "vegetables"

  })

// console.log(products[1].name);
// console.log(products.length);
// console.log(products[products.length - 1].price);


const removedProduct = products.pop()

// console.log("removedProduct:", removedProduct.name)
// console.log(products[1].name);
// console.log(products.length);
// console.log(products[products.length - 1].price);

const firstProduct = products.shift();
// console.log(firstProduct.name);
// console.log(products[0].name);

const unshiftedLength = products.unshift(firstProduct)
// console.log(unshiftedLength);


for (const product of products) {
  // console.log(product.name);
}


products.forEach((product) => {
  // console.log(product.name)
})

const productNames = products.map((product) => {
  return (product.name)
})

// console.log(productNames)

const inStockProducts = products.filter((product) => {
  return (product.inStock == true)
})

console.log(inStockProducts)