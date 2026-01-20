import blueDart from "../assets/a5.png";
import dtdc from "../assets/a4.png";
import xpressBees from "../assets/a2.png";
import delhivery from "../assets/a6.png";
import ekart from "../assets/a3.png";
import ecomExpress from "../assets/a1.png";

const CourierPartners = () => {
  const partners = [
    { name: "Blue Dart", logo: blueDart },
    { name: "DTDC", logo: dtdc },
    { name: "XpressBees", logo: xpressBees },
    { name: "Delhivery", logo: delhivery },
    { name: "Ekart", logo: ekart },
    { name: "Ecom Express", logo: ecomExpress },
  ];

  return (
    <section className="bg-primary py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* TITLE */}
        <h2 className="text-white text-xl font-semibold mb-6">
          Courier Partners
        </h2>

        {/* LOGOS */}
        <div className="flex flex-wrap justify-center gap-4">
          {partners.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-center
                h-12 min-w-[140px] px-6
                border border-white rounded-md
                bg-transparent"
            >
              <img
                src={item.logo}
                alt={item.name}
                className="h-6 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourierPartners;
