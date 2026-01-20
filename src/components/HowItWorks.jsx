import e1 from "../assets/e1.png";
import e2 from "../assets/e2.png";
import e3 from "../assets/e3.png";
import e4 from "../assets/e4.png";

const steps = [
  {
    icon: e1,
    title: "Connect Your Store",
    highlight: false,
  },
  {
    icon: e2,
    title: "Choose Courier\nAutomatically",
    highlight: false,
  },
  {
    icon: e3,
    title: "Ship Orders Pan-India",
    highlight: false,
  },
  {
    icon: e4,
    title: "Track, Manage\n& Get Paid",
    highlight: true,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-3">
          How it works
        </h2>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-sm md:text-base mb-20 max-w-2xl mx-auto">
          Mobile banking differs from mobile payments, which involves the use of
          a mobile device
        </p>

        {/* STEPS WRAPPER */}
        <div className="relative hidden md:flex items-start justify-between">
          {/* DOTTED CONNECTOR */}
          {/* DOTTED CONNECTOR */}
          <div className="absolute top-[60px] left-[110px] right-[110px]">
            <svg
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="w-full h-[120px]"
            >
              <path
                d="M0,60 C200,0 300,120 500,60 700,0 800,120 1000,60"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="2"
                strokeDasharray="4 8"
              />
            </svg>
          </div>

          {/* STEPS */}
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative z-10 flex flex-col items-center w-[220px]"
            >
              {/* ICON CARD */}
              <div
                className={`w-[120px] h-[120px] rounded-2xl flex items-center justify-center
                `}
              >
                <img src={step.icon} alt="" className="w-40 h-40" />
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE STACK */}
        <div className="md:hidden flex flex-col gap-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-[120px] h-[120px]  flex items-center justify-center 
               `}
              >
                <img src={step.icon} alt="" className="w-40 h-40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
