import c1 from "../assets/c1.png";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.png";
const Testimonials = () => {
  return (
    <section className="bg-[#3b3b3b] py-20 relative overflow-hidden">
      {/* WORLD MAP DOT BACKGROUND */}
      <div className="absolute inset-0 bg-[url('/images/world-dots.png')] bg-center bg-no-repeat opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-white text-3xl md:text-4xl font-semibold mb-4">
          Let’s see what our Client says
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-300 max-w-3xl mx-auto text-sm md:text-base mb-16">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora.
        </p>

        {/* TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* LEFT CARD */}
          <div className="relative bg-[#4a4a4a] rounded-2xl p-10 text-white border-2 border-primary scale-105">
            <img
              src={c1}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
              alt=""
            />
            <p className="text-sm leading-relaxed mb-6 mt-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <p className="text-primary font-semibold text-center">
              Rick Wright
            </p>
            <p className="text-xs text-gray-300 text-center">
              Executive Engineer
            </p>
          </div>

          {/* CENTER CARD (HIGHLIGHTED) */}
          <div className="relative bg-[#4a4a4a] rounded-2xl p-10 text-white border-2 border-primary scale-105">
            <img
              src={c2}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
              alt=""
            />
            <p className="text-sm leading-relaxed mb-6 mt-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <p className="text-primary font-semibold text-center">
              Rick Wright
            </p>
            <p className="text-xs text-gray-300 text-center">
              Executive Engineer
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="relative bg-[#4a4a4a] rounded-2xl p-10 text-white border-2 border-primary scale-105">
            <img
              src={c3}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
              alt=""
            />
            <p className="text-sm leading-relaxed mb-6 mt-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <p className="text-primary font-semibold text-center">
              Rick Wright
            </p>
            <p className="text-xs text-gray-300 text-center">
              Executive Engineer
            </p>
          </div>
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="flex justify-center gap-6 mt-14">
          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
            ‹
          </button>
          <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center">
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
