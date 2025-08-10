// data/products.js
module.exports = [
  {
    id: "iphone-14-128",
    title: "iPhone 14 128GB",
    price: 799,
    currency: "€",
    image: "/img/iphone14.jpg",
    rating: 4.6,
    specs: { ram: "6GB", storage: "128GB", color: "Blue", screen: '6.1"' },
    category: "apple",
    inStock: true
  },
  {
    id: "galaxy-s23-256",
    title: "Samsung Galaxy S23 256GB",
    price: 899,
    currency: "€",
    image: "/img/galaxy-s23.jpg",
    rating: 4.7,
    specs: { ram: "8GB", storage: "256GB", color: "Black", screen: '6.1"' },
    category: "samsung",
    inStock: true
  },
  {
    id: "pixel-7a-128",
    title: "Google Pixel 7a 128GB",
    price: 499,
    currency: "€",
    image: "/img/pixel7a.jpg",
    rating: 4.5,
    specs: { ram: "8GB", storage: "128GB", color: "Sea", screen: '6.1"' },
    category: "google",
    inStock: false
  }
];
