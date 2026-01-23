import React from "react";
import { Phone } from "lucide-react";

const CTA = () => {
  return (
    <section className="bg-[#fff1e8] py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-black mb-4">
          Ready to Transform Your Shipping?
        </h2>

        <p className="text-sm text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="px-8 py-4 bg-[#ff6a00] text-white font-medium rounded-xl hover:opacity-90 transition">
            Get Started for Free
          </button>

          <button className="px-8 py-4 bg-[#ff6a00] text-white font-medium rounded-xl flex items-center gap-2 justify-center hover:opacity-90 transition">
            <Phone size={18} />
            Get Started for Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
