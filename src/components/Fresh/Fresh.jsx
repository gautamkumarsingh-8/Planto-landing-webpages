import React from 'react'
import imgf from "../../assets/imgf.png";
const Fresh = () => {
    return (
        <section className="py-14 md:py-20 bg-[#0f1a12] text-white">
            <div className="max-w-7xl mx-auto px-3 md:px-6">

                {/* Card */}
                <div
                    className="
              relative
             ` bg-gradient-to-br`
              from-[#243526]
              via-[#18251b]
              to-[#101a12]
              rounded-[30px]
              md:rounded-[40px]
              border
              border-white/10
              shadow-[0_25px_60px_rgba(0,0,0,.45)]
              overflow-hidden
              px-3
              md:px-10
              py-8
              md:py-10
              "
                >

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">

                        {/* Content */}

                        <div className="md:w-1/2 text-center md:text-left">

                            <p className="uppercase tracking-[4px] text-green-400 text-xs mb-3">
                                Trending Plant
                            </p>

                            <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                                For Fresh Decs Ai Plat
                            </h2>

                            <p className="text-gray-300 mt-5 leading-7 text-sm md:text-base">
                                Bring nature into your workspace with this beautiful indoor
                                plant. It purifies the air, improves your mood and gives a
                                premium modern look to your desk.
                            </p>

                            <h3 className="text-2xl md:text-3xl font-bold text-green-400 mt-6">
                               Rs. 579/-
                            </h3>

                            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">

                                <button
                                    className="
                      px-6
                      md:px-8
                      py-2.5
                      md:py-3
                      rounded-full
                      bg-green-500
                      hover:bg-green-600
                      transition
                      font-semibold
                      "
                                >
                                    Explore
                                </button>

                                <button
                                    className="
                      px-6
                      md:px-8
                      py-2.5
                      md:py-3
                      rounded-full
                      border
                      border-green-500
                      hover:bg-green-500
                      transition
                      font-semibold
                      "
                                >
                                    Add Cart
                                </button>

                            </div>

                        </div>
                        {/* Image */}
                        <div className="md:w-1/2 flex justify-center">

                            <img
                                src={imgf}
                                alt="Plant"
                                className="
                  `  w-[180px]`
                   ` sm:w-[220px]`
                    `md:w-[320px]`
                    `lg:w-[380px]`
                    object-contain
                    drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]
                    hover:scale-105
                    transition
                    duration-500
                    "
                            />

                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Fresh