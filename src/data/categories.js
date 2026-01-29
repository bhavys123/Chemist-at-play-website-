// my-chemist-app/data/categories.js
import products from './products'; // Import your main products data

const categories = [
  {
    id: 'body-washes',
    name: 'Body Washes',
    products: products.filter(p => p.id === 1 || p.id === 2 || p.id === 3 || p.id === 4) // Example filter
  },
  {
    id: 'body-exfoliator',
    name: 'Body Exfoliator',
    products: products.filter(p => p.id === 5 || p.id === 6) // Example filter
  },
  {
    id: 'roll-ons',
    name: 'Roll Ons',
    products: products.filter(p => p.id === 7 || p.id === 8) // Example filter
  },
  {
    id: 'body-lotions',
    name: 'Body Lotions',
    products: products.filter(p => p.id === 9 || p.id === 10) // Example filter
  },
  // Add more categories and filter logic as needed
];

export default categories;