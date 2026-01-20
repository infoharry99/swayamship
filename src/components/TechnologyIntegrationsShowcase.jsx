import React from "react";
import { ChevronRight } from "lucide-react";

// Import your images - adjust paths as needed
import g1 from "../assets/g1.png"; // main dashboard
import g2 from "../assets/g2.png"; // chart
import g3 from "../assets/g3.png"; // map
import g4 from "../assets/g4.png"; // person with phone

const TechnologyIntegrationsShowcase = () => {
  const features = [
    "Order management screen",
    "Courier comparison view",
    "Tracking panel",
    "Analytics snapshot",
  ];

  // Replace these placeholder URLs with your actual image imports (g1, g2, g3, g4)
  const images = {
    dashboard: g1,
    chart: g3,
    map: g2,
    person: g4,
  };

  return (
    <section className="bg-gradient-to-br from-[#FFF5ED] to-[#FFE8D9] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-3xl font-bold text-gray-900 leading-tight">
              Technology & Integrations
            </h2>

            <div className="space-y-4">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gradient-to-r from-[#FF5722] to-[#FF7043] text-white px-6 py-4 rounded-full w-fit shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={3} />
                  <span className="text-sm md:text-base font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT VISUAL SECTION - IMAGES */}
          <div className="relative h-[500px] lg:h-[600px] hidden lg:block">
            {/* Base container for all dashboard images */}
            <div className="absolute right-0 top-0 w-[600px] h-[550px]">
              {/* MAIN DASHBOARD IMAGE (g1) - Background/Base */}
              <div className="absolute top-8 left-16 w-[480px] z-10">
                <img
                  src={images.dashboard}
                  alt="Dashboard"
                  className="w-full  "
                />
              </div>

              {/* MAP IMAGE (g3) - Top Right Corner */}
              <div className="absolute top-0 right-0 w-[200px] z-30">
                <img src={images.map} alt="Map View" className="w-full  " />
              </div>

              {/* CHART IMAGE (g2) - Bottom Left */}
              <div className="absolute bottom-8 left-0 w-[280px] z-30">
                <img
                  src={images.chart}
                  alt="Analytics Chart"
                  className="w-full "
                />
              </div>

              {/* TABLE/LIST IMAGE (bottom right) - if you have one */}
              {/* <div className="absolute bottom-0 right-4 w-[240px] z-20">
                <div className="bg-white rounded-xl shadow-lg p-4">
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 pb-2 border-b border-gray-100"
                      >
                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-2 bg-gray-200 rounded w-20 mb-1"></div>
                          <div className="h-2 bg-gray-100 rounded w-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div> */}
            </div>

            {/* PERSON WITH PHONE IMAGE (g4) - Left side, overlapping */}
            {/* <div className="absolute left-0 bottom-0 w-[280px] z-40">
              <img
                src={images.person}
                alt="Person using phone"
                className="w-full h-auto"
              />
            </div> */}
          </div>

          {/* MOBILE VIEW - Simplified */}
          <div className="lg:hidden">
            <img
              src={images.dashboard}
              alt="Dashboard Preview"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyIntegrationsShowcase;
