import React from "react";
import { IoPlayCircleOutline } from "react-icons/io5";
import rose from "../../assets/rose.png";
import { motion } from "framer-motion";
const Hero = () => {
    return (
        <section className="min-h-screen flex items-center py-27 ">
            <div className="max-w-7xl mx-auto px-3 md:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

                {/* Left Content */}
                <div className="space-y-7">
                    <h1 className="text-5xl md:text-7xl font-bold leading-[1.1]">
                        Breathe
                        <span className="text-[#7ed957]">Natural</span>
                    </h1>

                    <p className="text-gray-300 text-lg leading-8 max-w-lg">
                        Bring freshness and greenery into your home with our
                        premium indoor plants. Beautiful, healthy and delivered
                        directly to your doorstep.
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                        <button className="px-8 py-3 rounded-xl bg-[#7ed957] text-black font-semibold hover:bg-[#68c847] duration-300">
                            Explore Plants
                        </button>

                        <button className="flex items-center gap-2 text-lg hover:text-[#7ed957] duration-300">
                            <IoPlayCircleOutline className="text-4xl" />
                            Watch Video
                        </button>
                    </div>
                </div>

                {/* Right Card */}
                <div className="flex justify-center">
                    <div
                        className="
              relative
              w-[340px]
              md:w-[390px]
              h-[470px]
              rounded-[38px]
              bg-gradient-to-b
              from-[#233425]
              via-[#1b2a1f]
              to-[#101a12]
              border
              border-white/10
              shadow-[0_25px_60px_rgba(0,0,0,0.45)]
              overflow-hidden
              p-6
            "
                    >
                        {/* Glow */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-56 bg-[#7ed957]/20 blur-[90px] rounded-full"></div>

                        {/* Plant Image */}
                        <div className="relative z-10 flex justify-center mt-2">
                            <motion.img
                                animate={{
                                      rotate: [-8, 8, -8],
                                }}
                                transition={{
                                   duration: 3,
    repeat: Infinity,
    ease: "easeInOut",   // Smooth rotation
                                }}
                                src={rose}
                                alt="Plant"
                                className="w-[240px] md:w-[330px]  object-contain drop-shadow-[0_25px_35px_rgba(126,217,87,0.45)]"
                            />
                        </div>

                        {/* Text */}
                        <div className=" absolute top-50 md:top-56 text-center mt-5">
                            <p className="text-[#7ed957] uppercase tracking-[4px] text-xs">
                                Trending Plant
                            </p>

                            <h2 className="text-3xl font-bold mt-3">
                                House Plant
                            </h2>

                            <p className="text-gray-400 text-sm leading-6 mt-3 px-3">
                                Beautiful indoor plant with fresh green leaves that
                                brings a peaceful and natural vibe to your home.
                            </p>
                        </div>

                        {/* Bottom */}
                        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Price</p>
                                <h3 className="text-3xl font-bold">$39.99</h3>
                            </div>

                            <button className="px-6 py-3 rounded-xl bg-[#7ed957] text-black font-semibold hover:bg-[#68c847] hover:scale-105 duration-300">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;