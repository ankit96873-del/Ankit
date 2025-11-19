
import React from 'react';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-serif text-amber-400">Our Services</h1>
        <p className="mt-2 text-lg text-gray-300">Premium care for your hair and soul.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <div key={service.name} className="bg-gray-800 p-6 rounded-lg shadow-lg text-center flex flex-col items-center transform transition-transform hover:scale-105 duration-300">
            <div className="p-4 bg-amber-500/10 rounded-full mb-4">
                <service.icon className="h-10 w-10 text-amber-400"/>
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">{service.name}</h3>
            <p className="text-gray-400 flex-grow">{service.description}</p>
            <p className="text-xl font-bold text-amber-400 mt-4">{service.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
