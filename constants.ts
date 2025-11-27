

import { MenuItem, Service, Testimonial, FaqItem, BlogPost, ServiceDetailContent, AreaDetailContent } from './types';

export const COMPANY_INFO = {
  name: "Adana Nakliye",
  phone: "0537 409 24 06",
  address: "Belediye Evleri, Çukurova, Adana",
  email: "info@adananakliye.com"
};

export const MENU_ITEMS: MenuItem[] = [
  { label: "Anasayfa", href: "/" },
  { 
    label: "Kurumsal", 
    href: "/hakkimizda",
    subItems: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "Hacim Hesaplama", href: "/hacim-hesaplama" },
      { label: "S.S.S.", href: "/sss" }
    ]
  },
  { 
    label: "Hizmetler", 
    href: "/hizmetler", 
    subItems: [
      { label: "Evden Eve Nakliyat", href: "/hizmetler/evden-eve-nakliyat" },
      { label: "Asansörlü Nakliyat", href: "/hizmetler/asansorlu-nakliyat" },
      { label: "Ofis Taşıma", href: "/hizmetler/ofis-tasima" },
      { label: "Asansör Kiralama", href: "/hizmetler/asansor-kiralama" },
      { label: "Şehir İçi Nakliyat", href: "/hizmetler/sehir-ici-nakliyat" }
    ]
  },
  { label: "Blog", href: "/blog" },
  { label: "Galeri", href: "/galeri" },
  { label: "İletişim", href: "/iletisim" },
];

// Kamyon ve Nakliye Odaklı Görseller
const IMAGES = {
  truck1: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200", // Beyaz Kamyon
  truck2: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200", // Mavi Tır
  packing1: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200", // Paketleme Kırmızı
  packing2: "https://images.unsplash.com/photo-1595246140625-573b715e11d3?auto=format&fit=crop&q=80&w=1200", // Koli Taşıma
  lift: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=1200", // Asansör (Temsili dış cephe)
  boxes: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200", // Koliler
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"  // Ofis
};

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Evden Eve Nakliyat",
    description: "Adana'da profesyonel paketleme ve sigortalı taşıma hizmeti.",
    icon: "home",
    image: IMAGES.packing1,
    link: "/hizmetler/evden-eve-nakliyat"
  },
  {
    id: 2,
    title: "Asansörlü Taşıma",
    description: "25. kata kadar ulaşabilen hidrolik asansörlerimizle güvenli taşınma.",
    icon: "arrow-up",
    image: IMAGES.lift,
    link: "/hizmetler/asansorlu-nakliyat"
  },
  {
    id: 3,
    title: "Asansör Kiralama",
    description: "Mobilyacılar ve inşaat firmaları için saatlik/günlük asansör kiralama.",
    icon: "truck",
    image: IMAGES.truck2,
    link: "/hizmetler/asansor-kiralama"
  },
  {
    id: 4,
    title: "Ofis & Büro Taşıma",
    description: "İş yerinizi iş kaybı yaşamadan hızlı ve sistematik şekilde taşıyoruz.",
    icon: "box",
    image: IMAGES.office,
    link: "/hizmetler/ofis-tasima"
  },
  {
    id: 5,
    title: "Şehir İçi Nakliyat",
    description: "Adana içi Çukurova, Seyhan, Yüreğir tüm ilçelere aynı gün teslimat.",
    icon: "map-pin",
    image: IMAGES.truck1,
    link: "/hizmetler/sehir-ici-nakliyat"
  }
];

export const SERVICE_AREAS = [
  { name: "Sarıçam Nakliye", link: "/bolgeler/saricam-nakliye" },
  { name: "Seyhan Nakliye", link: "/bolgeler/seyhan-nakliye" },
  { name: "Çukurova Nakliye", link: "/bolgeler/cukurova-nakliye" },
  { name: "Ceyhan Nakliye", link: "/bolgeler/ceyhan-nakliye" },
  { name: "Yüreğir Nakliye", link: "/bolgeler/yuregir-nakliye" },
  { name: "Pozantı Nakliye", link: "/bolgeler/pozanti-nakliye" },
  { name: "Karaisalı Nakliye", link: "/bolgeler/karaisali-nakliye" },
  { name: "Kozan Nakliye", link: "/bolgeler/kozan-nakliye" }
];

