import b1 from "../assets/b1.png";
import b2 from "../assets/b2.png";
import b3 from "../assets/b3.png";
import b4 from "../assets/b4.png";

const WhoIsItFor = () => {
  const items = [
    { title: "D2C Brands", icon: b1 },
    { title: "E-commerce Sellers", icon: b2 },
    { title: "Shopify / WooCommerce\nStoresellers", icon: b3 },
    { title: "SMEs & Startups", icon: b4 },
    { title: "Marketplace\nSellers (Amazon / Flipkart)", icon: b1 },
  ];

  return (
    <section className="bg-gradient-to-b from-[#0f0f0f] to-[#1b1b1b] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-white text-3xl md:text-4xl font-semibold mb-4">
          Who Is It For?
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base mb-16">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 place-items-center">
          {items.map((item, index) => (
            <div
              key={index}
              className={`
                w-[300px] h-[140px]
                bg-gradient-to-br from-[#4a4a4a] to-[#1f1f1f]
                border border-[#ff7a18]
                rounded-2xl
                flex flex-col items-center justify-center
                text-white
                shadow-[0_0_0_1px_rgba(255,122,24,0.3),0_10px_30px_rgba(0,0,0,0.6)]
              `}
            >
              {/* ICON */}
              <img src={item.icon} alt="" className="w-7 h-7 mb-3 opacity-90" />

              {/* TITLE */}
              <p className="text-center text-sm font-medium whitespace-pre-line leading-snug">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIsItFor;
