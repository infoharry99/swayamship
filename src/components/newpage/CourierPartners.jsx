import React from "react";

// replace these with your actual logo imports
import ecom from "../../assets/h1.png";
import dtdc from "../../assets/h2.png";
import xpress from "../../assets/h3.png";
import delhivery from "../../assets/h4.png";
import shadowfax from "../../assets/h5.png";

const CourierPartners = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-6">
          {/* Logo Card */}
          <div className="w-[200px] h-[80px] border border-gray-400 flex items-center justify-center">
            <img
              src={ecom}
              alt="Ecom Express"
              className="max-h-12 object-contain"
            />
          </div>

          <div className="w-[200px] h-[80px] border border-gray-400 flex items-center justify-center">
            <img src={dtdc} alt="DTDC" className="max-h-10 object-contain" />
          </div>

          <div className="w-[200px] h-[80px] border border-gray-400 flex items-center justify-center">
            <img
              src={xpress}
              alt="Xpressbees"
              className="max-h-12 object-contain"
            />
          </div>

          <div className="w-[200px] h-[80px] border border-gray-400 flex items-center justify-center">
            <img
              src={delhivery}
              alt="Delhivery"
              className="max-h-12 object-contain"
            />
          </div>

          <div className="w-[200px] h-[80px] border border-gray-400 flex items-center justify-center">
            <img
              src={shadowfax}
              alt="Shadowfax"
              className="max-h-12 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourierPartners;
