
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Phone, ArrowRight } from 'lucide-react';
import { MENU_ITEMS, COMPANY_INFO } from '../constants';

export const ServiceSidebar: React.FC = () => {
  const location = useLocation();
  
  // Find the 'Hizmetler' menu item to get sub-items
  const serviceMenu = MENU_ITEMS.find(item => item.label === 'Hizmetler');

  return (
    <div className="space-y-8 sticky top-24">
      
      {/* Services Menu */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 p-4 border-b border-gray-100">
          <h3 className="font-bold text-lg text-gray-800">Hizmetlerimiz</h3>
        </div>
        <div className="p-2">
          {serviceMenu?.subItems?.map((item, index) => {
             const isActive = location.pathname === item.href;
             return (
              <Link 
                key={index} 
                to={item.href}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors mb-1 ${
                    isActive 
                    ? 'bg-primary text-white' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-secondary'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight size={16} />
              </Link>
             );
          })}
        </div>
      </div>

      {/* Contact Widget */}
      <div className="bg-primary rounded-xl shadow-lg p-6 text-center text-white relative overflow-hidden">
         <div className="relative z-10">
             <h3 className="font-bold text-xl mb-2">Taşınmak mı İstiyorsunuz?</h3>
             <p className="text-blue-100 text-sm mb-6">Hemen bizi arayın veya ücretsiz fiyat teklifi alın.</p>
             
             <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 bg-white text-primary font-bold py-3 px-4 rounded-lg mb-3 hover:bg-blue-50 transition-colors">
                <Phone size={18} /> {COMPANY_INFO.phone}
             </a>
             
             <Link to="/teklif-al" className="flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white text-white font-semibold py-3 px-4 rounded-lg transition-colors">
                Teklif Al <ArrowRight size={18} />
             </Link>
         </div>
         {/* Decoration */}
         <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
         <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>
      </div>

    </div>
  );
};
