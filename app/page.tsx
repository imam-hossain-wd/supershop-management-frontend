
import { HeroCarousel } from "@/components/Hero/HomeHero";
import ProductCard from "@/components/shared/Card/ProductCard";
import { CategorySlider } from "@/components/view/CategorySlider/CategorySlider";
import { Product } from "@/types";

async function getProducts() {
  const res = await fetch("https://super-shop-backend-pi.vercel.app/api/v1/product/?searchTerm=&sortBy=name&sortOrder=asc&pag e=1&limit=20&category=", {
    cache: "no-store",
  });
  const result = await res.json();
  return result.data;
}


export default async function HomePage() {
  const products = await getProducts();
  return (
    <div>
      <HeroCarousel />
      <CategorySlider />

      <div className="w-full max-w-7xl mx-auto px-4 py-5">
        <div className="products-container">
          {products.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>

    </div>
  );
}