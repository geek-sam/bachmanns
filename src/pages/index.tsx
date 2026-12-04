import About from "../components/sections/home/About";
import CafeExperience from "../components/sections/home/CafeExperience";
import CTA from "../components/sections/home/CTA";
import Gallery from "../components/sections/home/Gallery";
import Hero from "../components/sections/home/Hero";
import Menu from "../components/sections/home/Menu";
import Testimonials from "../components/sections/home/Testimonials";
import VisitUs from "../components/sections/home/VisitUs";

const Homepage: React.FC = () => {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Menu />
        <CafeExperience />
        <Gallery />
        <VisitUs />
        <Testimonials />
        <CTA />
        {/* Other sections */}
      </main>
    </>
  );
};

export default Homepage;
