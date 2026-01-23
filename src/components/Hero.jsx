import lady from "../assets/lady.png";
import medal from "../assets/medal.png";
import star from "../assets/star.png";
import tick from "../assets/tick.png";
import work from "../assets/Work.png";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 items-center">
      {/* LEFT CONTENT */}
      <div>
        <h1 className="text-2xl md:text-5xl font-bold mb-4">Value-Driven</h1>
        <p className="text-lg text-gray-700 mb-6">Who it’s for + Benefit</p>

        <button className="bg-primary text-white px-6 py-3 rounded-md">
          Book a Demo
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hidden lg:flex justify-center relative w-[460px]">
        {/* TOP RIGHT BADGE */}
        <div
          className="absolute top-6 right-0 bg-[#FFF1E3] border border-[#F0C9A6]
    px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-sm z-30"
        >
          <img src={medal} className="w-5 h-5" alt="medal" />
          <span className="font-medium text-[#2B2B2B]">
            Trusted by 5,000+ Sellers
          </span>
        </div>

        {/* LEFT CENTER BADGE */}
        <div
          className="absolute left-0 top-[55%] -translate-y-1/2
    bg-[#FFE7D3] border border-primary
    px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-sm z-30"
        >
          <img src={medal} className="w-5 h-5" alt="medal" />
          <span className="font-medium text-[#2B2B2B]">
            Trusted by 5,000+ Sellers
          </span>
        </div>

        {/* ORANGE STAR ICON */}
        <div
          className="absolute top-24 left-28 bg-primary
    w-12 h-12 rounded-xl shadow-lg
    flex items-center justify-center z-30"
        >
          <img src={star} className="w-6 h-6" alt="star" />
        </div>

        {/* BLACK CHECK ICON */}
        <div
          className="absolute top-36 right-24 bg-black
    w-12 h-12 rounded-xl shadow-lg
    flex items-center justify-center z-30"
        >
          <img src={tick} className="w-6 h-6" alt="tick" />
        </div>

        {/* BLACK LINK ICON */}
        <div
          className="absolute bottom-20 left-32 bg-black
    w-12 h-12 rounded-xl shadow-lg
    flex items-center justify-center z-30"
        >
          <img src={work} className="w-6 h-6" alt="work" />
        </div>

        {/* MAIN IMAGE */}
        <img
          src={lady}
          alt="hero"
          className="max-w-full object-contain relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;
