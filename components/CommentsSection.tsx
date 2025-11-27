
import React, { useState } from 'react';
import { Star, ThumbsUp, MessageCircle, X } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

interface CommentsSectionProps {
  title?: string;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ title = "Müşteri Yorumları" }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [comments, setComments] = useState(TESTIMONIALS);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Login Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Current User State
  const [currentUser, setCurrentUser] = useState({ name: "", avatar: "" });

  const handleConnectClick = () => {
    setShowLoginModal(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        alert("Lütfen e-posta ve şifrenizi giriniz.");
        return;
    }
    
    setIsLoading(true);
    
    // Kullanıcının girdiği e-postadan isim türetme mantığı (Simülasyon için)
    // Örn: ahmet.yilmaz@gmail.com -> Ahmet Yilmaz
    const derivedName = email.split('@')[0]
      .replace(/[._0-9]/g, ' ') // Nokta, alt çizgi ve sayıları boşluk yap
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Baş harfleri büyüt
      .join(' ');

    const finalName = derivedName.length > 2 ? derivedName : "Misafir Kullanıcı";

    // Simulate API delay
    setTimeout(() => {
      setCurrentUser({
        name: finalName,
        avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&auto=format&fit=crop&q=60" // Generic avatar
      });
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setIsLoading(false);
      // Reset form (Password clear, email keep)
      setPassword("");
    }, 1500);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: currentUser.name, // Artık dinamik isim kullanılıyor
      comment: newComment,
      rating: 5,
      date: "Az önce",
      source: 'facebook' as const
    };

    setComments([newEntry, ...comments]);
    setNewComment("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 relative">
      <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
        <MessageCircle className="text-secondary" /> {title}
      </h3>

      {/* Login / Comment Form Area */}
      <div className="mb-10 bg-gray-50 p-6 rounded-xl border border-gray-200">
        {!isLoggedIn ? (
          <div className="text-center">
            <p className="text-gray-600 mb-4">Deneyimlerinizi paylaşmak ve soru sormak için lütfen giriş yapın.</p>
            <button 
              onClick={handleConnectClick}
              className="bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-3 px-6 rounded-lg flex items-center gap-3 mx-auto transition-transform active:scale-95 shadow-md"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook ile Giriş Yap
            </button>
            <p className="text-xs text-gray-400 mt-2">Gerçek profillerle güvenli yorum sistemi.</p>
          </div>
        ) : (
          <form onSubmit={handleCommentSubmit} className="relative">
            <div className="flex items-center gap-3 mb-3">
               {/* Dynamic User Profile */}
               <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden border-2 border-white shadow-sm">
                 <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
               </div>
               <div>
                  <div className="font-semibold text-gray-800 leading-tight">{currentUser.name}</div>
                  <div className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> Çevrimiçi
                  </div>
               </div>
            </div>
            <textarea 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary outline-none min-h-[100px] bg-white"
              placeholder="Düşüncelerinizi buraya yazın..."
            ></textarea>
            <div className="flex justify-end mt-2">
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors shadow-md">
                Yorumu Gönder
              </button>
            </div>
          </form>
        )}
      </div>

      {/* FACEBOOK LOGIN MODAL SIMULATION */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
           <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm overflow-hidden">
              {/* Header */}
              <div className="bg-[#1877F2] p-4 flex justify-between items-center text-white">
                 <div className="font-bold text-lg">Facebook ile Giriş Yap</div>
                 <button onClick={() => setShowLoginModal(false)} className="hover:bg-white/20 rounded p-1">
                    <X size={20} />
                 </button>
              </div>
              
              <div className="p-6">
                 <div className="text-center mb-6">
                    <p className="text-gray-600 text-sm">Adana Nakliye uygulamasına erişmek için Facebook hesabınızla giriş yapın.</p>
                 </div>
                 
                 <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                       <input 
                         type="text" 
                         placeholder="E-posta veya Telefon Numarası" 
                         className="w-full border border-gray-300 rounded px-3 py-3 text-sm focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2] outline-none"
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         autoFocus
                       />
                    </div>
                    <div>
                       <input 
                         type="password" 
                         placeholder="Şifre" 
                         className="w-full border border-gray-300 rounded px-3 py-3 text-sm focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2] outline-none"
                         value={password}
                         onChange={(e) => setPassword(e.target.value)}
                       />
                    </div>
                    
                    <button 
                       type="submit" 
                       disabled={isLoading}
                       className="w-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-3 rounded text-sm transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
                    >
                       {isLoading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
                       {isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                    </button>
                 </form>
                 
                 <div className="mt-4 text-center">
                    <a href="#" className="text-[#1877F2] text-xs hover:underline">Hesabını mı unuttun?</a>
                 </div>
              </div>
              
              <div className="bg-gray-50 p-4 text-center border-t border-gray-200">
                 <p className="text-xs text-gray-500">Bu bir simülasyondur. Gerçek şifreniz kaydedilmez, isminiz e-postadan türetilir.</p>
              </div>
           </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((item) => (
          <div key={item.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
             <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                   {/* Kullanıcı Avatar Kontrolü */}
                   {item.source === 'facebook' ? (
                      <div className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center text-white font-bold text-lg shadow-sm border border-gray-100 overflow-hidden">
                         {item.name === 'Ali Yılmaz' && item.id < 1000 ? ( 
                            // Statik veriler için resim
                            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" alt="Ali Yılmaz" className="w-full h-full object-cover" />
                         ) : (
                            // Dinamik kullanıcılar veya resmi olmayanlar için baş harf
                             item.name.charAt(0).toUpperCase()
                         )}
                      </div>
                   ) : (
                      <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        {item.name.charAt(0)}
                      </div>
                   )}
                   
                   <div>
                      <h4 className="font-bold text-gray-900">{item.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>{item.date}</span>
                        {item.source === 'facebook' && (
                          <span className="flex items-center gap-1 text-[#1877F2] bg-blue-50 px-1 rounded border border-blue-100">
                            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            Facebook ile bağlandı
                          </span>
                        )}
                      </div>
                   </div>
                </div>
                <div className="flex text-yellow-400">
                   {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < item.rating ? "currentColor" : "none"} className={i < item.rating ? "" : "text-gray-300"} />
                   ))}
                </div>
             </div>
             <p className="text-gray-700 leading-relaxed pl-14">
                {item.comment}
             </p>
             <div className="flex gap-4 pl-14 mt-3">
               <button className="text-xs text-gray-500 flex items-center gap-1 hover:text-primary transition-colors">
                 <ThumbsUp size={14} /> Beğen
               </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
