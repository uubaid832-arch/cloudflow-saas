import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import ProductOverview from "../components/landing/ProductOverview";
import Testimonials from "../components/landing/Testimonials";
import Pricing from "../components/landing/Pricing";
import FAQ from "../components/landing/FAQ";
import Contact from "../components/landing/Contact";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductOverview />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ></FAQ>
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
