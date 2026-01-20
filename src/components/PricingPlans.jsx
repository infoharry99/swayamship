const PricingPlans = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold text-black mb-14">
          Choose a plan <br /> that works best for you
        </h2>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* LITE PLAN */}
          <div className="bg-white rounded-xl border shadow-md p-8 text-left">
            <h3 className="text-xl font-semibold mb-1">Lite</h3>
            <p className="text-sm text-gray-500 mb-4">Starting at</p>

            <p className="text-2xl font-bold mb-3">Rs. 26/500gms</p>
            <p className="text-sm text-gray-600 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting.
            </p>

            <button className="w-full bg-primary text-white py-3 rounded-md mb-6">
              Create an account
            </button>

            <ul className="space-y-3 text-sm">
              {[
                "Data Migration",
                "Simple Tax Preparation",
                "Fund Administration",
                "Fund Manager",
                "Fund Manager",
                "Investor Records",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-primary">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* PROFESSIONAL (HIGHLIGHTED) */}
          <div className="relative bg-primary rounded-xl p-8 text-left text-white shadow-xl scale-105">
            <h3 className="text-xl font-semibold mb-1">Professional</h3>
            <p className="text-sm opacity-90 mb-4">Starting at</p>

            <p className="text-2xl font-bold mb-3">Rs. 26/500gms</p>
            <p className="text-sm opacity-90 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting.
            </p>

            <button className="w-full bg-black text-white py-3 rounded-md mb-6">
              Know more
            </button>

            <ul className="space-y-3 text-sm">
              {[
                "Series of Entity Included",
                "Bank Account",
                "Investor Onboarding",
                "Fund Manager",
                "Regulatory Filings",
                "Simple Tax Preparation",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-white">✔</span>
                  {item}
                </li>
              ))}
            </ul>

            {/* ORANGE GLOW */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-10 bg-primary blur-2xl opacity-40"></div>
          </div>

          {/* ENTERPRISE PLAN */}
          <div className="bg-white rounded-xl border shadow-md p-8 text-left">
            <h3 className="text-xl font-semibold mb-1">Enterprise</h3>
            <p className="text-sm text-gray-500 mb-4">Starting at</p>

            <p className="text-2xl font-bold mb-3">Rs. 26/500gms</p>
            <p className="text-sm text-gray-600 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting.
            </p>

            <button className="w-full bg-primary text-white py-3 rounded-md mb-6">
              Contact sales
            </button>

            <ul className="space-y-3 text-sm">
              {[
                "Data Migration",
                "Simple Tax Preparation",
                "Fund Administration",
                "Fund Manager",
                "Fund Manager",
                "Investor Records",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-primary">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
