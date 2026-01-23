import React from "react";
import { UserCheck, Lightbulb, ShieldCheck, Gauge } from "lucide-react";
import j1 from "../../assets/j1.png";
import j2 from "../../assets/j2.png";
import j4 from "../../assets/j4.png";
const WhatDrivesUs = () => {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">What Drives Us</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card */}
          <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#ff6a00] rounded-4xl p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-[#ff6a00] bg-[#FF5E0721] flex items-center justify-center text-[#ff6a00]">
              <img src={j1} alt="" className="w-6 h-6" />
            </div>
            <h3 className="text-white font-semibold mb-2">Customer First</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero.
            </p>
          </div>

          {/* Card */}
          <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#ff6a00] rounded-4xl p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-[#ff6a00] bg-[#FF5E0721] flex items-center justify-center text-white">
              <img src={j2} alt="" className="w-6 h-6" />
            </div>
            <h3 className="text-white font-semibold mb-2">Innovation</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero.
            </p>
          </div>

          {/* Card */}
          <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#ff6a00] rounded-4xl p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-[#ff6a00] bg-[#FF5E0721] flex items-center justify-center text-white">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-white font-semibold mb-2">
              Trust & Reliability
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero.
            </p>
          </div>

          {/* Card */}
          <div className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-[#ff6a00] rounded-4xl p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-[#ff6a00] bg-[#FF5E0721] flex items-center justify-center text-white">
              <img src={j4} alt="" className="w-6 h-6" />
            </div>
            <h3 className="text-white font-semibold mb-2">
              Speed & Efficiency
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatDrivesUs;
