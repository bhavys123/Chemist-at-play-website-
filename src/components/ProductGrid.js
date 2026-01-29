// my-chemist-app/components/ProductGrid.js
import ProductCard from "./ProductCard";
import products from "../data/products";

export default function ProductGrid() {
  return (
    <section id="products" className="products-section">
      <h2 className="products-title">Our Best Sellers</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}