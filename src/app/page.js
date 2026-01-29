// my-chemist-app/app/page.js
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategoryShowcase from "@/components/CategoryShowcase"; // Import the new component
import About from "@/components/About";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <CategoryShowcase /> {/* New section */}
        <About />
        <FAQ />
      </main>
    </>
  );
}