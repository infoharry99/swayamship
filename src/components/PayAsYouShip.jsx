import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import f3 from "../assets/f3.png";
import f4 from "../assets/f4.png";
import f5 from "../assets/f5.png";
const PayAsYouShip = () => {
  const integrations = [
    { name: "WooCommerce", logo: f1 },
    { name: "Amazon", logo: f2 },
    { name: "Flipkart", logo: f3 },
    { name: "Magento", logo: f4 },
    { name: "Shopify", logo: f5 },
    { name: "API", logo: f1 },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* PAY AS YOU SHIP CTA */}
        <div className="bg-primary rounded-2xl py-10 px-6 mb-16">
          <h2 className="text-white text-2xl md:text-3xl font-semibold mb-4">
            PAY-AS-YOU-SHIP MODEL
          </h2>
          <button className="bg-white text-black px-6 py-3 rounded-md font-medium">
            VIEW FULL PRICING
          </button>
        </div>

        {/* TECHNOLOGY & INTEGRATIONS */}
        <h3 className="text-2xl font-semibold mb-2">
          Technology & Integrations
        </h3>

        <p className="text-gray-600 text-sm max-w-xl mx-auto mb-10">
          Mobile banking differs from mobile payments, which involves the use of
          a mobile device
        </p>

        {/* LOGOS */}
        <div className="flex flex-wrap justify-center items-center gap-8">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="w-30 h-30   flex items-center justify-center bg-white"
            >
              <img
                src={item.logo}
                alt={item.name}
                className="w-30 h-30 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PayAsYouShip;
