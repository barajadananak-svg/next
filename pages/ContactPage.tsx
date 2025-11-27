import React from 'react';
import { COMPANY_INFO } from '../constants';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-primary text-white py-12 mb-12">
         <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-2">İletişim</h1>
            <p className="opacity-90">Bize ulaşın, taşınma sürecinizi planlayalım.</p>
         </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">İletişim Bilgileri</h2>
            <div className="space-y-8">
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Adres</h3>
                    <p className="text-gray-600">{COMPANY_INFO.address}</p>
                    <p className="text-sm text-gray-500 mt-1">Merkez Ofis</p>
                  </div>
               </div>

               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-secondary rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Telefon</h3>
                    <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-primary transition-colors text-lg">
                      {COMPANY_INFO.phone}
                    </a>
                    <p className="text-sm text-gray-500 mt-1">7/24 Ulaşılabilir</p>
                  </div>
               </div>

               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">E-Posta</h3>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-gray-600 hover:text-primary transition-colors">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
               </div>

               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Çalışma Saatleri</h3>
                    <p className="text-gray-600">Pazartesi - Pazar: 08:00 - 20:00</p>
                    <p className="text-sm text-green-600 mt-1 font-semibold">Şu an açığız</p>
                  </div>
               </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 h-64 bg-gray-200 rounded-xl overflow-hidden relative">
               <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                  <span className="text-gray-600 font-semibold flex items-center gap-2">
                    <MapPin /> Google Haritalar Yükleniyor...
                  </span>
               </div>
               {/* Gerçek projede buraya Google Maps Iframe gelecek */}
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3184.872688863674!2d35.334!3d37.045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15288f6a3a3a3a3a%3A0x1a2b3c4d5e6f7g8h!2sBelediye%20Evleri%2C%2001170%20%C3%87ukurova%2FAdana!5e0!3m2!1str!2str!4v1633072800000!5m2!1str!2str" 
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen={true} 
                 loading="lazy"
                 className="absolute inset-0"
               ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
             <h2 className="text-2xl font-bold mb-6">Bize Yazın</h2>
             <form className="space-y-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Adınız Soyadınız</label>
                   <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Ad Soyad" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                   <input type="tel" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="05XX..." />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Konu</label>
                   <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Örn: Ev taşıma fiyatı" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Mesajınız</label>
                   <textarea rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Mesajınız..."></textarea>
                </div>
                <button type="submit" className="w-full bg-secondary text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition-colors shadow-md">
                   Gönder
                </button>
             </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;