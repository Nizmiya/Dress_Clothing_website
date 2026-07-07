import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { TrendTicker } from "@/components/trend-ticker";
import { OccasionGrid } from "@/components/occasion-grid";
import { ProductGrid } from "@/components/product-grid";
import { StyleStories } from "@/components/style-stories";
import { SizeConfidence } from "@/components/size-confidence";
import { Newsletter } from "@/components/newsletter";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrendTicker />
        <OccasionGrid />
        <ProductGrid />
        <StyleStories />
        <SizeConfidence />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
