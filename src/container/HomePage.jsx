import CtaWithDifferentiation from "../components/CtaWithDifferentiation";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import PayAsYouShip from "../components/PayAsYouShip";
import PricingPlans from "../components/PricingPlans";
import TechnologyIntegrationsShowcase from "../components/TechnologyIntegrationsShowcase";
import Testimonials from "../components/Testimonials";
import WhoIsItFor from "../components/WhoIsItFor";
import WhySwayamship from "../components/WhySwayamship";
import Home from "../pages/Home";

const HomePage = () => {
  return (
    <>
      <Home />
      <WhySwayamship />
      <WhoIsItFor />
      <PricingPlans />
      <Testimonials />
      <CtaWithDifferentiation />
      <HowItWorks />
      <PayAsYouShip />
      <TechnologyIntegrationsShowcase />
      <Footer />
    </>
  );
};

export default HomePage;
