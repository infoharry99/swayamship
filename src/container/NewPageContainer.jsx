import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import CourierPartners from "../components/newpage/CourierPartners";
import CTA from "../components/newpage/CTA";
import MissionVision from "../components/newpage/MissionVision";
import WhatDrivesUs from "../components/newpage/WhatDrivesUs";
import NewPage from "../pages/NewPage";

const NewPageContainer = () => {
  return (
    <>
      <NewPage />
      <MissionVision />
      <WhatDrivesUs />
      <CTA />
      <HowItWorks />
      <CourierPartners />
      <Footer />
    </>
  );
};

export default NewPageContainer;
