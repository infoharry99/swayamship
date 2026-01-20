import g1 from "../assets/g1.png"; // main dashboard
import g2 from "../assets/g2.png"; // chart
import g3 from "../assets/g3.png"; // map
import g4 from "../assets/g4.png"; // table

const TechnologyIntegrationsShowcase = () => {
  return (
    <section className="bg-[#FFF7F1] py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl font-semibold mb-10">
            Technology & Integrations
          </h2>

          <div className="space-y-4">
            {[
              "Order management screen",
              "Courier comparison view",
              "Tracking panel",
              "Analytics snapshot",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-primary text-white
                px-6 py-3 rounded-full w-fit shadow-md"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-primary text-sm font-bold">
                  »
                </span>
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLLAGE */}
        <div className="relative hidden lg:block w-full h-[540px]">
          {/* MAIN DASHBOARD (CENTER / BACK) */}
          <img
            src={g1}
            alt="Dashboard"
            className="
      absolute
      left-1/2 top-1/2
      -translate-x-1/2 -translate-y-1/2
      w-[600px]
      rounded-2xl
      shadow-xl
      z-10
    "
          />

          {/* PERSON (LEFT FRONT) */}
          <img
            src={g4}
            alt="Person"
            className="
      absolute
      left-[-20px]
      bottom-0
      w-[260px]
      z-40
    "
          />

          {/* TOP RIGHT MAP (FRONT) */}
          <img
            src={g3}
            alt="Map"
            className="
      absolute
      top-0
      right-8
      w-[190px]
      rounded-2xl
      shadow-lg
      border-[4px] border-primary
      z-30
    "
          />

          {/* BOTTOM LEFT TABLE (MID FRONT) */}
          <img
            src={g2}
            alt="Table"
            className="
      absolute
      bottom-8
      left-[140px]
      w-[360px]
      rounded-2xl
      shadow-lg
      border-[4px] border-primary
      z-20
    "
          />
        </div>
      </div>
    </section>
  );
};

export default TechnologyIntegrationsShowcase;
