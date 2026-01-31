import React from 'react';

const ServiceCard = ({ title, description, price, icon }) => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 p-6 flex flex-col h-full">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 text-blue-600 text-2xl">
                {icon || '🧺'}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 mb-4 flex-grow">{description}</p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                <span className="text-lg font-bold text-blue-600">{price}</span>
                <button className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
                    Learn More &rarr;
                </button>
            </div>
        </div>
    );
};

export default ServiceCard;
