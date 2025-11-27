
import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ServiceSidebar } from '../components/ServiceSidebar';
import { AREA_DETAILS, SERVICE_AREAS } from '../constants';
import { MapPin, Users, Truck, Info, Star, ChevronRight } from 'lucide-react';
import { CommentsSection } from '../components/CommentsSection';

const AreaDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? AREA_DETAILS[slug] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // SEO Handling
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
      linkCanonical.setAttribute('href', `https://adananakliye.com/bolgeler/${slug}`);
    }
  }, [data, slug]);

  if (!data) {
    return <Navigate to="/" replace />; 
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Content (Left) */}
          <div className="lg:w-2/3">
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                {/* Hero */}
                <div className="h-64 relative">
                   <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/60 flex items-end">
                      <div className="p-8 text-white">
                         <div className="flex items-center gap-2 text-secondary font-bold mb-2">
                            <MapPin size={18} /> HİZMET BÖLGESİ
                         </div>
                         <h1 className="text-3xl md:text-4xl font-bold mb-2">{data.title}</h1>
                         <p className="text-gray-200">{data.subtitle}</p>
                      </div>
                   </div>
                </div>

                {/* District Stats Info */}
                <div className="grid grid-cols-3 border-b border-gray-100 bg-blue-50/50">
                    <div className="p-4 text-center border-r border-gray-200">
                        <Users className="mx-auto text-primary mb-1" size={20} />
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Nüfus</div>
                        <div className="font-bold text-gray-800">{data.districtInfo.population}</div>
                    </div>
                    <div className="p-4 text-center border-r border-gray-200">
                        <MapPin className="mx-auto text-primary mb-1" size={20} />
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Merkeze</div>
                        <div className="font-bold text-gray-800">{data.districtInfo.distance}</div>
                    </div>
                    <div className="p-4 text-center">
                        <Truck className="mx-auto text-primary mb-1" size={20} />
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Araç Tipi</div>
                        <div className="font-bold text-gray-800">{data.districtInfo.transportType}</div>
                    </div>
                </div>

                {/* Article Content */}
                <div className="p-8">
                   <div 
                     className="prose prose-lg max-w-none text-gray-600 prose-headings:text-gray-900 prose-a:text-secondary prose-a:font-bold prose-a:no-underline hover:prose-a:underline"
                     dangerouslySetInnerHTML={{ __html: data.content }}
                   />
                   
                   <div className="mt-8 bg-orange-50 border-l-4 border-secondary p-4 flex gap-4 items-start">
                      <Info className="text-secondary shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-900">Biliyor musunuz?</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {data.title} hizmetimizde kullandığımız tüm araçlar kapalı kasa olup, eşyalarınız toz ve yağmurdan etkilenmez.
                        </p>
                      </div>
                   </div>
                </div>
             </div>

             {/* Mini Gallery */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Star className="text-secondary fill-secondary" size={20}/> Bölge Çalışmalarımız
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition" alt="Nakliye 1" />
                  <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition" alt="Nakliye 2" />
                  <img src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=300" className="rounded-lg h-24 w-full object-cover hover:opacity-90 transition" alt="Nakliye 3" />
                  <div className="rounded-lg h-24 w-full bg-gray-100 flex items-center justify-center text-sm text-gray-500 font-medium">
                     +12 Referans
                  </div>
                </div>
             </div>

             {/* Comments */}
             <CommentsSection title={`${data.title.split(' ')[0]} Nakliye Yorumları`} />
          </div>

          {/* Sidebar (Right) */}
          <div className="lg:w-1/3">
             <ServiceSidebar />
             
             {/* LIST STYLE AREA WIDGET */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-8 sticky top-[500px] overflow-hidden">
                <div className="bg-gray-50 p-4 border-b border-gray-100">
                  <h4 className="font-bold text-gray-800">Diğer Hizmet Bölgeleri</h4>
                </div>
                <div className="divide-y divide-gray-100">
                   {SERVICE_AREAS.filter(area => !area.link.includes(slug)).map((area, idx) => (
                     <Link 
                        key={idx} 
                        to={area.link} 
                        className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors flex justify-between items-center"
                     >
                       <span>{area.name}</span>
                       <ChevronRight size={14} className="text-gray-400" />
                     </Link>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaDetail;
