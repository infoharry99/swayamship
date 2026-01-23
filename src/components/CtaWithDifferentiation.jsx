import { MapPin } from "lucide-react";
import rate from "../assets/d1.png";
import dashboard from "../assets/d2.png";
import smart from "../assets/d3.png";
import cod from "../assets/d4.png";
import india from "../assets/d5.png";
import api from "../assets/d6.png";
import map from "../assets/map.png";
import differentiate from "../assets/differentiate.png";

const CtaWithDifferentiation = () => {
  const items = [
    "Lowest Shipping Rates",
    "One Dashboard – Multiple Couriers",
    "Smart Courier Allocation",
    "Fast COD Remittance",
    "Pan-India Coverage",
    "Easy API & Platform Integrations",
  ];

  return (
    <div>
      <MapTrust />
      <Differentiation />
    </div>
  );
};

export default CtaWithDifferentiation;

const MapTrust = () => {
  return (
    <section
      className="relative w-full h-[320px] md:h-[380px] overflow-hidden"
      style={{
        backgroundImage: `url(${map})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* PIN + RINGS */}
      <div
        className="
    absolute
    left-[62%] top-[55%]
    -translate-x-1/2 -translate-y-1/2
    z-20
  "
      >
        {/* RELATIVE WRAPPER (IMPORTANT) */}
        <div className="relative w-32 h-32">
          {/* OUTER SOFT GLOW */}
          <div className="absolute inset-0 rounded-full bg-[#ff6a00]/20" />

          {/* MIDDLE RING */}
          <div className="absolute inset-4 rounded-full bg-[#ff6a00]/35" />

          {/* INNER CORE */}
          <div className="absolute inset-8 rounded-full bg-[#ff6a00]" />

          {/* PIN ICON (CENTERED) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin size={26} className="text-white" />
          </div>
        </div>
      </div>

      {/* TRUSTED LABEL (CLOSE TO PIN) */}
      <div
        className="
    absolute
    left-1/2 md:left-[42%]
    top-[20%] md:top-[30%]
    -translate-x-1/2
    z-20
  "
      >
        <div
          className="
      relative
      p-[1px]
      bg-gradient-to-r from-[#3B3B3C] to-[#FF5E07]
      rounded-tl-[22px]
      rounded-tr-[22px]
      rounded-bl-[22px]
      rounded-br-0
    "
        >
          <div
            className="
        bg-white
        text-xs
        md:text-[15px] font-medium text-black
        whitespace-nowrap
        shadow-[0_6px_12px_rgba(0,0,0,0.12)]
        rounded-tl-[20px]
        rounded-tr-[20px]
        rounded-bl-[20px]
        rounded-br-0
      "
          >
            <div className="bg-[#A9CFFF1A] py-2 px-4 md:py-4 md:px-8">
              Trusted by 5,000+ Sellers Noida
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Differentiation = () => {
  const items = [
    { title: "Lowest Shipping Rates", icon: rate },
    { title: "One Dashboard – Multiple Couriers", icon: dashboard },
    { title: "Smart Courier Allocation", icon: smart },
    { title: "Fast COD Remittance", icon: cod },
    { title: "Pan-India Coverage", icon: india },
    { title: "Easy API & Platform Integrations", icon: api },
  ];

  return (
    <section className="bg-[#fff3eb] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA BANNER */}
        <div
          className="
    relative
    rounded-3xl
    px-6 md:px-10
    py-10 md:py-14
    text-center
    text-white
    overflow-hidden
    bg-primary
    desktop-bg-image
  "
        >
          <h2 className="text-2xl md:text-4xl font-semibold mb-4">
            Start Shipping Smarter with Swayamship
          </h2>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-white/90 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3 bg-white text-black font-medium rounded-lg">
              GET STARTED FREE
            </button>
            <button className="px-8 py-3 bg-black text-white font-medium rounded-lg">
              BOOK DEMO
            </button>
          </div>
          <style>
            {`
            /* Desktop only background image */
            @media (min-width: 768px) {
              .desktop-bg-image {
                background-image: url("${differentiate}");
                background-repeat: no-repeat;
                background-position: right center;
                background-size: contain;
              }
            }

            `}
          </style>
        </div>

        {/* DIFFERENTIATION */}
        <h3 className="text-center text-3xl font-semibold mt-20 mb-12 text-[#111]">
          Differentiation
        </h3>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {items.map((item, i) => (
            <div
              key={i}
              className="
        bg-[#fff7f2]
        border border-[#cfc5bd]
        rounded-2xl
        px-8 py-8
        h-[140px]
        flex flex-col
        items-start
        justify-center
      "
            >
              {/* ICON (TOP) */}
              <img src={item.icon} alt="" className="w-10 h-10 mb-4" />

              {/* TEXT (BOTTOM) */}
              <p className="text-[15px] font-medium text-[#222] leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
