import rate from "../assets/d1.png";
import dashboard from "../assets/d2.png";
import smart from "../assets/d3.png";
import cod from "../assets/d4.png";
import india from "../assets/d5.png";
import api from "../assets/d6.png";
import map from "../assets/map.png";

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
    <section className="relative w-full h-[360px] overflow-hidden bg-white">
      {/* MAP BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${map})` }}
      />

      {/* LOCATION PIN */}
      <div className="absolute left-[60%] top-[52%] -translate-x-1/2 -translate-y-1/2 z-20">
        {/* RING 1 */}
        <div className="absolute w-24 h-24 rounded-full bg-primary/20" />
        {/* RING 2 */}
        <div className="absolute w-16 h-16 rounded-full bg-primary/30" />
        {/* CORE */}
        <div className="relative w-10 h-10 rounded-full bg-primary flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
      </div>

      {/* LABEL */}
      <div className="absolute left-[40%] top-[24%] z-20">
        <div className="map-label">Trusted by 5,000+ Sellers Noida</div>
      </div>

      <style>
        {`
        .map-label {
          position: relative;
          background: white;
          padding: 14px 28px;
          font-size: 14px;
          font-weight: 500;
          border: 1.5px solid #ff6a00;
          border-radius: 16px 16px 0 16px;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
          white-space: nowrap;
        }



        `}
      </style>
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
        <div className="relative bg-[#ff6a00] rounded-3xl px-10 py-14 text-center text-white overflow-hidden">
          {/* RIGHT PATTERN */}
          <div
            className="absolute right-0 top-0 w-[45%] h-full opacity-30
            bg-[url('/images/orange-pattern.png')] bg-cover bg-center"
          />

          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Start Shipping Smarter with Swayamship
          </h2>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-white/90 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora.
          </p>

          <div className="flex justify-center gap-4 relative z-10">
            <button className="px-8 py-3 bg-white text-black font-medium rounded-lg">
              GET STARTED FREE
            </button>
            <button className="px-8 py-3 bg-black text-white font-medium rounded-lg">
              BOOK DEMO
            </button>
          </div>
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