export const FAQS: FaqItem[] = [
  {
    question: "Nakliyat fiyatları neye göre belirleniyor?",
    answer: "Fiyatlar eşya yoğunluğu, kat durumu, asansör kullanımı ve gidilecek mesafeye göre belirlenmektedir. En sağlıklı fiyat bilgisi için ücretsiz ekspertiz hizmetimizden yararlanabilirsiniz."
  },
  {
    question: "Eşyalarım sigortalanıyor mu?",
    answer: "Evet, tüm şehirler arası ve şehir içi taşımacılık hizmetlerimizde eşyalarınız AXA veya Allianz Sigorta güvencesiyle tam kapsamlı sigorta altındadır."
  },
  {
    question: "Kiralık asansör kaçıncı kata kadar çıkıyor?",
    answer: "Filomuzda bulunan çeşitli boyuttaki asansörler ile 2. kattan 25. kata kadar kurulum yapabiliyoruz."
  },
  {
    question: "Ambalajlama işlemini kim yapıyor?",
    answer: "Mobilyalar, beyaz eşyalar ve büyük parçalar ekibimiz tarafından özel malzemelerle paketlenir. Ufak tefek kişisel eşyalarınızı (kıyafet, mutfak gereçleri) dilerseniz siz kolileyebilir veya ek ücret karşılığında 'Anahtar Teslim' hizmetimizi seçebilirsiniz."
  },
  {
    question: "Şehir içi taşımalar aynı gün biter mi?",
    answer: "Evet, Adana içi (Çukurova, Seyhan, Yüreğir, Sarıçam) taşımalarımız sabah başlayıp genellikle öğleden sonra tamamlanmaktadır."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Ahmet Yılmaz", comment: "Sarı mavi kamyonları görünce Adana Demirsporlu olarak hemen aradım. Hizmetten çok memnun kaldım.", rating: 5, date: "2 gün önce", source: "facebook" },
  { id: 2, name: "Ayşe Demir", comment: "Asansör kiralama hizmeti aldık, mobilyalarımızı 12. kata çiziksiz çıkardılar.", rating: 5, date: "1 hafta önce", source: "website" },
  { id: 3, name: "Mehmet Kaya", comment: "Fiyat performans açısından Adana'daki en iyi firma. Tavsiye ederim.", rating: 4, date: "3 hafta önce", source: "facebook" }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Adana'da Ev Taşıma Rehberi",
    excerpt: "Çukurova'nın sıcağında taşınırken nelere dikkat etmelisiniz? Doğru firma seçimi, paketleme tüyoları ve taşınma öncesi yapılacaklar listesi.",
    date: "10 Ekim 2023",
    image: IMAGES.packing2,
    content: `
      <p class="lead">Adana'nın sıcak ikliminde, özellikle yaz aylarında taşınmak oldukça zorlu olabilir. Ancak doğru planlama, iyi bir firma seçimi ve sistemli bir hazırlık ile bu süreci tereyağından kıl çeker gibi halledebilirsiniz. İşte Adana'da ev taşıyacaklar için altın değerinde tavsiyeler.</p>
      
      <h3>1. Firma Seçiminde Dikkat Edilmesi Gerekenler</h3>
      <p>Adana nakliye sektöründe yüzlerce firma bulunmaktadır. Ancak bunların hepsi kurumsal değildir. Firma seçerken şunlara dikkat edin:</p>
      <ul>
        <li><strong>K3 Yetki Belgesi:</strong> Firmanın Ulaştırma Bakanlığı'ndan onaylı taşıma belgesi var mı?</li>
        <li><strong>Sigorta:</strong> Eşyalarınız gerçekten sigortalanıyor mu? Poliçeyi görmek isteyin.</li>
        <li><strong>Referanslar:</strong> Firmanın Google Haritalar veya sosyal medya yorumlarını inceleyin.</li>
        <li><strong>Sabit Fiyat:</strong> İş başında anlaşılan fiyatın, iş sonunda değişmeyeceğinin garantisini alın.</li>
      </ul>

      <h3>2. Taşınma Öncesi Hazırlık Listesi</h3>
      <p>Taşınma günü kaos yaşamamak için en az 1 hafta önceden hazırlıklara başlayın:</p>
      <ol>
        <li>Kullanmadığınız eşyaları eleyin veya bağışlayın. Yeni evinize gereksiz yük götürmeyin.</li>
        <li>Değerli evraklarınızı (Tapu, pasaport, altın vb.) ayrı bir çantaya koyun ve yanınızdan ayırmayın.</li>
        <li>Buzdolabını taşınmadan 24 saat önce boşaltın ve fişini çekin. Buzlarının erimesi gerekir.</li>
        <li>Yeni evinizin elektrik, su ve doğalgaz aboneliklerini önceden açtırın.</li>
      </ol>

      <h3>3. Adana Sıcağında Taşınma Tüyoları</h3>
      <p>Adana'da yazın taşınacaksanız, operasyonun <strong>sabah 07:00 - 08:00</strong> gibi erken saatlerde başlaması çok önemlidir. Öğle sıcağına kalmadan kaba eşyaların kamyona yüklenmesi gerekir. Ayrıca çalışan personelin ve sizin bol su tüketmeniz sağlığınız için önemlidir.</p>

      <h3>4. Paketleme İpuçları</h3>
      <p>Eğer "Anahtar Teslim" hizmet almıyorsanız ve ufak eşyaları kendiniz toplayacaksanız:</p>
      <ul>
         <li>Ağır kitapları küçük kolilere koyun. Büyük kolilere koyarsanız taşıması imkansız hale gelir.</li>
         <li>Tabakların arasına mutlaka kağıt veya pıt pıt naylon koyun ve dikey olarak yerleştirin.</li>
         <li>Her kolinin üzerine hangi odaya gideceğini (Örn: Mutfak, Yatak Odası) ve içinde ne olduğunu yazın.</li>
      </ul>
      
      <p>Adana Nakliye olarak biz, tüm bu süreçte yanınızdayız. Profesyonel ekibimizle taşınmak isterseniz bize ulaşabilirsiniz.</p>
    `
  },
  {
    id: 2,
    title: "Asansörlü Nakliyatın Avantajları ve Önemi",
    excerpt: "Neden merdiven yerine modüler asansör tercih etmelisiniz? Eşya güvenliği, hız ve bina yönetimi açısından asansörlü taşımanın faydaları.",
    date: "15 Ekim 2023",
    image: IMAGES.lift,
    content: `
      <p class="lead">Teknolojinin nakliye sektörüne en büyük armağanı olan <strong>asansörlü taşıma sistemi</strong>, hem müşteri hem de firma için büyük kolaylıktır. Özellikle Adana gibi yüksek katlı yapılaşmanın (Çukurova, Pınar Mahallesi, Gürselpaşa) yoğun olduğu şehirlerde asansörlü nakliyat bir lüks değil, ihtiyaçtır.</p>
      
      <h3>Hasar Riski Neden Yoktur?</h3>
      <p>Geleneksel taşımada eşyalar bina merdivenlerinden insan gücüyle indirilir. Bu sırada:</p>
      <ul>
        <li>Mobilyalar duvarlara çarpabilir.</li>
        <li>Merdiven korkulukları çizilebilir.</li>
        <li>Dönemeçlerde eşyalar sıkışabilir.</li>
      </ul>
      <p>Oysa asansörlü sistemde, eşya evinizin balkonundan veya geniş penceresinden direkt olarak asansör sepetine konur ve aşağıda bekleyen kamyonun kasasına iner. İnsan faktörü ve çarpma riski ortadan kalkar.</p>

      <h3>Zaman Tasarrufu</h3>
      <p>3. kattaki 3+1 bir evin merdivenle taşınması ortalama 5-6 saat sürerken, asansörle bu süre 2-3 saate iner. Bu sayede:</p>
      <ul>
         <li>Yeni evinize daha erken yerleşirsiniz.</li>
         <li>Komşularınız gürültüden daha az rahatsız olur.</li>
         <li>Taşınma stresi aynı gün içinde biter.</li>
      </ul>

      <h3>Bina Yönetimi ve Komşular</h3>
      <p>Birçok site yönetimi, bina asansörünün nakliye için kullanılmasına izin vermez. Haklı olarak asansörün bozulmasından veya meşgul edilmesinden çekinirler. Modüler nakliye asansörü ise bina dışından kurulduğu için apartman sakinlerini, bina asansörünü ve merdivenleri hiç etkilemez.</p>

      <h3>Hangi Durumlarda Kurulamaz?</h3>
      <p>Her binaya asansör kurmak maalesef mümkün olmayabilir. Engel teşkil eden durumlar:</p>
      <ul>
        <li>Binanın yola çok uzak olması (Bahçe mesafesi).</li>
        <li>Bina önünde yoğun ağaç olması.</li>
        <li>Elektrik tellerinin tehlike yaratması.</li>
      </ul>
      <p>Firmamız, taşınma öncesi ücretsiz ekspertiz yaparak binanızın asansör kurulumuna uygun olup olmadığını kontrol etmektedir.</p>
    `
  },
  {
    id: 3,
    title: "Ofis Taşımacılığında Püf Noktalar",
    excerpt: "İş yerinizi taşırken iş kaybı yaşamamak için neler yapmalısınız? Arşivleme, elektronik eşya güvenliği ve kurumsal taşıma planı.",
    date: "20 Ekim 2023",
    image: IMAGES.office,
    content: `
      <p class="lead">Ofis taşımacılığı, ev taşımacılığından çok daha farklı bir disiplin ve planlama gerektirir. Evde bir bardağın kırılması telafi edilebilir ancak ofiste bir hard diskin kaybolması veya önemli bir evrağın karışması firmanıza büyük zararlar verebilir.</p>
      
      <h3>1. Profesyonel Planlama (Ekspertiz)</h3>
      <p>Ofis taşınmasında ilk adım planlamadır. Hangi departmanın önce taşınacağı, server odasının ne zaman söküleceği, çalışanların masalarının nasıl etiketleneceği önceden belirlenmelidir. Adana Nakliye olarak kurumsal müşterilerimize özel "Taşınma Koordinatörü" atıyoruz.</p>

      <h3>2. Arşiv ve Dosya Güvenliği</h3>
      <p>Klasörler ve dosyalar rastgele kolilere konulmamalıdır. Sıralı bir sistemle:</p>
      <ul>
         <li>Her departman ayrı renk etiketle kodlanmalıdır (Örn: Muhasebe Kırmızı, İK Mavi).</li>
         <li>Dolapların üzerindeki numaralar kolilere işlenmelidir.</li>
         <li>Gizli evraklar için mühürlü kutular kullanılmalıdır.</li>
      </ul>

      <h3>3. Elektronik Eşyaların Paketlenmesi</h3>
      <p>Bilgisayarlar, monitörler, yazıcılar ve fotokopi makineleri hassas cihazlardır. Bu cihazlar:</p>
      <ul>
        <li>Antistatik balonlu naylonlarla sarılmalıdır.</li>
        <li>Kabloları cihazın yanına bantlanmalı veya poşetlenmelidir, karışmamalıdır.</li>
        <li>Fotokopi makineleri için (toner akmaması için) yetkili servisten destek alınmalı veya dik taşınmalıdır.</li>
      </ul>

      <h3>4. Hafta Sonu Operasyonu</h3>
      <p>İş kaybı yaşamamanız için ofis taşımalarını genellikle Cuma akşamı veya Cumartesi günü gerçekleştiriyoruz. Böylece Pazartesi sabahı personeliniz yeni ofise geldiğinde, masalarını hazır bulup işlerine kaldıkları yerden devam edebilirler.</p>

      <p>Ofis taşıma referanslarımız ve kurumsal tekliflerimiz için bizimle iletişime geçebilirsiniz.</p>
    `
  }
];

