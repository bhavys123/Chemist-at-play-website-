// my-chemist-app/data/products.js
const products = [
  {
    id: 1,
    name: "Acne Control Serum",
    price: 499,
    image: "/images/pro_1-removebg-preview.png", // Matches your screenshot
    description: "Effectively targets acne and blemishes.",
    rating: 4.5,
    reviews: 120,
    badge: "Best Seller",
  },
  // { // REMOVED product with id: 2 because the image file is missing
  //   id: 2,
  //   name: "Hyaluronic Acid Moisturizer",
  //   price: 649,
  //   image: "/images/pro_2-removebg-preview.png",
  //   description: "Deeply hydrates for supple skin.",
  //   rating: 4.7,
  //   reviews: 250,
  //   badge: null,
  // },
  {
    id: 3,
    name: "Vitamin C Brightening Serum",
    price: 599,
    image: "/images/pro_3-removebg-preview.png", // Matches your screenshot
    description: "Brightens and evens skin tone.",
    rating: 4.6,
    reviews: 180,
    badge: "New Launch",
  },
  {
    id: 4,
    name: "Ceramide Repair Cream",
    price: 799,
    image: "/images/pro_4-removebg-preview.png", // Matches your screenshot
    description: "Restores and strengthens skin barrier.",
    rating: 4.8,
    reviews: 300,
    badge: "Best Seller",
  },
  {
    id: 5,
    name: "Niacinamide Pore Minimizer",
    price: 529,
    image: "/images/pro5-removebg-preview.png", // Matches your screenshot
    description: "Reduces pore appearance and sebum.",
    rating: 4.3,
    reviews: 95,
    badge: null,
  },
  {
    id: 6,
    name: "Retinol Anti-Aging Cream",
    price: 899,
    image: "/images/pro6-removebg-preview.png", // Matches your screenshot
    description: "Visibly reduces fine lines and wrinkles.",
    rating: 4.7,
    reviews: 210,
    badge: null,
  },
  {
    id: 7,
    name: "AHA/BHA Exfoliating Toner",
    price: 479,
    image: "/images/pro7-removebg-preview.png", // Matches your screenshot
    description: "Gently exfoliates for smoother skin.",
    rating: 4.2,
    reviews: 75,
    badge: "New Launch",
  },
  {
    id: 8,
    name: "Eye Repair Concentrate",
    price: 729,
    image: "/images/pro8-removebg-preview.png", // Matches your screenshot
    description: "Targets dark circles and puffiness.",
    rating: 4.5,
    reviews: 130,
    badge: null,
  },
  {
    id: 9,
    name: "SPF 50 Sunscreen Gel",
    price: 399,
    image: "/images/pro9-removebg-preview.png", // Matches your screenshot
    description: "Broad-spectrum protection without white cast.",
    rating: 4.9,
    reviews: 400,
    badge: "Best Seller",
  },
  {
    id: 10,
    name: "Lip Resurfacing Balm",
    price: 299,
    image: "/images/pro10-removebg-preview.png", // Matches your screenshot
    description: "Nourishes and plumps dry lips.",
    rating: 4.1,
    reviews: 60,
    badge: null,
  },
];

export default products;