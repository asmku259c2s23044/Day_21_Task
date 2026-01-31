import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
    const featuredServices = [
        {
            title: "Wash & Fold",
            description: "Everyday laundry, washed, dried, and neatly folded.",
            price: "from $1.50/lb",
            icon: "👕"
        },
        {
            title: "Dry Cleaning",
            description: "Professional care for your delicate fabrics and suits.",
            price: "from $5.00/item",
            icon: "👔"
        },
        {
            title: "Express Delivery",
            description: "Same-day pickup and delivery for urgent needs.",
            price: "Extra $10.00",
            icon: "🚛"
        }
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative bg-blue-50 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 bg-blue-50 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Fresh Clothes,</span>{' '}
                                    <span className="block text-blue-600 xl:inline">Zero Stress.</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Premium laundry and dry cleaning delivered to your door. Schedule a pickup in seconds and get back to doing what you love.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link to="/book" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
                                            Book a Pickup
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link to="/services" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10">
                                            View Services
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img
                        className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
                        src="pngtree-washing-machines-in-the-self-service-laundry-image_15872274.jpg"
                        alt="Laundry basket"
                    />
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Why Choose Us</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            A better way to do laundry
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            We take care of the dirty work so you don't have to. Experience the difference.
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 text-3xl mb-4">
                                    ⚡
                                </div>
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Fast Turnaround</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    Standard 24-hour delivery. Same-day service available for those urgent moments.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 text-3xl mb-4">
                                    🌱
                                </div>
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Eco-Friendly</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    We use biodegradable detergents and energy-efficient machines to protect the planet.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 text-3xl mb-4">
                                    🛡️
                                </div>
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Quality Guarantee</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    Not satisfied? We'll re-wash your clothes for free. Your happiness is our priority.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Services */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Popular Services
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredServices.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Link to="/services" className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                            See all services &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
