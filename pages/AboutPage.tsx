import React from 'react';
import { AnimatedSection } from '../components/AnimatedSection';
import { Target, Users, Shield, Award } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pb-16">
      {/* Header Banner */}
      <div className="bg-gray-900 text-white py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">15 yıllık tecrübe ile Adana'nın en güvenilir nakliye çözümleri.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-12 mb-20">
          <div className="md:w-1/2">
             <h2 className="text-secondary font-bold tracking-wider text-sm mb-2">BİZ KİMİZ?</h2>
             <h3 className="text-3xl font-extrabold text-gray-900 mb-6">Adana Nakliye Olarak Güven Taşıyoruz</h3>
             <p className="text-gray-600 leading-relaxed mb-4">
               2009 yılında Adana Çukurova'da "müşteri memnuniyeti" ilkesiyle kurulan firmamız, kısa sürede bölgenin en çok tercih edilen nakliyat firmalarından biri haline gelmiştir. Belediye Evleri Mahallesindeki merkez ofisimiz ve geniş araç filomuzla hizmet vermekteyiz.
             </p>
             <p className="text-gray-600 leading-relaxed mb-4">
               Sadece eşya taşımıyor, müşterilerimizin anılarını ve değerlerini yeni yuvalarına ulaştırıyoruz. Eğitimli personelimiz, marangoz ustalarımız ve son teknoloji asansörlü taşıma araçlarımız ile sıfır hata prensibiyle çalışıyoruz.
             </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
             <div className="bg-gray-100 rounded-lg p-6 text-center hover:bg-white hover:shadow-lg transition-all">
                <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="font-bold text-xl">15+</div>
                <div className="text-gray-500 text-sm">Uzman Personel</div>
             </div>
             <div className="bg-gray-100 rounded-lg p-6 text-center hover:bg-white hover:shadow-lg transition-all">
                <Target className="w-10 h-10 text-secondary mx-auto mb-3" />
                <div className="font-bold text-xl">81</div>
                <div className="text-gray-500 text-sm">İl Hizmeti</div>
             </div>
             <div className="bg-gray-100 rounded-lg p-6 text-center hover:bg-white hover:shadow-lg transition-all">
                <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="font-bold text-xl">%100</div>
                <div className="text-gray-500 text-sm">Sigortalı Taşıma</div>
             </div>
             <div className="bg-gray-100 rounded-lg p-6 text-center hover:bg-white hover:shadow-lg transition-all">
                <Award className="w-10 h-10 text-secondary mx-auto mb-3" />
                <div className="font-bold text-xl">5000+</div>
                <div className="text-gray-500 text-sm">Mutlu Müşteri</div>
             </div>
          </div>
        </div>

        {/* Reuse the animated truck section for visual impact */}
        <AnimatedSection />

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <div className="bg-blue-50 p-8 rounded-2xl border-l-4 border-primary">
            <h3 className="text-2xl font-bold mb-4 text-primary">Misyonumuz</h3>
            <p className="text-gray-700">
              Müşterilerimizin taşınma sürecindeki stresini en aza indirerek, güvenli, hızlı ve ekonomik çözümler sunmak. Nakliye sektöründeki standartları yükselterek kaliteli hizmeti herkes için ulaşılabilir kılmak.
            </p>
          </div>
          <div className="bg-orange-50 p-8 rounded-2xl border-l-4 border-secondary">
            <h3 className="text-2xl font-bold mb-4 text-secondary">Vizyonumuz</h3>
            <p className="text-gray-700">
              Teknolojik altyapısını sürekli yenileyen, Adana'dan doğup Türkiye markası haline gelen, lojistik ve evden eve nakliyat sektörünün lider kuruluşu olmak.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;