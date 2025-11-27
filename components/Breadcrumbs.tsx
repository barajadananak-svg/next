
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { BREADCRUMB_MAP, BLOG_POSTS, SERVICE_DETAILS, AREA_DETAILS } from '../constants';

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  
  if (location.pathname === '/') return null;

  const pathnames = location.pathname.split('/').filter((x) => x);
  
  // Title Resolver Function
  const getReadableTitle = (value: string, index: number, arr: string[]) => {
    // Özel Durum: Blog Detay Sayfası (ID yerine Başlık)
    // Eğer bir önceki segment 'blog' ise ve bu segment sayısal bir ID ise
    if (index > 0 && arr[index - 1] === 'blog') {
        const postId = parseInt(value);
        if (!isNaN(postId)) {
            const post = BLOG_POSTS.find(p => p.id === postId);
            if (post) return post.title; // ID yerine Başlığı döndür
        }
    }

    // Harita Kontrolü
    if (BREADCRUMB_MAP[value]) return BREADCRUMB_MAP[value];

    // Hizmet Sayfaları Kontrolü
    const service = Object.values(SERVICE_DETAILS).find(s => s.slug === value);
    if (service) return service.title;

    // Bölge Sayfaları Kontrolü
    const area = Object.values(AREA_DETAILS).find(a => a.slug === value);
    if (area) return area.title;

    // Fallback: Tireleri boşluğa çevir ve Baş Harfleri Büyüt
    return value.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const lastPath = pathnames[pathnames.length - 1];
  const pageTitle = getReadableTitle(lastPath, pathnames.length - 1, pathnames);

  return (
    <div className="relative bg-gray-900 text-white py-12 md:py-20 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2000&auto=format&fit=crop')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-gray-900 z-0"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-2xl md:text-4xl font-extrabold mb-6 tracking-tight drop-shadow-lg max-w-4xl mx-auto leading-tight text-white">
          {pageTitle}
        </h1>
        
        <nav aria-label="breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm text-gray-300 bg-white/10 inline-flex px-6 py-3 rounded-full backdrop-blur-md border border-white/10 shadow-lg">
            <li className="flex items-center">
              <Link to="/" className="hover:text-secondary transition-colors flex items-center gap-1 font-medium">
                <Home size={14} /> Anasayfa
              </Link>
            </li>
            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join('/')}`;
              const isLast = index === pathnames.length - 1;
              const title = getReadableTitle(value, index, pathnames);

              return (
                <li key={to} className="flex items-center">
                  <ChevronRight size={14} className="mx-2 text-gray-500" />
                  {isLast ? (
                    <span className="font-bold text-secondary truncate max-w-[200px] md:max-w-xs block" aria-current="page">
                      {title}
                    </span>
                  ) : (
                    <Link to={to} className="hover:text-white transition-colors truncate max-w-[150px] md:max-w-none block">
                      {title}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};
    