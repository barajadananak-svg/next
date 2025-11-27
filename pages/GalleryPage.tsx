import React from 'react';

const IMAGES = [
  { url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800", title: "Modern Paketleme" },
  { url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800", title: "Salon Taşıma" },
  { url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800", title: "Ofis Nakliyat" },
  { url: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=800", title: "Asansörlü Sistem" },
  { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", title: "Kurumsal Taşıma" },
  { url: "https://images.unsplash.com/photo-1595246140625-573b715e11d3?auto=format&fit=crop&q=80&w=800", title: "Güvenli İstifleme" },
];

const GalleryPage: React.FC = () => {
  return (
    <div className="pb-16 min-h-screen bg-gray-50">
       <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Galeri</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hizmet kalitemizi yansıtan çalışma anlarımızdan ve araç filomuzdan kareler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((img, index) => (
            <div key={index} className="group relative overflow-hidden rounded-xl shadow-md bg-white h-64 cursor-pointer">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg border border-white px-4 py-2 rounded">
                  {img.title}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
           <p className="text-gray-500 text-sm">Daha fazla görsel ve güncel çalışmalarımız için Instagram sayfamızı takip edebilirsiniz.</p>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;