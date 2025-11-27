
import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ServiceSidebar } from '../components/ServiceSidebar';
import { SERVICE_DETAILS } from '../constants';
import { CheckCircle2, Star, HelpCircle } from 'lucide-react';
import { CommentsSection } from '../components/CommentsSection';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Find the service data based on the slug
  const data = slug ? SERVICE_DETAILS[slug] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // SEO Handling via useEffect
  useEffect(() => {
    if (data) {
      document.title = data.metaTitle;
      
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', data.metaDescription);

      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.setAttribute('rel', 'canonical');
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute('href', `https://adananakliye.com/hizmetler/${slug}`);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if(ogTitle) ogTitle.setAttribute('content', data.metaTitle);
      
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if(ogDesc) ogDesc.setAttribute('content', data.metaDescription);
      
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if(ogUrl) ogUrl.setAttribute('content', `https://adananakliye.com/hizmetler/${slug}`);

      const ogImage = document.querySelector('meta[property="og:image"]');
      if(ogImage) ogImage.setAttribute('content', data.image);
    }
  }, [data, slug]);

  if (!data) {
    return <Navigate to="/hizmetler" replace />; 
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Content (Left) */}
          <div className="lg:w-2/3">
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                {/* Hero Image */}
                <div className="h-64 md:h-96 relative">
                   <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end">
                      <div className="p-8">
                         <div className="inline-block bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
                           Adana Nakliye Hizmeti
                         </div>
                         <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{data.title}</h1>
                         <p className="text-gray-200 text-lg">{data.subtitle}</p>
                      </div>
                   </div>
                </div>

                {/* Content */}
                <div className="p-8">
                   {/* Features Grid */}
                   <div className="grid md:grid-cols-2 gap-4 mb-8 bg-blue-50 p-6 rounded-xl border-l-4 border-primary">
                      {data.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                           <CheckCircle2 className="text-secondary shrink-0" size={20} />
                           {feature}
                        </div>
                      ))}
                   </div>

                   {/* Text Content */}
                   <div 
                     className="prose prose-lg max-w-none text-gray-600 prose-headings:text-gray-900 prose-a:text-primary prose-strong:text-primary"
                     dangerouslySetInnerHTML={{ __html: data.content }}
                   />
                </div>
             </div>

             {/* Service FAQ Section (Replaces Featured Box) */}
             {data.faqs && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8">
                   <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                     <HelpCircle className="text-secondary" /> {data.title} Hakkında Sıkça Sorulanlar
                   </h3>
                   <div className="space-y-4">
                      {data.faqs.map((faq, index) => (
                        <details key={index} className="bg-gray-50 rounded-lg p-4 group open:bg-blue-50 transition-colors">
                           <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-gray-800">
                              {faq.question}
                              <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                           </summary>
                           <p className="mt-3 text-gray-600 leading-relaxed border-t border-gray-200 pt-3">
                              {faq.answer}
                           </p>
                        </details>
                      ))}
                   </div>
                </div>
             )}

             {/* Gallery Section */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Star className="text-secondary fill-secondary" size={20}/> Görseller
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition cursor-pointer hover:scale-105 duration-300" alt="Adana Nakliye Araç" />
                  <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition cursor-pointer hover:scale-105 duration-300" alt="Adana Ev Taşıma" />
                  <img src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition cursor-pointer hover:scale-105 duration-300" alt="Asansörlü Nakliyat" />
                  <div className="rounded-lg h-24 w-full bg-gray-100 flex items-center justify-center text-sm text-gray-500 cursor-pointer hover:bg-gray-200 transition">
                    +5 Fotoğraf
                  </div>
                </div>
             </div>

             {/* Comments Section */}
             <CommentsSection title={`${data.title} Yorumları`} />

          </div>

          {/* Sidebar (Right) */}
          <div className="lg:w-1/3">
             <ServiceSidebar />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