// Detay İçerikleri (İç Linklemeler Eklendi)
export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  'evden-eve-nakliyat': {
    slug: 'evden-eve-nakliyat',
    title: 'Adana Evden Eve Nakliyat',
    metaTitle: 'Adana Evden Eve Nakliyat - Sigortalı ve Ambalajlı Taşıma',
    metaDescription: 'Adana evden eve nakliyat firmaları arasında lider konumda olan Adana Nakliye ile eşyalarınız güvenle taşınır. Çukurova, Seyhan bölgesi profesyonel hizmet.',
    subtitle: 'Güvenli, Hızlı ve Profesyonel Ev Taşıma',
    image: IMAGES.packing1,
    content: `
      <p class="lead"><strong>Adana evden eve nakliyat</strong> sektöründe 15 yıllık tecrübemizle, eşyalarınızı Belediye Evleri'nden tüm Adana'ya ve Türkiye'ye güvenle taşıyoruz.</p>
      <h3>Profesyonel Paketleme ve Ambalajlama</h3>
      <p>Ev taşıma sürecinin en riskli kısmı eşyaların paketlenmesidir. Firmamız, mobilyalarınız için kraft kağıtlı balonlu naylonlar, beyaz eşyalarınız için darbe emici koruyucular ve kırılacak mutfak eşyalarınız için özel fıçılar kullanmaktadır.</p>
      <h3>Sigortalı Taşımacılık ile Riski Sıfıra İndirin</h3>
      <p>Taşınma sırasında olabilecek kazalara karşı "Emtia Nakliyat Sigortası" yapıyoruz. Adana evden eve nakliyat hizmetimizde, eşyalarınız evden çıktığı andan yeni evinize yerleşene kadar güvencemiz altındadır.</p>
      <h3>Uzman Marangoz Hizmeti</h3>
      <p>Yatak odası dolabı, ünite, masa gibi demontaj gerektiren mobilyalarınız, uzman marangozlarımız tarafından sökülür ve yeni evinizde dilediğiniz odaya tekrar kurulur.</p>
    `,
    features: ['Ücretsiz Ekspertiz', 'Tam Kapsamlı Sigorta', 'Marangozlu Montaj', 'Hijyenik Ambalaj', 'Sözleşmeli Hizmet'],
    faqs: [
        { question: "Ev taşıma işlemi kaç gün sürer?", answer: "Adana içi taşımalar genellikle 1 günde biter. Şehirler arası taşımalar mesafeye göre 2-3 gün sürebilir." },
        { question: "Mobilyalarım sökülüp takılıyor mu?", answer: "Evet, bünyemizdeki marangozlarımız tüm mobilyalarınızı söker, paketler ve yeni evinizde kurar." },
        { question: "Beyaz eşyalar kuruluyor mu?", answer: "Çamaşır ve bulaşık makinenizin tesisatı hazırsa bağlantıları yapılır." }
    ]
  },
  'ofis-tasima': {
    slug: 'ofis-tasima',
    title: 'Adana Ofis Taşıma',
    metaTitle: 'Adana Ofis Taşıma - İşyeri ve Büro Nakliyatı',
    metaDescription: 'Adana ofis taşıma hizmetlerinde kurumsal çözüm ortağınız. Büro, şirket ve işyeri taşımacılığında hızlı, güvenli ve sistemli nakliyat.',
    subtitle: 'İşiniz Aksamasın, Ofisiniz Hızla Taşınsın',
    image: IMAGES.office,
    content: `
      <p class="lead"><strong>Adana ofis taşıma</strong> hizmetimizle, şirketinizin taşınma sürecini iş kaybı yaşamadan, profesyonelce yönetiyoruz.</p>
      <h3>Kurumsal Taşımacılık Planlaması</h3>
      <p>Ofis taşımacılığı, ev taşımacılığından çok daha fazla disiplin gerektirir. Ekspertiz ekibimiz önceden gelerek bir taşınma planı oluşturur.</p>
      <h3>Arşiv ve Dosya Taşıma</h3>
      <p>Klasörleriniz ve arşivleriniz karışmadan, numaralandırma sistemi ile kolilenir. Yeni ofisinizde raflara dizilirken, eski ofisinizdeki düzenin aynısı sağlanır.</p>
    `,
    features: ['Hafta Sonu Operasyon', 'Gizlilik Sözleşmesi', 'Arşiv Düzenleme', 'Kurumsal Faturalandırma', 'Hızlı Teslimat'],
    faqs: [
        { question: "Hafta sonu taşıma yapıyor musunuz?", answer: "Evet, iş kaybı yaşamamanız için Cumartesi ve Pazar günleri ofis taşıma hizmeti veriyoruz." },
        { question: "Fatura kesiyor musunuz?", answer: "Elbette, tüm kurumsal taşımalarımızda KDV dahil fatura kesilmektedir." }
    ]
  },
  'asansorlu-nakliyat': {
    slug: 'asansorlu-nakliyat',
    title: 'Adana Asansörlü Nakliyat',
    metaTitle: 'Adana Asansörlü Nakliyat - Yüksek Katlara Güvenli Taşıma',
    metaDescription: 'Adana asansörlü nakliyat ile eşyalarınız çizilmeden, kırılmadan 25. kata kadar taşınır. Çukurova, Seyhan asansörlü taşıma fiyatları.',
    subtitle: 'Teknolojik ve Hasarsız Taşınma Yöntemi',
    image: IMAGES.lift,
    content: `
      <p class="lead"><strong>Adana asansörlü nakliyat</strong> sistemimiz sayesinde, bina merdivenlerini kullanmadan, eşyalarınızı balkon veya pencereden teleskopik asansörlerimizle direkt aracımıza yüklüyoruz.</p>
      <h3>Neden Asansörlü Taşıma Tercih Edilmeli?</h3>
      <p>Eski usul taşımacılıkta eşyalar merdivenlerden indirilirken duvarlara çarpma riski yüksektir. Asansörlü sistemde bu risk sıfıra iner. Ayrıca taşınma süresi %50 oranında kısalır.</p>
      <h3>Adana'nın Her Yerine Kurulum</h3>
      <p>Çukurova'nın yüksek katlı binalarından, Seyhan'ın dar sokaklarına kadar uygun araç filomuz mevcuttur. 2. kattan 25. kata kadar ulaşabilen modüler asansörlerimizle hizmetinizdeyiz.</p>
    `,
    features: ['Sıfır Hasar Riski', 'Hızlı Yükleme', 'Bina Yönetimi Dostu', '25. Kata Kadar Erişim', 'Ekonomik Fiyat'],
    faqs: [
        { question: "Asansör her binaya kurulabilir mi?", answer: "Balkon veya pencere cephesinin yola bakması ve elektrik tellerinin engel olmaması durumunda %95 oranında kurulum yapılabilmektedir." },
        { question: "Kaçıncı kata kadar çıkıyor?", answer: "70 metreye kadar (yaklaşık 25. kat) ulaşabilen asansörlerimiz mevcuttur." }
    ]
  },
  'asansor-kiralama': {
    slug: 'asansor-kiralama',
    title: 'Adana Asansör Kiralama',
    metaTitle: 'Adana Kiralık Asansör - Saatlik ve Günlük Nakliye Asansörü',
    metaDescription: 'Adana kiralık asansör hizmeti. Mobilyacılar, inşaat firmaları ve evden eve nakliyatçılar için uygun fiyatlı saatlik yük asansörü kiralama.',
    subtitle: 'Mobilyacılar ve İnşaat Firmaları İçin Çözüm Ortağı',
    image: IMAGES.lift,
    content: `
      <p class="lead"><strong>Adana asansör kiralama</strong> hizmetimizle, kendi aracıyla taşıma yapan firmalara, mobilyacılara, beyaz eşya servislerine ve inşaat firmalarına destek oluyoruz.</p>
      <h3>Kimler Asansör Kiralayabilir?</h3>
      <ul class="list-disc pl-5 mb-4">
        <li><strong>Mobilya Firmaları:</strong> Müşterinize sattığınız ürünleri yüksek katlara çıkarmak için.</li>
        <li><strong>İnşaat Firmaları:</strong> Kapı, pencere, parke, fayans gibi malzemeleri kata çıkarmak veya moloz indirmek için.</li>
      </ul>
      <h3>Kiralama Seçenekleri</h3>
      <p>İhtiyacınıza göre saatlik, tek seferlik kurulum veya günlük kiralama seçeneklerimiz mevcuttur.</p>
    `,
    features: ['Saatlik Kiralama', 'Günlük Kiralama', 'Operatörlü Hizmet', 'Yüksek Katlara Erişim', 'Uygun Fiyat'],
    faqs: [
        { question: "Saatlik kiralama ücreti nedir?", answer: "Fiyatlar kat yüksekliğine ve işin süresine göre değişmektedir. Lütfen güncel fiyat için arayınız." },
        { question: "Operatör hizmete dahil mi?", answer: "Evet, asansörü kullanan uzman operatörümüz fiyatlara dahildir." }
    ]
  },
  'sehir-ici-nakliyat': {
    slug: 'sehir-ici-nakliyat',
    title: 'Adana Şehir İçi Nakliyat',
    metaTitle: 'Adana Şehir İçi Nakliyat - Çukurova Seyhan Yüreğir Taşıma',
    metaDescription: 'Adana şehir içi nakliyat firması. Çukurova, Seyhan, Yüreğir, Sarıçam ilçeleri arasında güvenli, ucuz ve kaliteli ev taşıma hizmeti.',
    subtitle: 'Adana\'nın Her Mahallesine Aynı Gün Teslimat',
    image: IMAGES.truck1,
    content: `
      <p class="lead"><strong>Adana şehir içi nakliyat</strong> hizmetimizle, Çukurova, Seyhan, Yüreğir ve Sarıçam ilçeleri arasında hızlı ve güvenli taşımacılık sunuyoruz.</p>
      <h3>Aynı Gün İçinde Taşının</h3>
      <p>Şehir içi taşımalarda mesafe kısa olduğu için işlemlerimiz çok daha hızlıdır. Sabah saatlerinde başlayan paketleme ve yükleme işlemi, öğleden sonra yeni evinizde montaj ve yerleşim ile son bulur.</p>
      <h3>Küçük Kamyon (Kamyonet) Hizmeti</h3>
      <p>Eşyanız az ise (1+1, öğrenci evi, parça eşya) büyük kamyon tutmanıza gerek yok. Şehir içi trafiğine uygun, daha küçük boyutlu ve ekonomik araçlarımızla "Adana pikap nakliye" hizmeti de veriyoruz.</p>
    `,
    features: ['Aynı Gün Teslimat', 'Kamyonet Seçeneği', 'Parça Eşya Taşıma', 'Ekonomik Şehir İçi Fiyatlar', '7/24 Hizmet'],
    faqs: [
        { question: "Şehir içi taşımada sigorta var mı?", answer: "Evet, şehir içi mesafelerde de emtia sigortası uygulanmaktadır." },
        { question: "Ne zaman randevu almalıyım?", answer: "Şehir içi taşımalarda 3-4 gün önceden aramanız yeterlidir." }
    ]
  }
};

