const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];
/*Finner og hviser produkter som koster mindre enn 200*/
const productsUnder200 = products.filter(function (product) {
  return product.price < 200;
});
/* Hviser en liste over navnene til alle produktene */
const productNames = products.map(function (product) {
  return product.name;
});
/* Finner produkter som har kategori "electronics"*/
const electronicProducts = products.filter(function (product) {
  return product.category === "electronics";
});
/* Hviser navnet til produkter med kategori "electronics"*/
const electronicProductNames = electronicProducts.map(function (product) {
  return product.name;
});
/* Sjekker om noen av produktene koster mer enn 1000kr, gir enten true eller false. */
const hasProductOverOrEqual1000 = products.some(function (product) {
  return product.price >= 1000;
});
/* legger sammen prisene til alle produktene*/
const totalCost = products.reduce(function (sum, product) {
  return sum + product.price;
}, 0);

console.log(productsUnder200);
console.log(productNames);
console.log(electronicProductNames);
console.log(hasProductOverOrEqual1000);
console.log(totalCost);
