import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
// import ProductOverview from "../components/landing/ProductOverview";
import Testimonials from "../components/landing/Testimonials";
import Pricing from "../components/landing/Pricing";
import FAQ from "../components/landing/FAQ";
import Contact from "../components/landing/Contact";
import Footer from "../components/layout/Footer";
import ProductShowcase from "../components/product/ProductShowCase";
import ComparisonTable from "../components/landing/ComparisonTable";
import Blog from "../components/Blog/Blog";
import BackToTop from "../components/layout/BackToTop";
import ScrollProgress from "../components/landing/ScrollProgress";

function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <ProductShowcase></ProductShowcase>
      {/* <ProductOverview /> */}
      <Features />
      <Pricing />
      <ComparisonTable></ComparisonTable>
      <Blog></Blog>
      <Testimonials></Testimonials>
      <FAQ></FAQ>
      <Contact />
      <Footer />
      <BackToTop></BackToTop>
    </>
  );
}

export default Home;
