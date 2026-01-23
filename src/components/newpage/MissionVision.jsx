import React from "react";
import { Target, Eye } from "lucide-react";
import i1 from "../../assets/i1.png";
import i2 from "../../assets/i2.png";

const MissionVision = () => {
  return (
    <section className="bg-[#fff7ef] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-bold text-black mb-3">
            Our Mission & Vision
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Mission */}
          <div className="bg-[#fdebd3] rounded-2xl p-8">
            <div className="w-10 h-10  flex items-center justify-center mb-4">
              <img src={i1} alt="" className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">
              Our Mission
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
            </p>
          </div>

          {/* Vision */}
          <div className="bg-[#fdebd3] rounded-2xl p-8">
            <div className="w-10 h-10   flex items-center justify-center mb-4">
              <img src={i2} alt="" className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-semibold text-black mb-3">
              Our Vision
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
