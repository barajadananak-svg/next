
import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ServiceSidebar } from '../components/ServiceSidebar';
import { Calendar, User } from 'lucide-react';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="lg:w-2/3">
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="h-64 md:h-96 w-full">
                   <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="p-8">
                   <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                      <span className="flex items-center gap-1"><User size={14} /> Admin</span>
                   </div>
                   
                   <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.title}</h1>
                   
                   <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content || '' }}>
                   </div>
                </div>
             </div>
          </div>

          <div className="lg:w-1/3">
             <ServiceSidebar />
             
             {/* Recent Posts */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-8 p-6">
                <h4 className="font-bold text-gray-800 mb-4">Son Yazılar</h4>
                <div className="space-y-4">
                   {BLOG_POSTS.filter(p => p.id !== post.id).map(p => (
                      <Link key={p.id} to={`/blog/${p.id}`} className="flex gap-3 group">
                         <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                            <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                         </div>
                         <div>
                            <h5 className="font-bold text-sm text-gray-800 group-hover:text-primary line-clamp-2">{p.title}</h5>
                            <span className="text-xs text-gray-500">{p.date}</span>
                         </div>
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

export default BlogDetail;
