
import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { InfoTabs } from '../components/InfoTabs';
import { AnimatedSection } from '../components/AnimatedSection';
import { SERVICES, BLOG_POSTS, SERVICE_AREAS } from '../constants';
import { CheckCircle, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CommentsSection } from '../components/CommentsSection';
import { AnnouncementBar } from '../components/AnnouncementBar';

const Home: React.FC = () => {
  return (
    <div className="pb-0">
      <HeroSlider />

      {/* Main SEO Article Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 border-l-8 border-secondary pl-6">
                Adana Nakliye Hizmetlerinde<br /> <span className="text-primary">Profesyonel Çözümler</span>
              </h2>
              
              <div className="prose lg:prose-lg text-gray-600 space-y-4 text-justify">
                <p>
                  <strong>Adana Nakliye</strong>, Çukurova Belediye Evleri merkezli ofisiyle, yıllardır Adana ve çevre illerde evden eve nakliyat sektörünün öncüsü konumundadır. Taşınma süreci, hem fiziksel hem de zihinsel olarak yorucu olabilir; ancak doğru nakliye firması ile çalışmak, bu süreci keyifli bir başlangıca dönüştürür.
                </p>
                <p>
                  Firmamız, sadece eşyalarınızı bir yerden bir yere taşımakla kalmaz, aynı zamanda <strong>ambalajlama, demontaj, montaj ve sigortalama</strong> işlemlerini de profesyonel ekibiyle üstlenir. <em>Adana evden eve nakliyat</em> denildiğinde akla ilk gelen firma olmamızın sebebi, müşteri memnuniyetine verdiğimiz önem ve şeffaf fiyat politikamızdır.
                </p>
                <h3 className="text-2xl font-bold text-gray-800 mt-6">Neden Bizi Tercih Etmelisiniz?</h3>
                <p>
                  Sektördeki teknolojik gelişmeleri yakından takip eden Adana Nakliye, <strong>asansörlü taşımacılık</strong> sistemleri sayesinde, eşyalarınızı bina merdivenlerine değdirmeden, balkon veya pencerelerden güvenle transfer eder. Bu yöntem, hem eşyalarınızın zarar görme riskini sıfıra indirir hem de taşınma süresini yarı yarıya kısaltır.
                </p>
                <p>
                  Çukurova, Seyhan, Yüreğir ve Sarıçam başta olmak üzere Adana'nın tüm ilçelerine ve Türkiye'nin 81 iline şehirler arası nakliyat hizmeti sunuyoruz. Eşyalarınız bizimle güvende.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-blue-50 text-blue-800 px-4 py-2 rounded-full font-semibold">
                  <ShieldCheck size={20} /> Sigortalı Taşımacılık
                </div>
                <div className="flex items-center gap-2 bg-orange-50 text-orange-800 px-4 py-2 rounded-full font-semibold">
                  <MapPin size={20} /> Tüm Türkiye'ye Servis
                </div>
              </div>
            </div>

            {/* Sidebar / Quick Form Teaser */}
            <div className="md:w-1/3 w-full">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm sticky top-24">
                <h3 className="text-xl font-bold mb-4">Hızlı İletişim</h3>
                <p className="text-gray-500 mb-6 text-sm">Hemen arayın veya teklif isteyin, taşınma planınızı bugün yapalım.</p>
                
                <a href="tel:05374092406" className="flex items-center justify-center w-full bg-primary text-white py-3 rounded-lg font-bold mb-3 hover:bg-blue-700 transition-colors">
                  📞 0537 409 24 06
                </a>
                <Link to="/teklif-al" className="flex items-center justify-center w-full bg-white border-2 border-secondary text-secondary py-3 rounded-lg font-bold hover:bg-secondary hover:text-white transition-colors">
                  Teklif Al
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid with Cards */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-secondary font-bold tracking-wider text-sm uppercase">Hizmetlerimiz</span>
            <h2 className="text-3xl font-bold mt-2 text-gray-900">Neler Sunuyoruz?</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group">
                <div className="h-48 overflow-hidden relative">
                   <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{service.description}</p>
                  <Link 
                    to={service.link} 
                    className="inline-flex items-center gap-2 text-secondary font-bold hover:text-orange-600 text-sm"
                  >
                    Detaylı Bilgi <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Section (New) */}
      <section className="py-12 bg-white border-t border-gray-100">
         <div className="container mx-auto px-4">
            <div className="text-center mb-8">
               <h3 className="text-2xl font-bold text-gray-900">Adana Hizmet Bölgelerimiz</h3>
               <p className="text-gray-500 mt-2">Şehrin her noktasına uzman nakliye hizmeti götürüyoruz.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
               {SERVICE_AREAS.map((area, index) => (
                  <Link 
                    key={index} 
                    to={area.link} 
                    className="flex items-center gap-2 px-6 py-3 bg-gray-50 hover:bg-primary hover:text-white rounded-full text-gray-700 font-medium transition-colors border border-gray-200"
                  >
                     <MapPin size={16} /> {area.name}
                  </Link>
               ))}
            </div>
         </div>
      </section>

      {/* Tabs & Feature Section */}
      <section className="py-16 bg-blue-50/50">
        <div className="container mx-auto px-4">
           <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/2">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-4">Detaylı Bilgiler</h2>
                  <p className="text-gray-600">Taşınma süreci hakkında merak ettiğiniz tüm detaylar burada.</p>
                </div>
                <InfoTabs />
              </div>
              <div className="lg:w-1/2 flex flex-col justify-center">
                 <div className="bg-primary rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group">
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-4">Özel Fırsat</h3>
                      <p className="mb-6 text-blue-100">Bu ay yapacağınız erken rezervasyonlarda %15 indirim fırsatını kaçırmayın.</p>
                      <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-2"><CheckCircle size={18} className="text-secondary" /> Ücretsiz Ekspertiz</li>
                        <li className="flex items-center gap-2"><CheckCircle size={18} className="text-secondary" /> Ücretsiz Ambalajlama</li>
                        <li className="flex items-center gap-2"><CheckCircle size={18} className="text-secondary" /> Sigorta Dahil</li>
                      </ul>
                      <Link to="/teklif-al" className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                        Hemen Fiyat Al
                      </Link>
                    </div>
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Animated About Section */}
      <AnimatedSection />

      {/* Interactive Comments Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Müşteri Yorumları</h2>
            <p className="text-gray-600 mt-2">Hizmet alan gerçek müşterilerimizin deneyimleri.</p>
          </div>
          <CommentsSection />
        </div>
      </section>

      {/* Blog Highlights */}
      <section id="blog" className="py-16 bg-white">
         <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-secondary font-bold text-sm">BLOG</span>
                <h2 className="text-3xl font-bold">Öne Çıkan Yazılar</h2>
              </div>
              {/* <a href="#" className="hidden md:flex items-center gap-1 text-primary font-semibold hover:underline">Tümünü Gör <ArrowRight size={16}/></a> */}
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {BLOG_POSTS.map((post) => (
                 <article key={post.id} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
                    <div className="overflow-hidden h-48 relative">
                       <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">{post.excerpt}</p>
                      <Link 
                        to={`/blog/${post.id}`} 
                        className="inline-flex items-center gap-1 text-secondary font-bold text-sm hover:underline mt-auto"
                      >
                        Devamı <ArrowRight size={14} />
                      </Link>
                    </div>
                 </article>
               ))}
            </div>
         </div>
      </section>

      {/* Announcement Bar (Between Blog and Footer/CTA) */}
      <AnnouncementBar />

      {/* CTA Section */}
      <section className="bg-gray-900 py-20 text-center text-white relative overflow-hidden">
         <div className="relative z-10 container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-6">Taşınmaya Hazır mısınız?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Profesyonel ekibimizden hemen ücretsiz fiyat teklifi alın, taşınma sürecini kolaylaştırın.
            </p>
            <div className="flex justify-center gap-4">
              <Link 
                to="/teklif-al" 
                className="inline-block bg-secondary hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full shadow-lg transform transition hover:scale-105"
              >
                Hemen Teklif Al
              </Link>
              <Link 
                to="/iletisim" 
                className="inline-block bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-10 rounded-full shadow-lg transition-colors"
              >
                Bize Ulaşın
              </Link>
            </div>
         </div>
         <div className="absolute inset-0 bg-blue-900/20"></div>
      </section>
    </div>
  );
};

export default Home;
