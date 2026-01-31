import React from 'react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
    const services = [
        {
            title: "Wash & Fold",
            description: "Our core service. Clothing is sorted, washed, dried, and neatly folded.",
            price: "$1.50 / lb",
            icon: "👕"
        },
        {
            title: "Dry Cleaning",
            description: "Expert stain removal and pressing for suits, dresses, and delicate items.",
            price: "Itemized Pricing",
            icon: "👔"
        },
        {
            title: "Ironing Only",
            description: "Pressed to perfection. Great for shirts and trousers.",
            price: "$2.00 / item",
            icon: "🔥"
        },
        {
            title: "Bedding & Linens",
            description: "Comforters, sheets, and blankets washed and sanitized.",
            price: "from $15.00",
            icon: "🛏️"
        },
        {
            title: "Shoe Cleaning",
            description: "Deep cleaning for sneakers and boots to make them look new again.",
            price: "from $12.00",
            icon: "👟"
        },
        {
            title: "Leather Care",
            description: "Specialized cleaning and conditioning for leather jackets and bags.",
            price: "from $40.00",
            icon: "🧥"
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Services</h1>
                    <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
                        Comprehensive laundry solutions tailored to your needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>

                <div className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="px-6 py-12 sm:px-12 lg:py-16 lg:px-16 flex flex-col lg:flex-row items-center justify-between">
                        <div className="text-center lg:text-left mb-8 lg:mb-0">
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                                <span className="block">Ready to get started?</span>
                            </h2>
                            <p className="mt-4 text-lg text-gray-500">
                                Schedule your first pickup today and get 20% off with code FRESH20.
                            </p>
                        </div>
                        <div className="flex justify-center">
                            <a href="/book" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 shadow-md">
                                Book Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
