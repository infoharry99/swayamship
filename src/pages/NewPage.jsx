import { useState } from "react";

import RegisterModal from "../components/RegisterModal";
import bgimg from "../assets/bgimg.png";

import Hero from "../components/newpage/Hero";
import Stats from "../components/newpage/Stats";
import Header from "../components/newpage/Header";

const NewPage = () => {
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
        <Stats />
      </div>

      {/* Register Modal */}
      <RegisterModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default NewPage;
