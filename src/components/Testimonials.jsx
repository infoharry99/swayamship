import { useState } from "react";
import c1 from "../assets/c1.png";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.png";
import c4 from "../assets/c1.png";
import c5 from "../assets/c2.png";

import testmonialbg from "../assets/testmonialbg.png";

import { ChevronLeft, ChevronRight } from "lucide-react";
const testimonials = [
  {
    img: c1,
    name: "Mike Torello",
    role: "Executive Engineer",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent.",
  },
  {
    img: c2,
    name: "Rick Wright",
    role: "Executive Engineer",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent.",
  },
  {
    img: c3,
    name: "Devon Miles",
    role: "Executive Engineer",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent.",
  },
  {
    img: c4,
    name: "Sarah Khan",
    role: "Product Manager",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent.",
  },
  {
    img: c5,
    name: "John Carter",
    role: "CTO",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent.",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(1); // center card default

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const getCard = (offset) => {
    return testimonials[
      (index + offset + testimonials.length) % testimonials.length
    ];
  };

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #2D2F2A 90%, #4C553E 100%)",
      }}
    >
      {/* WORLD MAP DOTS */}
      <div
        className={`absolute inset-0 `}
        style={{
          backgroundImage: `url('${testmonialbg}')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain",
        }}
      ></div>

      <div className="relative z-10  px-6 md:px-0 text-center">
        {/* HEADING */}
        <h2 className="text-white text-3xl md:text-4xl font-semibold mb-4">
          Let’s see what our Client says
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto text-sm md:text-base mb-16">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis.
        </p>

        {/* DESKTOP VIEW */}
        <div className="hidden md:grid grid-cols-3 gap-10 items-center">
          {[-1, 0, 1].map((pos, i) => {
            const data = getCard(pos);
            const active = pos === 0;

            return (
              <div
                className={`transition-all duration-300 ${
                  active ? "scale-105" : "scale-95"
                }`}
              >
                {active ? (
                  /* GRADIENT BORDER */
                  <div
                    className="relative rounded-2xl p-[1.5px] 
                    bg-gradient-to-r from-[#ff5e07] via-[#ff5e07] to-[#8a8a8a]"
                  >
                    <div className="relative bg-[#4a4a4a] rounded-2xl p-10 text-white">
                      {/* IMAGE */}
                      <img
                        src={data.img}
                        alt=""
                        className="absolute -top-10 left-1/2 -translate-x-1/2 
                            w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
                      />

                      <p className="text-sm leading-relaxed mb-6 mt-6 text-center">
                        {data.text}
                      </p>

                      <p className="text-[#ff6a00] font-semibold text-center">
                        {data.name}
                      </p>
                      <p className="text-xs text-gray-300 text-center">
                        {data.role}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* NORMAL CARD */
                  <div className="relative bg-[#4a4a4a]/70 border border-gray-100 rounded-2xl p-10 text-white">
                    <img
                      src={data.img}
                      alt=""
                      className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
                    />

                    <p className="text-sm leading-relaxed mb-6 mt-6">
                      {data.text}
                    </p>

                    <p className="text-primary font-semibold text-center">
                      {data.name}
                    </p>
                    <p className="text-xs text-gray-300 text-center">
                      {data.role}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE VIEW */}
        <div className="md:hidden">
          <div className="relative bg-[#4a4a4a] rounded-2xl p-8 text-white border-2 border-primary">
            <img
              src={testimonials[index].img}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#3b3b3b]"
              alt=""
            />
            <p className="text-sm leading-relaxed mb-6 mt-6">
              {testimonials[index].text}
            </p>
            <p className="text-primary font-semibold text-center">
              {testimonials[index].name}
            </p>
            <p className="text-xs text-gray-300 text-center">
              {testimonials[index].role}
            </p>
          </div>
        </div>

        {/* NAV BUTTONS */}

        <div className="flex justify-center gap-6 mt-14">
          {/* PREV */}
          <button
            onClick={prev}
            className="
      w-12 h-12 rounded-full
      bg-white text-black
      flex items-center justify-center
      hover:bg-[#ff5e07] hover:text-white
      transition
    "
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>

          {/* NEXT */}
          <button
            onClick={next}
            className="
      w-12 h-12 rounded-full
      bg-white text-black
      flex items-center justify-center
      hover:bg-[#ff5e07] hover:text-white
      transition
    "
          >
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
