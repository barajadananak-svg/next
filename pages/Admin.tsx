import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  LayoutDashboard, FileText, Settings, Users, LogOut, Bell, Plus, Search,
  Edit3, Trash2, Save, ArrowLeft, Image as ImageIcon, Globe, Upload, Phone,
  MapPin, Mail, Facebook, Instagram, Twitter, X, Key, CheckCircle, XCircle,
  Menu as MenuIcon, Sliders, MessageSquare, Inbox, Eye, EyeOff
} from 'lucide-react';
import { SERVICES, BLOG_POSTS, COMPANY_INFO, MENU_ITEMS } from '../constants';

// Helper Component: Truck Icon
const TruckIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.size}
    height={props.size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="1" y="3" width="15" height="13"></rect>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
    <circle cx="5.5" cy="18.5" r="2.5"></circle>
    <circle cx="18.5" cy="18.5" r="2.5"></circle>
  </svg>
);

// Helper Component: Dashboard Stats
const StatCard = ({ title, value, change, color }: any) => {
  const colors: any = {
    blue: 'text-blue-600',
    orange: 'text-orange-500',
    green: 'text-green-600',
    purple: 'text-purple-600'
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="text-gray-500 text-sm font-medium mb-1">{title}</div>
      <div className={`text-3xl font-bold ${colors[color] || 'text-gray-800'}`}>{value}</div>
      {change && <div className="text-green-600 text-xs mt-2 font-medium">{change}</div>}
    </div>
  );
};

