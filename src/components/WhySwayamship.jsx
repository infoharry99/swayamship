const WhySwayamship = () => {
  const features = [
    "AI-Based Courier Selection",
    "Real-Time Order Tracking",
    "NDR & RTO Management",
    "COD Reconciliation",
    "Branded Tracking Page",
    "Returns & Reverse Pickup",
  ];

  return (
    <section className="bg-[#FFF7F1] py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold text-black mb-4">
          Why Swayamship?
        </h2>

        {/* SUBTITLE */}
        <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base mb-10">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's.
        </p>

        {/* FEATURES */}
        <div className="flex flex-wrap justify-center gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2
                bg-primary text-white
                px-8 py-4
                rounded-full
                text-sm md:text-base
                font-medium
                shadow-md"
            >
              <span className="text-lg">»</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySwayamship;
