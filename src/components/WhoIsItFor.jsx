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
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <h2 className="text-white text-center text-4xl md:text-5xl font-semibold mb-4">
          Who Is It For?
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-400 text-center max-w-2xl mx-auto text-base mb-16">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's.
        </p>

        {/* CARDS GRID */}
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="w-[280px] h-[120px] bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-2xl border-2 border-orange-500 flex flex-col items-center justify-center p-6 hover:border-orange-400 transition-colors"
              style={{
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
              }}
            >
              <img
                src={item.icon}
                alt={item.title}
                className="w-12 h-12 mb-3 object-contain"
              />
              <p className="text-white text-center text-base font-medium whitespace-pre-line leading-tight">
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
