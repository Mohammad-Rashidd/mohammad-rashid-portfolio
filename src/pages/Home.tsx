import Hero from "../sections/Hero/Hero";
import FeaturedWorks from "../sections/FeaturedWorks/FeaturedWorks";
import Services from "../sections/Services/Services";
import AboutPreview from "../sections/AboutPreview/AboutPreview";
import FAQ from "../sections/FAQ/FAQ";
import Footer from "../sections/Footer/Footer";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedWorks />
      <Services />
      <AboutPreview />
      <FAQ />
      <Footer />
    </>
  );
}

export default Home;
