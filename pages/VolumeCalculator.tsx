
import React, { useState } from 'react';
import { Plus, Minus, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ItemType {
  id: string;
  label: string;
  points: number;
}

const ITEMS: ItemType[] = [
  { id: 'koltuk_takimi', label: 'Koltuk Takımı (3+2+1)', points: 12 },
  { id: 'kose_takimi', label: 'Köşe Takımı (L)', points: 10 },
  { id: 'yemek_masasi', label: 'Yemek Masası + 6 Sandalye', points: 8 },
  { id: 'tv_unitesi', label: 'TV Ünitesi', points: 4 },
  { id: 'buzdolabi', label: 'Buzdolabı', points: 4 },
  { id: 'camasir_makinesi', label: 'Çamaşır Makinesi', points: 2 },
  { id: 'bulasik_makinesi', label: 'Bulaşık Makinesi', points: 2 },
  { id: 'cift_kisilik_yatak', label: 'Çift Kişilik Yatak + Baza', points: 10 },
  { id: 'tek_kisilik_yatak', label: 'Tek Kişilik Yatak + Baza', points: 6 },
  { id: 'gardrop_buyuk', label: 'Gardrop (Büyük)', points: 12 },
  { id: 'gardrop_kucuk', label: 'Gardrop (Küçük)', points: 6 },
  { id: 'komodin', label: 'Komodin / Şifonyer', points: 2 },
  { id: 'koli', label: 'Koli (Orta Boy)', points: 0.5 },
];

const VolumeCalculator: React.FC = () => {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  
  const updateCount = (id: string, delta: number) => {
    setCounts(prev => {
      const current = prev[id] || 0;
      const newVal = Math.max(0, current + delta);
      return { ...prev, [id]: newVal };
    });
  };

  const reset = () => setCounts({});

  // Calculate Total Points
  const totalPoints = Object.entries(counts).reduce((acc: number, [id, count]) => {
    const item = ITEMS.find(i => i.id === id);
    const points = item?.points || 0;
    return acc + (Number(count) * points);
  }, 0);

  // Determine Vehicle
  let vehicle = {
    name: "Araç Seçimi İçin Eşya Ekleyin",
    desc: "Lütfen taşınacak eşyaları listeden seçiniz.",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=600"
  };

  if (totalPoints > 0) {
    if (totalPoints < 20) {
      vehicle = {
        name: "Panelvan / Kamyonet",
        desc: "Az miktarda eşya, parça eşya veya 1+0 daireler için uygundur. Şehir içi pratik nakliye aracıdır.",
        image: "https://images.unsplash.com/photo-1566236681024-5d275765691d?auto=format&fit=crop&q=80&w=600"
      };
    } else if (totalPoints < 60) {
      vehicle = {
        name: "Orta Boy Kamyon (Onteker)",
        desc: "Standart 2+1 ve normal eşyalı 3+1 evler için idealdir. Evden eve nakliyatın en çok kullanılan aracıdır.",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600"
      };
    } else {
      vehicle = {
        name: "Büyük Boy Kamyon (Tır/Kırkayak)",
        desc: "4+1, Dubleks, Villa veya çok yoğun eşyalı evler için geniş hacimli araç. Şehirler arası nakliyat için uygundur.",
        image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=600"
      };
    }
  }

  return (
    <div className="pb-16 min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-12 mb-8">
         <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Hacim Hesaplama Aracı</h1>
            <p className="opacity-90 max-w-2xl mx-auto">Eşyalarınızı seçin, size en uygun nakliye aracını otomatik olarak belirleyelim.</p>
         </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Items List */}
          <div className="lg:w-3/5 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
               <h2 className="text-xl font-bold text-gray-800">Eşya Listesi</h2>
               <button 
                onClick={reset}
                className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1 font-medium"
               >
                 <RotateCcw size={14} /> Sıfırla
               </button>
            </div>
            
            <div className="space-y-4">
              {ITEMS.map((item) => {
                const count = counts[item.id] || 0;
                return (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium text-gray-700">{item.label}</span>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => updateCount(item.id, -1)}
                        className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-200 disabled:opacity-50"
                        disabled={count === 0}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center font-bold text-lg text-primary">{count}</span>
                      <button 
                        onClick={() => updateCount(item.id, 1)}
                        className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-primary hover:bg-blue-50"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Result Card (Sticky on Desktop) */}
          <div className="lg:w-2/5">
             <div className="bg-white rounded-xl shadow-lg border-t-4 border-secondary p-6 sticky top-28">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Truck className="text-secondary" /> Önerilen Araç
                </h3>
                
                <div className="mb-6 overflow-hidden rounded-lg">
                   <img src={vehicle.image} alt={vehicle.name} className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-500" />
                </div>

                <h4 className="text-2xl font-bold text-primary mb-2">{totalPoints > 0 ? vehicle.name : "..."}</h4>
                <p className="text-gray-600 mb-6">{vehicle.desc}</p>
                
                {totalPoints > 0 && (
                  <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <div className="flex justify-between items-center mb-1">
                       <span className="text-sm text-gray-600">Tahmini Hacim Skoru:</span>
                       <span className="font-bold text-lg">{totalPoints} Puan</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min(100, (totalPoints / 200) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <Link 
                  to="/teklif-al" 
                  className="block w-full text-center bg-secondary hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-transform hover:scale-[1.02] shadow-md"
                >
                  Bu Araç İçin Fiyat Al
                </Link>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VolumeCalculator;
