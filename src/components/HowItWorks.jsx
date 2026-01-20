import e1 from "../assets/e1.png";
import e2 from "../assets/e2.png";
import e3 from "../assets/e3.png";
import e4 from "../assets/e4.png";
const HowItWorks = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-3">
          How it works
        </h2>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-sm md:text-base mb-14 max-w-2xl mx-auto">
          Mobile banking differs from mobile payments, which involves the use of
          a mobile device
        </p>

        {/* STEPS */}
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
          {/* DOTTED LINE */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full border-t border-dashed border-gray-300 -translate-y-1/2"></div>

          {/* STEP 1 */}
          <div className="relative z-10 flex flex-col items-center w-[220px]">
            <img src={e1} alt="" className="w-20 h-20" />

            <p className="font-medium text-sm">Connect Your Store</p>
          </div>

          {/* STEP 2 */}
          <div className="relative z-10 flex flex-col items-center w-[220px]">
            <img src={e2} alt="" className="w-20 h-20" />

            <p className="font-medium text-sm text-center">
              Choose Courier
              <br />
              Automatically
            </p>
          </div>

          {/* STEP 3 */}
          <div className="relative z-10 flex flex-col items-center w-[220px]">
            <img src={e3} alt="" className="w-20 h-20" />

            <p className="font-medium text-sm text-center">
              Ship Orders Pan-India
            </p>
          </div>

          {/* STEP 4 (ORANGE HIGHLIGHT) */}
          <div className="relative z-10 flex flex-col items-center w-[220px]">
            <img src={e4} alt="" className="w-20 h-20 text-white" />

            <p className="font-medium text-sm text-center">
              Track, Manage
              <br />& Get Paid
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
