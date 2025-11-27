import React from 'react';
import { FAQS } from '../constants';
import { HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FaqPage: React.FC = () => {
  return (
    <div className="pb-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl py-8">
        <div className="text-center mb-12">
          <div className="inline-block p-3 bg-blue-100 text-primary rounded-full mb-4">
             <HelpCircle size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h1>
          <p className="text-gray-600">
            Aklınıza takılan soruların cevaplarını burada bulabilirsiniz. Cevabını bulamadığınız sorular için bizimle iletişime geçin.
          </p>
        </div>

        <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <details key={index} className="bg-white rounded-lg p-6 shadow-sm group border border-gray-200">
                <summary className="font-bold text-lg cursor-pointer flex justify-between items-center list-none text-gray-800 hover:text-primary transition-colors">
                  {faq.question}
                  <span className="transition-transform group-open:rotate-180 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">▼</span>
                </summary>
                <div className="mt-4 text-gray-600 border-t pt-4 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 text-center shadow-lg border-t-4 border-secondary">
          <h3 className="text-2xl font-bold mb-2">Başka Sorunuz mu Var?</h3>
          <p className="text-gray-600 mb-6">Ekibimiz size yardımcı olmaktan mutluluk duyacaktır.</p>
          <div className="flex justify-center gap-4">
             <a href="tel:05374092406" className="bg-primary hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-bold transition-colors">Hemen Ara</a>
             <Link to="/iletisim" className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-bold transition-colors">Mesaj Gönder</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;