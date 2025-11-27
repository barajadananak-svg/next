
import React from 'react';
import { Megaphone, Truck, Tag } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 py-3 overflow-hidden border-y-4 border-white shadow-lg relative z-20">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')] opacity-10"></div>
      
      {/* Container for the scrolling text */}
      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="animate-marquee flex items-center gap-16 text-white font-bold text-lg tracking-wide px-4">
          
          <span className="flex items-center gap-2">
            <Megaphone className="fill-yellow-400 text-yellow-800" /> 
            ŞEHİT VE GAZİ AİLELERİNE %20 İNDİRİM!
          </span>
          
          <span className="text-red-200 text-sm">●</span>

          <span className="flex items-center gap-2">
            <Truck className="text-secondary" /> 
            ADANA - İSTANBUL - İZMİR HAFTALIK DÜZENLİ SEFERLERİMİZ BAŞLAMIŞTIR
          </span>

          <span className="text-red-200 text-sm">●</span>

          <span className="flex items-center gap-2">
            <Tag className="text-yellow-400" /> 
            ERKEN REZERVASYONDA %15 FİYAT AVANTAJI FIRSATINI KAÇIRMAYIN
          </span>

          <span className="text-red-200 text-sm">●</span>
           
           {/* Duplicate for seamless loop */}
           <span className="flex items-center gap-2">
            <Megaphone className="fill-yellow-400 text-yellow-800" /> 
            ŞEHİT VE GAZİ AİLELERİNE %20 İNDİRİM!
          </span>
          
          <span className="text-red-200 text-sm">●</span>

          <span className="flex items-center gap-2">
            <Truck className="text-secondary" /> 
            ADANA - İSTANBUL - İZMİR HAFTALIK DÜZENLİ SEFERLERİMİZ BAŞLAMIŞTIR
          </span>

          <span className="text-red-200 text-sm">●</span>

          <span className="flex items-center gap-2">
            <Tag className="text-yellow-400" /> 
            ERKEN REZERVASYONDA %15 FİYAT AVANTAJI FIRSATINI KAÇIRMAYIN
          </span>

        </div>
      </div>
      
      <style>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        /* Mobile adjustment */
        @media (max-width: 768px) {
           .animate-marquee {
            animation: marquee 15s linear infinite;
          }
        }
      `}</style>
    </div>
  );
};
