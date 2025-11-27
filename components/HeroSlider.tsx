
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1920", // Beyaz Kamyon
    title: "ADANA NAKLİYE",
    subtitle: "Şehirler Arası Güvenli Taşımacılık",
    phone: "0537 409 24 06"
  },
  {
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920", // Mavi Tır
    title: "ASANSÖRLÜ TAŞIMA",
    subtitle: "Yüksek Katlara Hızlı ve Hasarsız Çözüm",
    phone: "0537 409 24 06"
  },
  {
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=1920", // Depo / Yükleme
    title: "OFİS VE BÜRO NAKLİYE",
    subtitle: "İş Yeriniz İçin Profesyonel Lojistik",
    phone: "0537 409 24 06"
  }
];

export const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[500px] md:h-[700px] w-full overflow-hidden bg-gray-900 font-sans group">
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-[10000ms]"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              transform: index === current ? 'scale(1.1)' : 'scale(1.0)'
            }}
          >
             {/* Gradient Overlay for Text Readability */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent"></div>
          </div>

          {/* Content Text */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
               <div className={`max-w-3xl transition-all duration-1000 transform ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-secondary text-white px-3 py-1 text-sm font-bold uppercase tracking-wider rounded-sm">01 ADN 01</span>
                    <span className="text-gray-300 text-sm font-semibold tracking-wide uppercase">Profesyonel Hizmet</span>
                  </div>

                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 leading-tight drop-shadow-2xl tracking-tighter">
                    {slide.title}
                  </h2>
                  
                  <p className="text-xl md:text-3xl text-gray-200 mb-8 font-medium drop-shadow-md border-l-4 border-secondary pl-4">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <Link 
                      to="/teklif-al"
                      className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-orange-500/50 hover:-translate-y-1"
                    >
                      Hemen Fiyat Al <ArrowRight size={20} />
                    </Link>
                    
                    <div className="flex items-center gap-3 text-white">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                            <Phone className="text-white" size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-300 uppercase font-bold">7/24 İletişim</span>
                            <span className="text-2xl font-bold font-mono tracking-tight">{slide.phone}</span>
                        </div>
                    </div>
                  </div>

               </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-secondary text-white p-4 rounded-full backdrop-blur-sm transition-all border border-white/10 z-20 opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-secondary text-white p-4 rounded-full backdrop-blur-sm transition-all border border-white/10 z-20 opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all shadow-sm ${idx === current ? 'bg-secondary w-12' : 'bg-white/50 w-2 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  );
};