const Admin: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSaving, setIsSaving] = useState(false);

  // Authentication kontrolü
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  // === ŞİFRE DEĞİŞTİRME STATE ===
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordMessage, setPasswordMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // === SLIDER STATE ===
  const [sliders, setSliders] = useState([
    { id: 1, title: 'Adana\'nın En Güvenilir Nakliyecisi', subtitle: 'Profesyonel ekip, sigortalı taşımacılık', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7', active: true },
    { id: 2, title: 'Asansörlü Taşıma Hizmeti', subtitle: '25. kata kadar güvenli taşıma', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9', active: true }
  ]);

  // === GELEN KUTUSU (TEKLİF AL FORMU) STATE ===
  const [quotes, setQuotes] = useState([
    { id: 1, name: "Mehmet Yılmaz", phone: "0532 111 22 33", email: "mehmet@example.com", from: "Adana/Seyhan", to: "Ankara", date: "2024-11-25", message: "Evden eve nakliyat", status: "Yeni", read: false },
    { id: 2, name: "Ayşe Kaya", phone: "0544 222 33 44", email: "ayse@example.com", from: "Çukurova", to: "İstanbul", date: "2024-11-26", message: "3+1 daire taşıma", status: "İncelendi", read: true },
    { id: 3, name: "Ali Demir", phone: "0555 333 44 55", email: "ali@example.com", from: "Sarıçam", to: "İzmir", date: "2024-11-27", message: "Ofis taşıma", status: "Yeni", read: false }
  ]);

  // === YORUMLAR STATE ===
  const [comments, setComments] = useState([
    { id: 1, name: "Zeynep Şahin", email: "zeynep@example.com", comment: "Çok memnun kaldık, profesyonel hizmet!", rating: 5, date: "2024-11-20", approved: true },
    { id: 2, name: "Hakan Yıldız", email: "hakan@example.com", comment: "Eşyalarımız zarar görmeden taşındı, teşekkürler.", rating: 5, date: "2024-11-22", approved: false },
    { id: 3, name: "Elif Ak", email: "elif@example.com", comment: "Fiyat performans açısından harika!", rating: 4, date: "2024-11-24", approved: false }
  ]);

  // === GALERİ STATE ===
  const [galleryImages, setGalleryImages] = useState([
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400"
  ]);

  // === SİTE AYARLARI STATE ===
  const [settings, setSettings] = useState({
    siteTitle: 'Adana Nakliye',
    phone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: COMPANY_INFO.address,
    facebook: 'https://facebook.com/adananakliye',
    instagram: 'https://instagram.com/adananakliye',
    twitter: 'https://twitter.com/adananakliye',
    logo: null as File | null,
    favicon: null as File | null,
    footerText: '© 2024 Adana Nakliye. Tüm hakları saklıdır.',
    metaDescription: 'Adana evden eve nakliyat, asansörlü taşımacılık, ofis taşıma hizmetleri',
    metaKeywords: 'adana nakliye, evden eve nakliyat, asansörlü taşıma'
  });

  // === SAYFALAR STATE ===
  const [pages, setPages] = useState({
    about: {
      title: 'Hakkımızda',
      metaTitle: 'Hakkımızda - Adana Nakliye',
      metaDescription: 'Adana\'nın en güvenilir nakliye firması',
      content: '<p>Adana Nakliye olarak 15 yıllık tecrübemizle...</p>',
      ogImage: ''
    },
    contact: {
      title: 'İletişim',
      metaTitle: 'İletişim - Adana Nakliye',
      metaDescription: 'Bize ulaşın, size yardımcı olalım',
      content: '<p>Bize ulaşmak için aşağıdaki formu kullanabilirsiniz...</p>',
      ogImage: ''
    }
  });

  // === MENÜ STATE ===
  const [menuItems, setMenuItems] = useState(MENU_ITEMS);

  // === ŞİFRE DEĞİŞTİRME FONKSİYONLARI ===
  const handlePasswordChange = () => {
    const { changePassword } = useAuth();
    setPasswordMessage(null);

    if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Tüm alanları doldurun' });
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Yeni şifreler eşleşmiyor' });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordMessage({ type: 'error', text: 'Yeni şifre en az 6 karakter olmalı' });
      return;
    }

    const success = changePassword(passwordForm.oldPassword, passwordForm.newPassword);

    if (success) {
      setPasswordMessage({ type: 'success', text: 'Şifre başarıyla değiştirildi' });
      setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      setPasswordMessage({ type: 'error', text: 'Mevcut şifre hatalı' });
    }
  };

  // === GELEN KUTUSU FONKSİYONLARI ===
  const markQuoteAsRead = (id: number) => {
    setQuotes(quotes.map(q => q.id === id ? { ...q, read: true } : q));
  };

  const deleteQuote = (id: number) => {
    if (window.confirm('Bu teklifi silmek istediğinize emin misiniz?')) {
      setQuotes(quotes.filter(q => q.id !== id));
    }
  };

  // === YORUM ONAYLAMA FONKSİYONLARI ===
  const approveComment = (id: number) => {
    setComments(comments.map(c => c.id === id ? { ...c, approved: true } : c));
  };

  const deleteComment = (id: number) => {
    if (window.confirm('Bu yorumu silmek istediğinize emin misiniz?')) {
      setComments(comments.filter(c => c.id !== id));
    }
  };

  // === GENEL FONKSİYONLAR ===
  const handleDeleteImage = (index: number) => {
    if (window.confirm("Bu görseli silmek istediğinize emin misiniz?")) {
      const newImages = [...galleryImages];
      newImages.splice(index, 1);
      setGalleryImages(newImages);
    }
  };

  const handleSaveSimulate = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Değişiklikler Başarıyla Kaydedildi!");
    }, 1500);
  };

  const handleLogout = () => {
    if (window.confirm('Çıkış yapmak istediğinize emin misiniz?')) {
      logout();
      navigate('/admin/login');
    }
  };

  // Unread counts
  const unreadQuotes = quotes.filter(q => !q.read).length;
  const unapprovedComments = comments.filter(c => !c.approved).length;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col shadow-2xl transition-all overflow-y-auto">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3 flex-shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
          <div>
            <h2 className="text-white font-bold tracking-tight">Admin Paneli</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">CMS v2.5</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4">Genel</p>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">İçerik Yönetimi</p>
          <button
            onClick={() => setActiveTab('slider')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'slider' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Sliders size={18} />
            Slider Yönetimi
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'services' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <TruckIcon size={18} />
            Hizmetler
          </button>
          <button
            onClick={() => setActiveTab('blog')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'blog' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <FileText size={18} />
            Blog Yazıları
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'gallery' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <ImageIcon size={18} />
            Galeri Yönetimi
          </button>
          <button
            onClick={() => setActiveTab('pages')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'pages' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <FileText size={18} />
            Sayfa Yönetimi
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'menu' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <MenuIcon size={18} />
            Menü Yönetimi
          </button>

          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">CRM</p>
          <button
            onClick={() => setActiveTab('quotes')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'quotes' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Inbox size={18} />
            Gelen Kutusu
            {unreadQuotes > 0 && (
              <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{unreadQuotes}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('comments')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'comments' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <MessageSquare size={18} />
            Yorumlar
            {unapprovedComments > 0 && (
              <span className="ml-auto bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{unapprovedComments}</span>
            )}
          </button>

          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">Yapılandırma</p>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Settings size={18} />
            Site Ayarları
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${activeTab === 'password' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Key size={18} />
            Şifre Değiştir
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm px-4 py-2 hover:bg-slate-800 rounded-lg"
          >
            <LogOut size={16} />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex justify-between items-center px-8 sticky top-0 z-10 flex-shrink-0">
          <div className="flex items-center gap-4 text-gray-400">
            <Search size={20} />
            <input type="text" placeholder="Panelde ara..." className="bg-transparent outline-none text-sm text-gray-600 w-64" />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
              <Bell size={20} />
              {(unreadQuotes + unapprovedComments) > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              )}
            </button>
            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-gray-800">Admin</div>
                <div className="text-xs text-gray-500">Süper Yönetici</div>
              </div>
              <div className="w-9 h-9 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold">A</div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto w-full overflow-y-auto">

          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-2xl font-bold text-gray-800">Genel Bakış</h1>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Toplam Hizmet" value={SERVICES.length} color="blue" />
                <StatCard title="Blog Yazısı" value={BLOG_POSTS.length} color="purple" />
                <StatCard title="Bekleyen Teklif" value={unreadQuotes} change={`${unreadQuotes} yeni`} color="orange" />
                <StatCard title="Onay Bekleyen Yorum" value={unapprovedComments} color="green" />
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Son Aktiviteler</h3>
                <div className="space-y-4">
                  {quotes.slice(0, 3).map((quote, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-sm">
                      <div className={`w-2 h-2 ${quote.read ? 'bg-gray-400' : 'bg-green-500'} rounded-full`}></div>
                      <span className="text-gray-500">{quote.date}</span>
                      <span className="text-gray-800"><strong>{quote.name}</strong> yeni bir teklif formu gönderdi.</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ŞİFRE DEĞİŞTİRME */}
          {activeTab === 'password' && (
            <div className="animate-fade-in max-w-2xl">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">Şifre Değiştir</h1>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <div className="mb-6 flex items-center gap-3 pb-6 border-b">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Key className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Güvenlik Ayarları</h3>
                    <p className="text-sm text-gray-500">Admin panel şifrenizi güncelleyin</p>
                  </div>
                </div>

                {passwordMessage && (
                  <div className={`mb-6 p-4 rounded-lg ${passwordMessage.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
                    {passwordMessage.text}
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mevcut Şifre</label>
                    <input
                      type="password"
                      value={passwordForm.oldPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Mevcut şifrenizi girin"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Yeni Şifre</label>
                    <input
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Yeni şifrenizi girin (min 6 karakter)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Yeni Şifre (Tekrar)</label>
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Yeni şifrenizi tekrar girin"
                    />
                  </div>

                  <button
                    onClick={handlePasswordChange}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg font-medium"
                  >
                    <Save size={18} />
                    Şifreyi Değiştir
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SLIDER YÖNETİMİ */}
          {activeTab === 'slider' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Slider Yönetimi</h1>
                  <p className="text-gray-500 text-sm">Ana sayfadaki slider görsellerini düzenleyin</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                  <Plus size={18} /> Yeni Slide Ekle
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4 pl-6">Görsel</th>
                      <th className="p-4">Başlık</th>
                      <th className="p-4">Alt Başlık</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 text-right pr-6">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sliders.map((slide) => (
                      <tr key={slide.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6">
                          <img src={slide.image} alt={slide.title} className="w-20 h-12 object-cover rounded" />
                        </td>
                        <td className="p-4 font-medium text-gray-900">{slide.title}</td>
                        <td className="p-4 text-gray-500 text-sm">{slide.subtitle}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${slide.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                            {slide.active ? 'Aktif' : 'Pasif'}
                          </span>
                        </td>
                        <td className="p-4 text-right pr-6 flex justify-end gap-2">
                          <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit3 size={16} /></button>
                          <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* HİZMETLER YÖNETİMİ */}
          {activeTab === 'services' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Hizmetler</h1>
                  <p className="text-gray-500 text-sm">Web sitesindeki hizmet sayfalarını yönetin</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                  <Plus size={18} /> Yeni Hizmet Ekle
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4 pl-6">Hizmet Adı</th>
                      <th className="p-4">URL (Slug)</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 text-right pr-6">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {SERVICES.map((service) => (
                      <tr key={service.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden">
                              <img src={service.image} className="w-full h-full object-cover" alt="" />
                            </div>
                            <span className="font-medium text-gray-900">{service.title}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-500 text-sm font-mono">{service.link.split('/').pop()}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Yayında
                          </span>
                        </td>
                        <td className="p-4 text-right pr-6 flex justify-end gap-2">
                          <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit3 size={16} /></button>
                          <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BLOG YÖNETİMİ */}
          {activeTab === 'blog' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Blog Yazıları</h1>
                  <p className="text-gray-500 text-sm">Haber, duyuru ve makale yönetimi</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                  <Plus size={18} /> Yeni Yazı Ekle
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4 pl-6">Başlık</th>
                      <th className="p-4">Tarih</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 text-right pr-6">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {BLOG_POSTS.map((post) => (
                      <tr key={post.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6 font-medium text-gray-900">{post.title}</td>
                        <td className="p-4 text-gray-500 text-sm">{post.date}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Yayında</span>
                        </td>
                        <td className="p-4 text-right pr-6 flex justify-end gap-2">
                          <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit3 size={16} /></button>
                          <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GALERİ YÖNETİMİ */}
          {activeTab === 'gallery' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Galeri Yönetimi</h1>
                  <p className="text-gray-500 text-sm">Site galerisindeki fotoğrafları düzenleyin</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                  <Upload size={18} /> Yeni Fotoğraf Yükle
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="group relative bg-white p-2 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
                    <div className="aspect-square rounded-md overflow-hidden bg-gray-100 relative">
                      <img src={img} alt="Galeri" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button onClick={() => handleDeleteImage(idx)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors" title="Sil">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="border-2 border-dashed border-gray-300 rounded-lg aspect-square flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-500 cursor-pointer transition-all">
                  <Plus size={32} />
                  <span className="text-sm font-medium mt-2">Yükle</span>
                </div>
              </div>
            </div>
          )}

          {/* SAYFA YÖNETİMİ */}
          {activeTab === 'pages' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">Sayfa Yönetimi</h1>

              <div className="space-y-6">
                {/* Hakkımızda */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                    <Globe size={18} className="text-blue-500" />
                    Hakkımızda Sayfası
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Sayfa Başlığı</label>
                      <input type="text" value={pages.about.title} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Başlık (SEO)</label>
                      <input type="text" value={pages.about.metaTitle} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Açıklama (SEO)</label>
                      <textarea rows={2} value={pages.about.metaDescription} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">İçerik (HTML)</label>
                      <textarea rows={5} value={pages.about.content} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-xs"></textarea>
                    </div>
                    <button onClick={handleSaveSimulate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Kaydet</button>
                  </div>
                </div>

                {/* İletişim */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                    <Mail size={18} className="text-blue-500" />
                    İletişim Sayfası
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Sayfa Başlığı</label>
                      <input type="text" value={pages.contact.title} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Başlık (SEO)</label>
                      <input type="text" value={pages.contact.metaTitle} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Açıklama (SEO)</label>
                      <textarea rows={2} value={pages.contact.metaDescription} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                    <button onClick={handleSaveSimulate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Kaydet</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MENÜ YÖNETİMİ */}
          {activeTab === 'menu' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Menü Yönetimi</h1>
                  <p className="text-gray-500 text-sm">Site menüsünü düzenleyin</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                  <Plus size={18} /> Yeni Menü Öğesi
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4 pl-6">Menü Adı</th>
                      <th className="p-4">Link</th>
                      <th className="p-4">Alt Menü</th>
                      <th className="p-4 text-right pr-6">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {menuItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6 font-medium text-gray-900">{item.label}</td>
                        <td className="p-4 text-gray-500 text-sm font-mono">{item.href}</td>
                        <td className="p-4 text-gray-500 text-sm">{item.subItems ? `${item.subItems.length} öğe` : '-'}</td>
                        <td className="p-4 text-right pr-6 flex justify-end gap-2">
                          <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit3 size={16} /></button>
                          <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GELEN KUTUSU */}
          {activeTab === 'quotes' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Gelen Kutusu</h1>
                  <p className="text-gray-500 text-sm">Teklif al formundan gelen mesajlar</p>
                </div>
                {unreadQuotes > 0 && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full">
                    {unreadQuotes} yeni mesaj
                  </span>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-4 pl-6">Müşteri</th>
                      <th className="p-4">İletişim</th>
                      <th className="p-4">Güzergah</th>
                      <th className="p-4">Tarih</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 text-right pr-6">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {quotes.map((quote) => (
                      <tr key={quote.id} className={`hover:bg-gray-50/50 transition-colors ${!quote.read ? 'bg-blue-50/30' : ''}`}>
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-2">
                            {!quote.read && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                            <span className="font-medium text-gray-900">{quote.name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600 text-sm">
                          <div>{quote.phone}</div>
                          <div className="text-xs text-gray-400">{quote.email}</div>
                        </td>
                        <td className="p-4 text-gray-600 text-sm">{quote.from} → {quote.to}</td>
                        <td className="p-4 text-gray-600 text-sm">{quote.date}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${quote.status === 'Yeni' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {quote.status}
                          </span>
                        </td>
                        <td className="p-4 text-right pr-6 flex justify-end gap-2">
                          {!quote.read && (
                            <button
                              onClick={() => markQuoteAsRead(quote.id)}
                              className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                              title="Okundu işaretle"
                            >
                              <Eye size={16} />
                            </button>
                          )}
                          <button className="text-green-600 hover:bg-green-50 p-2 rounded-lg transition-colors" title="Detay"><Edit3 size={16} /></button>
                          <button
                            onClick={() => deleteQuote(quote.id)}
                            className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                            title="Sil"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* YORUM ONAYLAMA */}
          {activeTab === 'comments' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Yorumlar</h1>
                  <p className="text-gray-500 text-sm">Müşteri yorumlarını onaylayın veya silin</p>
                </div>
                {unapprovedComments > 0 && (
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                    {unapprovedComments} onay bekliyor
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`bg-white p-6 rounded-xl shadow-sm border transition-all ${comment.approved ? 'border-gray-200' : 'border-orange-300 bg-orange-50/30'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-gray-800">{comment.name}</h3>
                          <div className="flex gap-0.5">
                            {[...Array(comment.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-400">★</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-500">{comment.email} • {comment.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {comment.approved ? (
                          <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            <CheckCircle size={14} />
                            Onaylandı
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
                            <XCircle size={14} />
                            Onay Bekliyor
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{comment.comment}</p>

                    <div className="flex gap-2 pt-4 border-t">
                      {!comment.approved && (
                        <button
                          onClick={() => approveComment(comment.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                          <CheckCircle size={16} />
                          Onayla ve Yayınla
                        </button>
                      )}
                      <button
                        onClick={() => deleteComment(comment.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        <Trash2 size={16} />
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SİTE AYARLARI */}
          {activeTab === 'settings' && (
            <div className="animate-fade-in max-w-4xl">
              <h1 className="text-2xl font-bold text-gray-800 mb-6">Site Ayarları</h1>

              <div className="grid gap-8">
                {/* Logo & Favicon */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b">Logo ve Kurumsal Kimlik</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Site Logosu</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors bg-gray-50">
                        {settings.logo ? (
                          <span className="text-green-600 font-bold">Logo Seçildi</span>
                        ) : (
                          <>
                            <Upload size={24} className="mb-2" />
                            <span className="text-xs">PNG, JPG veya SVG</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Favicon (Tarayıcı İkonu)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors bg-gray-50">
                        <Globe size={24} className="mb-2" />
                        <span className="text-xs">32x32 PNG veya ICO</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* İletişim Bilgileri */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b">İletişim Bilgileri</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Telefon Numarası</label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          value={settings.phone}
                          onChange={(e) => setSettings({...settings, phone: e.target.value})}
                          className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">E-Posta Adresi</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          value={settings.email}
                          onChange={(e) => setSettings({...settings, email: e.target.value})}
                          className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Açık Adres</label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          value={settings.address}
                          onChange={(e) => setSettings({...settings, address: e.target.value})}
                          className="pl-10 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sosyal Medya */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b">Sosyal Medya Linkleri</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Facebook size={20} className="text-blue-600" />
                      <input
                        type="text"
                        value={settings.facebook}
                        onChange={(e) => setSettings({...settings, facebook: e.target.value})}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Instagram size={20} className="text-pink-600" />
                      <input
                        type="text"
                        value={settings.instagram}
                        onChange={(e) => setSettings({...settings, instagram: e.target.value})}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Twitter size={20} className="text-sky-500" />
                      <input
                        type="text"
                        value={settings.twitter}
                        onChange={(e) => setSettings({...settings, twitter: e.target.value})}
                        placeholder="Twitter URL"
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* SEO Genel Ayarları */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b flex items-center gap-2">
                    <Globe size={18} className="text-blue-500" />
                    SEO ve Meta Bilgileri
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                      <textarea
                        rows={2}
                        value={settings.metaDescription}
                        onChange={(e) => setSettings({...settings, metaDescription: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      ></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
                      <input
                        type="text"
                        value={settings.metaKeywords}
                        onChange={(e) => setSettings({...settings, metaKeywords: e.target.value})}
                        placeholder="anahtar kelime1, anahtar kelime2"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSaveSimulate}
                  className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg w-full md:w-auto md:ml-auto"
                >
                  {isSaving ? "Kaydediliyor..." : <><Save size={18} /> Ayarları Kaydet</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
