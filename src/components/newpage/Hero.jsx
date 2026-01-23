import React from "react";
import heroImg from "../../assets/newpage.png";

const Hero = () => {
  return (
    <section className="bg-transparent mt-22">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 ">
        {/* LEFT CONTENT */}
        <div className="md:pl-40 max-w-3xl mx-auto py-10 text-center lg:text-left">
          <h1 className="text-lg md:text-[44px] font-bold text-black leading-tight mb-5">
            Revolutionizing Indian <br /> Logistics
          </h1>

          <p className="text-xs md:text-base text-gray-600 leading-relaxed mb-8">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy.
          </p>

          <div className="flex gap-4 justify-center lg:justify-start">
            <button className="text-xs md:text-base px-6 py-3 border-2 border-[#ff6a00] text-[#ff6a00] rounded-lg font-medium hover:bg-[#ff6a00] hover:text-white transition">
              Join Our Mission
            </button>

            <button className="text-xs md:text-base px-6 py-3 bg-[#ff6a00] text-white rounded-lg font-medium hover:opacity-90 transition">
              View Careers
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-auto h-[300px] lg:h-auto  overflow-hidden">
          <img
            src={heroImg}
            alt="Logistics Team"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
