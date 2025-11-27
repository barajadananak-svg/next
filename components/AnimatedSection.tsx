import React from 'react';
import { motion } from 'framer-motion';
import { Truck } from 'lucide-react';

export const AnimatedSection: React.FC = () => {
  return (
    <section id="about" className="py-20 overflow-hidden bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Left Text - Coming from Left */}
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="inline-block bg-white px-4 py-1 rounded-full text-secondary font-bold text-sm mb-4 shadow-sm border border-secondary/20">
              HAKKIMIZDA
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
              Adana'nın En Köklü <br/>
              <span className="text-primary">Nakliyat Firması</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Yılların verdiği tecrübe ile evinizi kendi evimiz gibi taşıyoruz. Adana Çukurova bölgesinde başladığımız yolculuğumuzda, binlerce aileyi yeni yuvalarına güvenle ulaştırmanın gururunu yaşıyoruz.
            </p>
            <p className="text-gray-600 mb-8">
              Müşteri memnuniyeti odaklı çalışma prensibimiz, modern araç filomuz ve tecrübeli personelimiz ile taşınma sürecini stresli bir iş olmaktan çıkarıp, keyifli bir başlangıca dönüştürüyoruz.
            </p>
            
            <div className="flex gap-4">
               <div className="text-center p-4 bg-white rounded-lg shadow-sm w-32">
                 <div className="text-3xl font-bold text-primary">15+</div>
                 <div className="text-xs text-gray-500">Yıl Deneyim</div>
               </div>
               <div className="text-center p-4 bg-white rounded-lg shadow-sm w-32">
                 <div className="text-3xl font-bold text-primary">5k+</div>
                 <div className="text-xs text-gray-500">Mutlu Müşteri</div>
               </div>
            </div>
          </motion.div>

          {/* Right Truck - Coming from Right */}
          <motion.div 
            initial={{ x: 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="md:w-1/2 relative"
          >
             {/* Decorative Background Blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white rounded-full opacity-50 blur-3xl -z-10"></div>
             
             {/* Truck Image Visualization */}
             <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800" 
                  alt="Nakliye Kamyonu" 
                  className="rounded-2xl shadow-2xl border-4 border-white z-10 relative transform hover:scale-105 transition-transform duration-500"
                />
                {/* Floating Truck Icon Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -bottom-6 -left-6 bg-secondary text-white p-4 rounded-xl shadow-lg z-20"
                >
                  <Truck size={32} />
                </motion.div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};