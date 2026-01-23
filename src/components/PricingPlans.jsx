import { useState } from "react";

const plans = [
  {
    id: "lite",
    title: "Lite",
    button: "Create an account",
    features: [
      "Data Migration",
      "Simple Tax Preparation",
      "Fund Administration",
      "Fund Manager",
      "Fund Manager",
      "Investor Records",
    ],
  },
  {
    id: "professional",
    title: "Professional",
    button: "Know more",
    features: [
      "Series of Entity Included",
      "Bank Account",
      "Investor Onboarding",
      "Fund Manager",
      "Regulatory Filings",
      "Simple Tax Preparation",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    button: "Contact sales",
    features: [
      "Data Migration",
      "Simple Tax Preparation",
      "Fund Administration",
      "Fund Manager",
      "Fund Manager",
      "Investor Records",
    ],
  },
];

const PricingPlans = () => {
  // Center card active by default
  const [active, setActive] = useState("professional");

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold text-black mb-16">
          Choose a plan <br /> that works best for you
        </h2>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan) => {
            const isActive = active === plan.id;

            return (
              <div
                key={plan.id}
                onMouseEnter={() => setActive(plan.id)}
                onMouseLeave={() => setActive("professional")}
                className={`
                  relative rounded-2xl p-8 text-left cursor-pointer
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-[#ff6a00] text-white scale-105 shadow-2xl"
                      : "bg-white border shadow-md"
                  }
                `}
              >
                {/* PATTERN OVERLAY (only active) */}
                {isActive && (
                  <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />
                )}

                {/* CONTENT */}
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-1">{plan.title}</h3>

                  <p
                    className={`text-sm mb-4 ${
                      isActive ? "opacity-90" : "text-gray-500"
                    }`}
                  >
                    Starting at
                  </p>

                  <p className="text-2xl font-bold mb-3">Rs. 26/500gms</p>

                  <p
                    className={`text-sm mb-6 ${
                      isActive ? "opacity-90" : "text-gray-600"
                    }`}
                  >
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting.
                  </p>

                  <button
                    className={`w-full py-3 rounded-md mb-6 font-medium transition
                      ${
                        isActive
                          ? "bg-black text-white"
                          : "bg-[#ff6a00] text-white hover:bg-orange-600"
                      }
                    `}
                  >
                    {plan.button}
                  </button>

                  <ul className="space-y-3 text-sm">
                    {plan.features.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span
                          className={isActive ? "text-white" : "text-[#ff6a00]"}
                        >
                          ✔
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 🔥 EXACT BOTTOM GLOW SHADOW */}
                {isActive && (
                  <div
                    className="
                      absolute
                      -bottom-10
                      left-1/2
                      -translate-x-1/2
                      w-[85%]
                      h-14
                      bg-[#ff6a00]
                      blur-[45px]
                      opacity-40
                      rounded-full
                      pointer-events-none
                    "
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
