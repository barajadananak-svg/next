
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

const BlogPage: React.FC = () => {
  return (
    <div className="pb-16 min-h-screen bg-gray-50">
       {/* Header */}
       <div className="bg-gray-900 text-white py-12 mb-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-gray-900 z-0"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
             <h1 className="text-4xl font-bold mb-2">Blog</h1>
             <p className="opacity-90 max-w-2xl mx-auto text-gray-300">Taşınma ipuçları, sektör haberleri ve rehber içerikler.</p>
          </div>
       </div>

       <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {BLOG_POSTS.map((post) => (
               <article key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all flex flex-col">
                  <div className="h-56 overflow-hidden">
                     <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                     <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                        <Calendar size={14} />
                        <span>{post.date}</span>
                     </div>
                     <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-primary transition-colors">
                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                     </h2>
                     <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">{post.excerpt}</p>
                     
                     <Link 
                       to={`/blog/${post.id}`} 
                       className="text-secondary font-bold flex items-center gap-2 text-sm hover:underline mt-auto"
                     >
                       Devamını Oku <ArrowRight size={16} />
                     </Link>
                  </div>
               </article>
             ))}
          </div>
       </div>
    </div>
  );
};

export default BlogPage;
