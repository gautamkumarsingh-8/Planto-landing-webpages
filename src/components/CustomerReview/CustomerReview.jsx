import React from "react";
import { FaStar } from "react-icons/fa";

import review1 from "../../assets/imgb.png";
import review2 from "../../assets/imga.png";
import review3 from "../../assets/imgc.png";

const reviews = [
    {
        id: 1,
        name: "Sophia Williams",
        role: "Plant Lover",
        image: review1,
        review:
            "Absolutely love the quality of these plants! They arrived fresh, healthy, and beautifully packed.",
        rating: 5,
    },
    {
        id: 2,
        name: "James Carter",
        role: "Interior Designer",
        image: review2,
        review:
            "These plants completely changed the look of my home. Excellent service and premium quality!",
        rating: 5,
    },
    {
        id: 3,
        name: "Emma Johnson",
        role: "Nature Enthusiast",
        image: review3,
        review:
            "Fast delivery, amazing packaging, and the plants were even more beautiful than expected.",
        rating: 5,
    },
];

const CustomerReview = () => {
    return (
        <section className="py-20 bg-[#0f1a12]">
            <div className="max-w-7xl mx-auto px-4 md:px-6">

                {/* Heading */}

                <div className="text-center mb-16">
                    <p className="text-green-400 tracking-widest uppercase">
                        Testimonials
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
                        What Our Customers Say
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                        Thousands of happy customers trust Planto for premium indoor plants.
                    </p>
                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {reviews.map((item) => (
                        <div
                            key={item.id}
                            className="group relative overflow-hidden rounded-3xl border border-green-700/20 bg-gradient-to-br from-[#203124] to-[#101915] p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(34,197,94,0.25)]"
                        >
                            {/* Quote */}

                            <div className="absolute -top-5 -right-2 text-[90px] text-green-700/20 font-bold">
                                "
                            </div>

                            {/* Profile */}

                            <div className="flex items-center gap-4 mb-6">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-green-500"
                                />

                                <div>
                                    <h3 className="text-white text-lg font-semibold">
                                        {item.name}
                                    </h3>

                                    <p className="text-green-400 text-sm">
                                        {item.role}
                                    </p>
                                </div>
                            </div>

                            {/* Review */}

                            <p className="text-gray-300 leading-7">
                                {item.review}
                            </p>

                            {/* Stars */}

                            <div className="flex mt-6 gap-1">

                                {[...Array(item.rating)].map((_, index) => (
                                    <FaStar
                                        key={index}
                                        size={18}
                                        fill="#facc15"
                                        color="#facc15"
                                    />
                                ))}

                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomerReview;