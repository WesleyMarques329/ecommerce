import  Navbar from "@/components/layout/Navbar";
import { ProductGrid } from '@/components/products/ProductGrid';
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main>
        <Hero />
        <FeaturedProducts />
      </main>
    </div>
  );
}