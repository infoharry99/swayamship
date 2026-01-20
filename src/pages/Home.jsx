import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import RegisterModal from "../components/RegisterModal";
import bgimg from "../assets/bgimg.png";
import CourierPartners from "../components/CourierPartners";

const Home = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      {/* Light orange overlay */}
      {/* <div className="absolute inset-0 bg-[#FFF1E3]/90"></div> */}

      <div className="relative z-10">
        <Header onSignup={() => setOpen(true)} />
        <Hero />
        <CourierPartners />
      </div>

      {/* Register Modal */}
      <RegisterModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default Home;
