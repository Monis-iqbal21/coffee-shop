import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProducts from "@/components/FeaturedProducts";
import StorySection from "@/components/StorySection";
import CoffeeProcess from "@/components/CoffeeProcess";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <WhyChooseUs />
        <FeaturedProducts />
        <StorySection />
        <CoffeeProcess />
        <Gallery />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
