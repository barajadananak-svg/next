import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const QuotePage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-3xl font-bold mb-4">Talebiniz Alındı!</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Fiyat teklifi talebiniz bize ulaştı. Ekibimiz en kısa sürede (genellikle 30 dakika içinde) sizinle 0537 409 24 06 numaralı telefondan iletişime geçecektir.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-900"
        >
          Yeni Talep Oluştur
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-primary p-8 text-white text-center">
            <h1 className="text-3xl font-bold mb-2">Ücretsiz Fiyat Teklifi Al</h1>
            <p className="opacity-90">Formu doldurun, size özel taşınma planını ve fiyatını sunalım.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adınız Soyadınız</label>
                <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-shadow" placeholder="Ad Soyad" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Telefon Numaranız</label>
                <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-shadow" placeholder="05XX XXX XX XX" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nereden?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none transition-shadow">
                  <option>Adana (Merkez)</option>
                  <option>Çukurova</option>
                  <option>Seyhan</option>
                  <option>Yüreğir</option>
                  <option>Sarıçam</option>
                  <option>Diğer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nereye?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none transition-shadow">
                  <option>Adana İçi</option>
                  <option>İstanbul</option>
                  <option>Ankara</option>
                  <option>İzmir</option>
                  <option>Diğer Şehir</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Oda Sayısı</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none transition-shadow">
                  <option>1+1</option>
                  <option>2+1</option>
                  <option>3+1</option>
                  <option>4+1</option>
                  <option>Villa / Müstakil</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Taşınma Tarihi</label>
                <input type="date" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none transition-shadow" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Eklemek İstedikleriniz</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none transition-shadow" placeholder="Eşyalarınız hakkında özel detaylar varsa belirtiniz..."></textarea>
            </div>

            <button type="submit" className="w-full bg-secondary hover:bg-amber-500 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-transform hover:scale-[1.01]">
              <Send size={20} />
              Teklif İste
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;