"use client";

import Container from "./Container";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/constants";

export default function FeaturedProducts() {
  return (
    <section id="products" className="relative py-28 md:py-36">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row">
          <SectionHeading
            eyebrow="Featured Blends"
            title="Roasted for the discerning palate."
            description="Eight signature blends, each sourced from a single micro-lot and roasted in batches of under twelve kilograms."
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
