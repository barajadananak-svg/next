import React, { useState } from 'react';
import { Clock, Tag, Award } from 'lucide-react';

const TABS = [
  { id: 'duration', label: 'Evden Eve Nakliyat Süresi', icon: Clock },
  { id: 'prices', label: 'Ev Taşıma Fiyatları', icon: Tag },
  { id: 'company', label: 'Adana Taşıma Şirketi', icon: Award },
];

export const InfoTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('duration');

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      <div className="flex flex-col md:flex-row border-b">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 text-sm md:text-base font-semibold transition-colors
              ${activeTab === tab.id 
                ? 'bg-primary text-white' 
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="p-8 min-h-[300px]">
        {activeTab === 'duration' && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Taşınma Süreci Ne Kadar Sürer?</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Adana Nakliye olarak standart bir 3+1 dairenin paketlenmesi, yüklenmesi ve yeni adrese taşınması genellikle <strong>1 iş günü</strong> içerisinde tamamlanmaktadır.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li><strong>Ekspertiz:</strong> 15-20 dakika (Ücretsiz)</li>
              <li><strong>Paketleme:</strong> 3-4 saat (Eşya yoğunluğuna göre)</li>
              <li><strong>Yükleme:</strong> 2-3 saat (Asansörlü sistem ile)</li>
              <li><strong>Yol:</strong> Mesafeye bağlı</li>
              <li><strong>Kurulum:</strong> 2-3 saat</li>
            </ul>
          </div>
        )}

        {activeTab === 'prices' && (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">2024 Ortalama Nakliye Fiyatları</h3>
            <p className="text-gray-600 mb-6">
              Fiyatlar eşya miktarı, kat sayısı ve mesafeye göre değişmektedir. Aşağıdaki fiyatlar şehir içi (Adana/Çukurova) ortalama başlangıç fiyatlarıdır.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                <div className="font-bold text-lg mb-2">1+1 Daire</div>
                <div className="text-2xl text-secondary font-bold">7.000 ₺ - 10.000 ₺</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                <div className="font-bold text-lg mb-2">2+1 Daire</div>
                <div className="text-2xl text-secondary font-bold">10.000 ₺ - 14.000 ₺</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                <div className="font-bold text-lg mb-2">3+1 Daire</div>
                <div className="text-2xl text-secondary font-bold">14.000 ₺ - 18.000 ₺</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">* Fiyatlar tahmini olup, kesin fiyat için ekspertiz gereklidir.</p>
          </div>
        )}

        {activeTab === 'company' && (
          <div className="animate-fade-in">
             <h3 className="text-2xl font-bold text-gray-800 mb-4">Neden Adana Nakliye?</h3>
             <p className="text-gray-600 mb-4">
               Belediye Evleri, Çukurova merkezli firmamız 15 yıldır Adana halkına güvenilir hizmet sunmaktadır. 
               K3 yetki belgemiz ve uzman kadromuz ile eşyalarınız emin ellerde.
             </p>
             <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> Sigortalı Taşımacılık
                </div>
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> Marangozlu Hizmet
                </div>
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> Asansörlü Araçlar
                </div>
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> Sabit Fiyat Garantisi
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};