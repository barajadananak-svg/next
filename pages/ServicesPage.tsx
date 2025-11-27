
import React from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServicesPage: React.FC = () => {
  return (
    <div className="pb-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-12 mb-12">
        <div className="container mx-auto px-4 text-center">
           <h1 className="text-4xl font-bold mb-2">Hizmetlerimiz</h1>
           <p className="opacity-90 max-w-2xl mx-auto">Adana Nakliye olarak sunduğumuz profesyonel taşımacılık çözümleri.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group flex flex-col">
              <div className="h-56 overflow-hidden relative">
                 <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{service.description}</p>
                <div className="mt-auto">
                  <Link 
                    to={service.link} 
                    className="inline-flex items-center gap-2 text-white bg-secondary px-4 py-2 rounded-lg font-bold hover:bg-orange-600 text-sm transition-colors"
                  >
                    Detayları İncele <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
