import React from "react";
import {
  MapPinIcon,
  ShoppingCartIcon,
  TruckIcon,
  SmileIcon,
} from "lucide-react";

const Stats = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
          {/* CARD 1 */}
          <div className="flex items-center gap-4 border border-orange-400 rounded-xl px-6 py-5">
            <div className="bg-orange-100 p-3 rounded-full text-orange-500">
              <MapPinIcon size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black">29,000+</h3>
              <p className="text-sm text-gray-500">Serviceable Pincodes</p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="flex items-center gap-4 border border-orange-400 rounded-xl px-6 py-5">
            <div className="bg-orange-100 p-3 rounded-full text-orange-500">
              <ShoppingCartIcon size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black">10,000+</h3>
              <p className="text-sm text-gray-500">Orders Everyday</p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="flex items-center gap-4 border border-orange-400 rounded-xl px-6 py-5">
            <div className="bg-orange-100 p-3 rounded-full text-orange-500">
              <TruckIcon size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black">10+</h3>
              <p className="text-sm text-gray-500">Courier Partners</p>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="flex items-center gap-4 border border-orange-400 rounded-xl px-6 py-5">
            <div className="bg-orange-100 p-3 rounded-full text-orange-500">
              <SmileIcon size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black">1500+</h3>
              <p className="text-sm text-gray-500">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
