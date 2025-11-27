
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronDown, Facebook, Instagram, Twitter } from 'lucide-react';
import { COMPANY_INFO, MENU_ITEMS } from '../constants';
import { Breadcrumbs } from './Breadcrumbs';

// Floating Action Buttons (Bottom Left)
const FloatingWidgets: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-4">
       {/* WhatsApp Button - Original SVG */}
       <a 
         href={`https://wa.me/90${COMPANY_INFO.phone.replace(/\s/g, '').substring(1)}`} 
         target="_blank" 
         rel="noopener noreferrer"
         className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce-subtle hover:shadow-[#25D366]/50 p-3"
         title="WhatsApp'tan Yazın"
       >
         <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
         </svg>
       </a>
       
       {/* Call Button */}
       <a 
         href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} 
         className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-primary/50"
         title="Hemen Arayın"
       >
         <Phone size={28} />
       </a>
    </div>
  );
};

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className={`hidden md:block container mx-auto px-4 mb-2 transition-opacity ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="flex justify-between text-sm text-gray-600 bg-gray-100/80 p-2 rounded-lg backdrop-blur-sm">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><MapPin size={14} /> {COMPANY_INFO.address}</span>
            <span className="flex items-center gap-1"><Phone size={14} /> {COMPANY_INFO.phone}</span>
          </div>
          <div className="flex gap-2">
            <span>Haftanın her günü 7/24 hizmetinizdeyiz</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${scrolled ? 'bg-secondary' : 'bg-secondary'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="13" x="4" y="5" rx="2" /><path d="M16 2v3" /><path d="M8 2v3" /><path d="M4 10h16" /></svg>
            </div>
            <span className={`drop-shadow-md md:drop-shadow-none ${scrolled ? 'text-primary' : 'text-white'}`}>Adana Nakliye</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {MENU_ITEMS.map((item, index) => (
              <div key={index} className="relative group">
                <Link 
                  to={item.href} 
                  className={`font-medium hover:text-secondary transition-colors flex items-center gap-1 ${scrolled ? 'text-gray-700' : 'text-white drop-shadow-md'}`}
                >
                  {item.label}
                  {item.subItems && <ChevronDown size={14} />}
                </Link>
                {item.subItems && (
                  <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                    {item.subItems.map((sub, subIndex) => (
                      <Link 
                        key={subIndex} 
                        to={sub.href} 
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-secondary"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link 
              to="/teklif-al" 
              className="bg-secondary hover:bg-orange-600 text-white px-5 py-2 rounded-full font-bold transition-transform hover:scale-105 shadow-lg"
            >
              Teklif Al
            </Link>
          </nav>

          <button 
            className={`md:hidden ${scrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} className={scrolled ? 'text-gray-800' : 'text-white'} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t h-screen pb-20 overflow-y-auto">
          <div className="flex flex-col p-4">
            {MENU_ITEMS.map((item, index) => (
              <div key={index} className="py-2 border-b border-gray-100 last:border-0">
                {item.subItems ? (
                  <>
                     <div className="text-lg font-medium text-gray-800">{item.label}</div>
                     <div className="pl-4 mt-2 border-l-2 border-gray-200">
                        {item.subItems.map((sub, subIndex) => (
                          <Link key={subIndex} to={sub.href} className="block py-2 text-gray-600 hover:text-primary">
                            {sub.label}
                          </Link>
                        ))}
                     </div>
                  </>
                ) : (
                  <Link to={item.href} className="block text-lg font-medium text-gray-800">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link to="/teklif-al" className="mt-4 bg-secondary text-white text-center py-3 rounded-lg font-bold">
              Hemen Teklif Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Adana Nakliye</h3>
            <p className="mb-4">Adana'nın güvenilir nakliye firması. Profesyonel ekip, sigortalı taşımacılık ve modern araç filosuyla hizmetinizdeyiz.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Hızlı Erişim</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-secondary">Anasayfa</Link></li>
              <li><Link to="/hakkimizda" className="hover:text-secondary">Hakkımızda</Link></li>
              <li><Link to="/hacim-hesaplama" className="hover:text-secondary">Hacim Hesaplama</Link></li>
              <li><Link to="/galeri" className="hover:text-secondary">Galeri</Link></li>
              <li><Link to="/teklif-al" className="hover:text-secondary">Teklif Al</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Hizmetler</h4>
            <ul className="space-y-2">
              <li><Link to="/hizmetler/evden-eve-nakliyat" className="hover:text-secondary">Evden Eve Nakliyat</Link></li>
              <li><Link to="/hizmetler/ofis-tasima" className="hover:text-secondary">Ofis Taşıma</Link></li>
              <li><Link to="/hizmetler/asansorlu-nakliyat" className="hover:text-secondary">Asansörlü Taşıma</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-4">İletişim</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-secondary shrink-0" size={20} />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}>{COMPANY_INFO.phone}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 Adana Nakliye. Tüm hakları saklıdır.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <Link to="/admin" className="text-gray-600 hover:text-gray-400">Yönetim Paneli (Demo)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FloatingWidgets />
      <div className={pathname === '/' ? '' : 'pt-20'}>
        <Breadcrumbs />
        <main className="flex-grow">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};
