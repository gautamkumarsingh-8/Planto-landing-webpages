import React from "react";
import data from "../Data";

const Topselling = () => {
  return (
    <section className="py-16 bg-[#0f1a12]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-center text-white text-3xl md:text-5xl font-bold mb-12">
          Top Selling Plants
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="
              group
              bg-gradient-to-b
              from-[#243526]
              via-[#18251b]
              to-[#101a12]
              rounded-3xl
              overflow-hidden
              border border-white/10
              hover:border-[#9be15d]
              transition-all
              duration-500
              hover:-translate-y-3
              shadow-[0_20px_50px_rgba(0,0,0,0.4)]
              "
            >
              {/* Image */}
              <div className="flex justify-center items-center h-72 overflow-hidden">
                <img
                  src={item.photo}
                  alt={item.title}
                  className="w-52 object-contain transition duration-500 group-hover:scale-110 group-hover:rotate-6"
                />
              </div>

              {/* Content */}
              <div className="px-6 pb-6">
                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  {item.descriptin}
                </p>

                <div className="flex justify-between items-center mt-6">
                  <span className="text-[#9be15d] text-2xl font-bold">
                    {item.price}
                  </span>

                  <button
                    className="
                    px-5
                    py-2.5
                    rounded-full
                    bg-[#9be15d]
                    text-black
                    font-semibold
                    hover:bg-white
                    transition
                    "
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Topselling;