export const AREA_DETAILS: Record<string, AreaDetailContent> = {
  'saricam-nakliye': {
    slug: 'saricam-nakliye',
    title: 'Sarıçam Evden Eve Nakliyat',
    metaTitle: 'Sarıçam Nakliye - Adana Sarıçam Evden Eve Taşımacılık',
    metaDescription: 'Adana Sarıçam ilçesinde ev taşıma hizmeti. Çukurova Üniversitesi, TOKİ ve yeni yerleşim bölgelerinde asansörlü ve garantili nakliyat.',
    subtitle: 'Sarıçam Bölgesinin En Güvenilir Nakliyecisi',
    image: IMAGES.truck1,
    content: `
      <p>Adana'nın hızla gelişen ve kentsel dönüşümün merkezi haline gelen ilçesi <strong>Sarıçam</strong>'da artan nüfusla birlikte nakliye ihtiyaçları da çeşitlenmektedir. Firmamız, Sarıçam'ın her mahallesine özel çözümler sunmaktadır.</p>
      
      <h3>Sarıçam Evden Eve Nakliyat</h3>
      <p>Sarıçam'daki TOKİ konutları, kooperatif evleri ve site projelerine taşınırken profesyonel destek almanız şarttır. <strong>Sarıçam evden eve nakliyat</strong> ekibimiz, eşyalarınızı birinci sınıf ambalaj malzemeleri ile paketler, mobilyalarınızı demonte eder ve yeni evinizde kurulumunu gerçekleştirir. Öğrenci, memur ve aileler için uygun fiyat avantajlarımız bulunmaktadır.</p>
      
      <h3>Sarıçam Asansörlü Taşımacılık</h3>
      <p>Bölgedeki binaların büyük çoğunluğu yüksek katlıdır. Eşyalarınızı merdivenlerden taşımak hem zaman kaybıdır hem de hasar riskini artırır. <strong>Sarıçam asansörlü nakliyat</strong> hizmetimizle, 25. kata kadar ulaşabilen modüler asansörlerimizi kullanarak eşyalarınızı balkondan veya pencereden direkt aracımıza yüklüyoruz.</p>
      
      <h3>Sarıçam Şehir İçi Nakliye</h3>
      <p>Sarıçam'dan Çukurova'ya, Seyhan'a veya Yüreğir'e taşınmak istediğinizde geniş araç filomuzla hizmetinizdeyiz. Eşya yoğunluğunuza göre büyük kamyon veya <a href="/hacim-hesaplama" class="text-primary hover:underline">kamyonet</a> seçeneklerimiz mevcuttur.</p>
    `,
    districtInfo: { population: '220.000+', distance: '15 km', transportType: 'Asansörlü Kamyon' }
  },
  'seyhan-nakliye': {
    slug: 'seyhan-nakliye',
    title: 'Seyhan Evden Eve Nakliyat',
    metaTitle: 'Seyhan Nakliye - Adana Seyhan Ev Taşıma Firmaları',
    metaDescription: 'Adana Seyhan ilçesi nakliyat hizmetleri. Gazipaşa, Ziyapaşa, Baraj Yolu bölgesinde asansörlü ve sigortalı evden eve taşımacılık.',
    subtitle: 'Seyhan\'ın Dar Sokaklarına Özel Çözümler',
    image: IMAGES.truck1,
    content: `
      <p>Adana'nın kalbi ve en eski yerleşim yerlerinden biri olan <strong>Seyhan</strong>'da taşınmak tecrübe gerektirir. Dar sokaklar, yoğun trafik ve bitişik nizam binalar nakliye sürecini zorlaştırabilir, ancak uzman ekibimiz için engel değildir.</p>
      
      <h3>Seyhan Evden Eve Nakliyat</h3>
      <p>Seyhan'ın tarihi dokusuna ve kentsel dönüşüm bölgelerine hakim şoförlerimizle hizmet veriyoruz. <strong>Seyhan evden eve nakliyat</strong> işlemlerimizde, eşyalarınızın güvenliği için havalı naylonlar ve özel koruyucu battaniyeler kullanıyoruz. Gazipaşa, Ziyapaşa, Baraj Yolu gibi yoğun bölgelerde randevulu ve planlı çalışarak trafiği aksatmadan taşınmanızı sağlıyoruz.</p>
      
      <h3>Seyhan Asansörlü Taşıma</h3>
      <p>Eski tip binaların dar merdiven boşluklarında eşya taşımak mobilyalarınıza zarar verebilir. Bu riski ortadan kaldırmak için <strong>Seyhan asansörlü taşıma</strong> sistemlerimizi devreye sokuyoruz. Uygun cephesi olan her binaya asansör kurarak hızlı ve güvenli nakliye sağlıyoruz.</p>
      
      <h3>Seyhan Parça Eşya Taşıma</h3>
      <p>Özellikle öğrenci evleri ve bekarların yoğun olduğu Seyhan bölgesinde, az miktardaki eşyalarınız için ekonomik <strong>Seyhan kamyonet nakliye</strong> hizmetimiz mevcuttur.</p>
    `,
    districtInfo: { population: '790.000+', distance: 'Merkez', transportType: 'Kamyon & Kamyonet' }
  },
  'cukurova-nakliye': {
    slug: 'cukurova-nakliye',
    title: 'Çukurova Evden Eve Nakliyat',
    metaTitle: 'Çukurova Nakliye - Turgut Özal Kenan Evren Ev Taşıma',
    metaDescription: 'Adana Çukurova ilçesi nakliyat firması. Turgut Özal, Kenan Evren, Güzelyalı mahallelerinde lüks, asansörlü ve sigortalı taşımacılık.',
    subtitle: 'Yüksek Katlı Binaların Nakliye Uzmanı',
    image: IMAGES.lift,
    content: `
      <p>Adana'nın modern yüzü <strong>Çukurova</strong>, geniş bulvarları ve gökdelenleriyle bilinir. Turgut Özal, Kenan Evren ve Süleyman Demirel bulvarlarındaki rezidans ve sitelere taşınmak için profesyonel ekipman şarttır.</p>
      
      <h3>Çukurova Evden Eve Nakliyat</h3>
      <p>Bölgedeki site yönetimlerinin kurallarına harfiyen uyan firmamız, bina asansörlerini meşgul etmeden ve ortak alanlara zarar vermeden taşıma yapar. <strong>Çukurova evden eve nakliyat</strong> hizmetimizde, eşyalarınız sigortalanır ve uzman marangozlarımız tarafından mobilyalarınızın söküm-kurulum işlemleri titizlikle yapılır.</p>
      
      <h3>Çukurova Asansörlü Nakliye</h3>
      <p>15 kat ve üzeri binaların yoğun olduğu Çukurova'da, 70 metreye kadar çıkabilen dev asansörlerimizle hizmet veriyoruz. <strong>Çukurova asansörlü nakliyat</strong> sayesinde, eşyalarınız onlarca katı saniyeler içinde inip çıkarak hasar görmeden yeni evinize ulaşır.</p>
      
      <h3>Çukurova Ofis Taşıma</h3>
      <p>Bölgedeki plaza ve iş merkezleri için kurumsal <strong>Çukurova ofis taşıma</strong> çözümleri sunuyoruz. İş yeriniz taşınırken iş akışınızın bozulmaması için hızlı ve planlı hareket ediyoruz.</p>
    `,
    districtInfo: { population: '380.000+', distance: '5 km', transportType: '25. Kat Asansör' }
  },
  'yuregir-nakliye': {
    slug: 'yuregir-nakliye',
    title: 'Yüreğir Evden Eve Nakliyat',
    metaTitle: 'Yüreğir Nakliye - Adana Yüreğir Ucuz Nakliyat',
    metaDescription: 'Adana Yüreğir ilçesi evden eve nakliyat. Kışla, Kozan Yolu, Karataş Yolu bölgesinde uygun fiyatlı kamyonet ve nakliye hizmeti.',
    subtitle: 'Yüreğir İçin Ekonomik Nakliye Fırsatları',
    image: IMAGES.truck2,
    content: `
      <p>Kentsel dönüşümle çehresi değişen <strong>Yüreğir</strong>, hem modern siteleri hem de geleneksel müstakil evleri barındırır. Adana Nakliye olarak Yüreğir'in her sokağını avucumuzun içi gibi biliyoruz.</p>
      
      <h3>Yüreğir Evden Eve Nakliyat</h3>
      <p>Bütçe dostu fiyat politikamızla Yüreğir halkının yanındayız. <strong>Yüreğir evden eve nakliyat</strong> hizmetimizde kaliteden ödün vermeden, her bütçeye uygun taşıma paketleri sunuyoruz. İster anahtar teslim tam kapsamlı taşıma, ister sadece araç ve şoför hizmeti alabilirsiniz.</p>
      
      <h3>Yüreğir Kamyonet Nakliye</h3>
      <p>Dar sokaklı mahallelerdeki müstakil ev taşımalarında veya az eşyalı taşınmalarda büyük kamyonlar hantal kalabilir. <strong>Yüreğir kamyonet nakliye</strong> servisimizdeki pikap ve orta boy araçlarımızla dar sokaklara rahatça giriyor, eşyalarınızı kapınızdan alıyoruz.</p>
      
      <h3>Yüreğir Şehir İçi Nakliyat</h3>
      <p>Yüreğir'den Sarıçam'a, Seyhan'a veya başka bir ilçeye taşınırken, eşyalarınızın zarar görmemesi için araçlarımızda sabitleme sistemleri kullanıyoruz. Güvenli ve hızlı nakliyenin adresi Adana Nakliye.</p>
    `,
    districtInfo: { population: '410.000+', distance: '3 km', transportType: 'Kamyon' }
  },
  'ceyhan-nakliye': {
    slug: 'ceyhan-nakliye',
    title: 'Ceyhan Evden Eve Nakliyat',
    metaTitle: 'Ceyhan Nakliye - Adana Ceyhan Arası Ev Taşıma',
    metaDescription: 'Adana Ceyhan nakliyat firması. Ceyhan şehir içi ve Adana merkez arası günlük evden eve nakliyat seferleri. Sigortalı taşımacılık.',
    subtitle: 'Adana - Ceyhan Arası Güvenli Köprü',
    image: IMAGES.truck1,
    content: `
      <p>Adana'nın en büyük dış ilçelerinden biri olan <strong>Ceyhan</strong>, sanayi ve tarım potansiyeliyle sürekli göç alıp vermektedir. Bu hareketlilikte profesyonel bir çözüm ortağına ihtiyacınız var.</p>
      
      <h3>Ceyhan Evden Eve Nakliyat</h3>
      <p>Adana merkezden Ceyhan'a veya Ceyhan'dan Adana'ya taşınmak istediğinizde, kilometrenin önemi yok. <strong>Ceyhan evden eve nakliyat</strong> hizmetimizle eşyalarınızı uzun yola dayanıklı şekilde paketliyor, sarsıntısız çelik kasa kamyonlarımızla taşıyoruz.</p>
      
      <h3>Ceyhan Asansörlü Taşımacılık</h3>
      <p>Ceyhan ilçe merkezindeki apartmanlarda merdiven sorunu yaşamadan taşınmanız için asansörlü araçlarımızı Ceyhan'a getiriyoruz. <strong>Ceyhan asansörlü taşıma</strong> ile eşyalarınız çizilmeden, kırılmadan, yorulmadan yeni evinize yerleşiyor.</p>
      
      <h3>Ceyhan Şehirler Arası Nakliyat</h3>
      <p>Ceyhan'dan İstanbul, Ankara, İzmir gibi büyükşehirlere taşınmak isterseniz, şehirler arası nakliyat filomuz haftanın her günü hizmetinizdedir. Sigortalı ve sözleşmeli taşıma ile gözünüz arkada kalmaz.</p>
    `,
    districtInfo: { population: '160.000+', distance: '45 km', transportType: 'Çelik Kasa Kamyon' }
  },
  'pozanti-nakliye': {
    slug: 'pozanti-nakliye',
    title: 'Pozantı Evden Eve Nakliyat',
    metaTitle: 'Pozantı Nakliye - Yayla ve Ev Taşıma Hizmeti',
    metaDescription: 'Adana Pozantı yayla evi taşıma ve evden eve nakliyat. Akçatekir, Bürücek, Kamışlı bölgelerine asansörlü, kamyonet ve nakliye hizmeti.',
    subtitle: 'Yayla Yollarının Ustası',
    image: IMAGES.truck2,
    content: `
      <p>Adana'nın yayla turizmi merkezi olan <strong>Pozantı</strong> ilçesinde, hem yazlıkçılar hem de yerleşik halk için profesyonel taşıma çözümleri sunuyoruz. Eşyalarınızın zorlu yol koşullarında zarar görmemesi için özel ambalajlama teknikleri kullanıyor, çelik kasalı araçlarımızla sevkiyat sağlıyoruz.</p>

      <h3>Pozantı Evden Eve Nakliyat</h3>
      <p>Yaz sezonunun açılmasıyla birlikte yayla göçü başlar. Bu süreçte eşyalarınızın güvenle taşınması için <strong>Pozantı evden eve nakliyat</strong> ekibimiz yanınızdadır. Akçatekir, Bürücek, Kamışlı ve ilçe merkezindeki evlerinize eşyalarınızı sorunsuz bir şekilde ulaştırıyoruz.</p>

      <h3>Pozantı Asansörlü Taşıma</h3>
      <p>Pozantı merkezde ve yayla sitelerinde bulunan yüksek katlı binalar için <strong>Pozantı asansörlü nakliyat</strong> hizmetimiz devreye girmektedir. Bina merdivenlerini kullanmadan, balkondan balkona kurulan sistemimizle eşyalarınız çizilmeden taşınır. Özellikle dar merdivenli yayla evleri için ideal bir çözümdür.</p>

      <h3>Pozantı Şehir İçi Nakliyeci</h3>
      <p>İster Pozantı içinde mahalleden mahalleye, ister Adana merkezden Pozantı'ya taşının; şehir içi nakliye ekibimiz aynı gün teslimat garantisiyle çalışmaktadır. Eşyalarınız sabah alınır, öğle saatlerinde yeni adresinizde kurulmuş olur.</p>

      <h3>Pozantı Kamyonet Nakliyeci</h3>
      <p>Az miktardaki eşyalarınız, parça eşyalarınız veya yayla erzaklarınız için büyük kamyon tutmanıza gerek yok. <strong>Pozantı kamyonet nakliye</strong> hizmetimizle, uygun fiyatlı pikap ve panelvan araçlarımız hizmetinizdedir. Ekonomik ve hızlı bir nakliye deneyimi için bizi arayın.</p>
    `,
    districtInfo: { population: '20.000+', distance: '80 km', transportType: 'Yüksek Torklu Kamyon' }
  },
  'karaisali-nakliye': {
    slug: 'karaisali-nakliye',
    title: 'Karaisalı Evden Eve Nakliyat',
    metaTitle: 'Karaisalı Nakliye - Adana Karaisalı Taşımacılık',
    metaDescription: 'Karaisalı evden eve nakliyat. Kapıkaya Kanyonu, Varda Köprüsü çevresi köylere ve ilçe merkezine güvenli nakliye ve kamyonet hizmeti.',
    subtitle: 'Doğa İle İç İçe Güvenli Nakliyat',
    image: IMAGES.truck1,
    content: `
      <p>Doğasıyla büyüleyen <strong>Karaisalı</strong> ilçesine ve köylerine ulaşım bazen zorlu olabilir. Ancak Adana Nakliye'nin deneyimli şoförleri, Karaisalı'nın tüm yollarına hakimdir.</p>
      
      <h3>Karaisalı Evden Eve Nakliyat</h3>
      <p>İlçe merkezine veya kırsal mahallelere taşınırken eşyalarınızın tozlanmaması ve zarar görmemesi için kapalı kasa araçlar kullanıyoruz. <strong>Karaisalı evden eve nakliyat</strong> hizmetimizde, eşyalarınız sigortalanır ve uzman personelimizce yerleştirilir.</p>
      
      <h3>Karaisalı Kamyonet Nakliye</h3>
      <p>Hafta sonu evi, bağ evi veya köy evi eşyalarınız için küçük araçlarımız mevcuttur. <strong>Karaisalı kamyonet nakliye</strong> ile parça eşyalarınızı, beyaz eşyalarınızı veya mobilyalarınızı uygun fiyata taşıtabilirsiniz.</p>
      
      <h3>Karaisalı Şehir İçi Nakliyat</h3>
      <p>Adana'dan Karaisalı'ya veya Karaisalı içindeki taşınmalarınızda, asansörlü ve asansörsüz seçeneklerimizle hizmetinizdeyiz. Profesyonel ekip, güler yüzlü hizmet.</p>
    `,
    districtInfo: { population: '22.000+', distance: '50 km', transportType: 'Kamyon' }
  },
  'kozan-nakliye': {
    slug: 'kozan-nakliye',
    title: 'Kozan Evden Eve Nakliyat',
    metaTitle: 'Kozan Nakliye - Adana Kozan Ev Taşıma',
    metaDescription: 'Adana Kozan arası evden eve nakliyat. Sigortalı, asansörlü Kozan taşımacılık firması. Şehir içi ve şehirler arası Kozan nakliyat.',
    subtitle: 'Kozan\'a Profesyonel Dokunuş',
    image: IMAGES.truck2,
    content: `
      <p>Tarihi ve kültürel zenginliğiyle bilinen <strong>Kozan</strong>, Adana'nın önemli merkezlerinden biridir. Kozan'da yaşayacağınız taşınma deneyimini, Adana Nakliye kalitesiyle sorunsuz hale getiriyoruz.</p>
      
      <h3>Kozan Evden Eve Nakliyat</h3>
      <p>Kozan merkez, Varsaklar, Tufanpaşa gibi mahallelerdeki taşınmalarınızda A'dan Z'ye hizmet sunuyoruz. <strong>Kozan evden eve nakliyat</strong> sürecinde ambalajlama, taşıma ve montaj işlemlerinin tamamı firmamıza aittir. Size sadece yeni evinizin keyfini sürmek kalır.</p>
      
      <h3>Kozan Asansörlü Taşımacılık</h3>
      <p>Kozan'daki yeni yapılaşmayla birlikte artan yüksek katlı binalar için asansörlü araçlarımız hazırdır. <strong>Kozan asansörlü nakliyat</strong> ile eşyalarınız merdiven dairesine değmeden, hızlı ve güvenli bir şekilde taşınır. Zaman ve iş gücünden tasarruf edersiniz.</p>
      
      <h3>Kozan Adana Arası Nakliye</h3>
      <p>Kozan'dan Adana merkeze veya Adana'dan Kozan'a günlük seferlerimizle eşyalarınızı bekletmeden taşıyoruz. Parça eşya taşıma veya komple ev taşıma seçeneklerimiz için bizi arayarak fiyat teklifi alabilirsiniz.</p>
    `,
    districtInfo: { population: '130.000+', distance: '70 km', transportType: 'Kamyon' }
  }
};

