import React from "react";
import Home from "./pages/Home";
import WhySwayamship from "./components/WhySwayamship";
import WhoIsItFor from "./components/WhoIsItFor";
import PricingPlans from "./components/PricingPlans";
import Testimonials from "./components/Testimonials";
import CtaWithDifferentiation from "./components/CtaWithDifferentiation";
import HowItWorks from "./components/HowItWorks";
import PayAsYouShip from "./components/PayAsYouShip";
import TechnologyIntegrationsShowcase from "./components/TechnologyIntegrationsShowcase";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <div>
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
      </div>
    </div>
  );
};

export default App;