export const BREADCRUMB_MAP: Record<string, string> = {
  'hizmetler': 'Hizmetler',
  'hakkimizda': 'Hakkımızda',
  'galeri': 'Galeri',
  'sss': 'S.S.S.',
  'iletisim': 'İletişim',
  'teklif-al': 'Teklif Al',
  'hacim-hesaplama': 'Hacim Hesaplama',
  'evden-eve-nakliyat': 'Evden Eve Nakliyat',
  'ofis-tasima': 'Ofis Taşıma',
  'asansorlu-nakliyat': 'Asansörlü Nakliyat',
  'asansor-kiralama': 'Asansör Kiralama',
  'sehir-ici-nakliyat': 'Şehir İçi Nakliyat',
  'bolgeler': 'Hizmet Bölgeleri',
  'saricam-nakliye': 'Sarıçam Nakliye',
  'seyhan-nakliye': 'Seyhan Nakliye',
  'cukurova-nakliye': 'Çukurova Nakliye',
  'yuregir-nakliye': 'Yüreğir Nakliye',
  'ceyhan-nakliye': 'Ceyhan Nakliye',
  'pozanti-nakliye': 'Pozantı Nakliye',
  'karaisali-nakliye': 'Karaisalı Nakliye',
  'kozan-nakliye': 'Kozan Nakliye',
  'blog': 'Blog'
};
