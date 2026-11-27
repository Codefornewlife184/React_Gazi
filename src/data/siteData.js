// GAZİ TUR - Merkezi site verileri (TR / EN)
// Metin alanları { tr, en } formatındadır. pickLang(lang, value) ile seçilir.

export function pickLang(lang, value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map((v) => pickLang(lang, v));
  if (typeof value === 'object') {
    if ('tr' in value || 'en' in value) return value[lang] || value.tr || '';
    const result = {};
    for (const k of Object.keys(value)) result[k] = pickLang(lang, value[k]);
    return result;
  }
  return value;
}

export const contact = {
  phone: '0533 416 91 20',
  phoneHref: 'tel:+905334169120',
  officePhone: '0224 452 0009',
  officePhoneHref: 'tel:+902244520009',
  whatsapp: '0533 416 91 20',
  whatsappHref: 'https://wa.me/905334169120',
  email: 'info@gazitur.com',
  email2: 'muhasebe@gazitur.com',
  address: [
    'Akpınar Mahallesi',
    'Mudanya Caddesi',
    'Şehit Mümin Mutlu Sokak Güner Apartmanı',
    'D : 1 / 5 , 16160',
    'Osmangazi / Bursa',
  ],
  addressShort: 'Akpınar Mah., Mudanya Cad., Şehit Mümin Mutlu Sok. Güner Apt. D:1/5, 16160 Osmangazi / Bursa',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12182.467683255101!2d28.97394230426161!3d40.23981893182487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca169ddc129d7b%3A0x892de31ebd9a0a1c!2sGazi%20Tur!5e0!3m2!1str!2str!4v1794949734927!5m2!1str!2str',
  instagram: 'https://www.instagram.com/',
  twitter: 'https://twitter.com/',
  linkedin: 'https://www.linkedin.com/',
  workingHours: { tr: 'Hafta içi 08:00 - 18:00', en: 'Weekdays 08:00 - 18:00' },
};

export const nav = [
  { label: { tr: 'Anasayfa', en: 'Home' }, to: '/' },
  {
    label: { tr: 'Kurumsal', en: 'Corporate' },
    children: [
      { label: { tr: 'Hakkımızda', en: 'About Us' }, to: '/hakkimizda' },
      { label: { tr: 'Çerez Politikası', en: 'Cookie Policy' }, to: '/cerez-politikasi' },
      { label: { tr: 'Gizlilik Politikası', en: 'Privacy Policy' }, to: '/gizlilik-politikasi' },
      { label: { tr: 'Kullanım Koşulları', en: 'Terms of Use' }, to: '/kullanim-kosullari' },
      { label: { tr: 'İletişim', en: 'Contact' }, to: '/iletisim' },
    ],
  },
  {
    label: { tr: 'Hizmetlerimiz', en: 'Services' },
    children: [
      { label: { tr: 'Tüm Hizmetler', en: 'All Services' }, to: '/hizmetlerimiz' },
      { label: { tr: 'Personel Taşımacılığı', en: 'Personnel Transportation' }, to: '/hizmetlerimiz/personel-tasimaciligi' },
      { label: { tr: 'Öğrenci Taşımacılığı', en: 'Student Transportation' }, to: '/hizmetlerimiz/ogrenci-tasimaciligi' },
    ],
  },
  { label: { tr: 'Referanslar', en: 'References' }, to: '/referanslar' },
  { label: { tr: 'Galeri', en: 'Gallery' }, to: '/galeri' },
  { label: { tr: 'İletişim', en: 'Contact' }, to: '/iletisim' },
];

export const hero = {
  badge: { tr: 'Her Yolculukta Güven, Her Adımda Tecrübe', en: 'Trust in Every Journey, Experience in Every Step' },
  title: {
  tr: 'Bursa Personel ve Öğrenci\nTaşımacılığı',
  en: 'Personnel and Student\nTransportation in Bursa',
},
  subtitle: {
    tr: "GAZİ TUR, Bursa'da işletmeler için personel taşımacılığı; okullar ve aileler için öğrenci servisi sunar. Ulaşım ihtiyacınızı, güzergâhınızı ve servis saatlerinizi paylaşın; size özel teklif hazırlayalım.",
    en: 'GAZİ TUR provides employee transportation for businesses and student shuttles for schools and families in Bursa. Share your route and schedule to request a transportation plan.',
  },
  slides: [
    { image: '/images/gazi-img/s-1.webp', alt: { tr: 'Gazi Tur modern servis aracı', en: 'Gazi Tur modern service vehicle' } },
    { image: '/images/gazi-img/s-2.webp', alt: { tr: 'Gazi Tur personel taşımacılığı filosu', en: 'Gazi Tur personnel transportation fleet' } },
  ],
};

export const heroFeatures = [
  { tr: 'Rehber Personel', en: 'Guide Staff' },
  { tr: 'Anlık Konum Takibi', en: 'Real-time Location Tracking' },
  { tr: 'Tam Sigortalı Araçlar', en: 'Fully Insured Vehicles' },
];

export const stats = [
  { value: '35+', label: { tr: 'Yıllık Tecrübe', en: 'Years of Experience' }, icon: 'experience' },
  { value: '150+', label: { tr: 'Araçlık Modern Filo', en: 'Vehicle Modern Fleet' }, icon: 'fleet' },
  { value: '50+', label: { tr: 'Kurumsal İş Ortağı', en: 'Corporate Partners' }, icon: 'partner' },
  { value: '7/24', label: { tr: 'GPS Araç Takibi', en: 'GPS Vehicle Tracking' }, icon: 'gps' },
];

export const securityStandards = {
  eyebrow: { tr: 'Teknoloji ve Güvenlik Standartları', en: 'Technology and Security Standards' },
  title: { tr: 'Güvenliğinizi her aşamada teknolojiyle destekliyoruz', en: 'We support your safety with technology at every stage' },
  subtitle: {
    tr: 'Sorumluluklarımızdan araç takibine kadar tüm süreçlerimizi somut güven unsurları ve modern teknolojilerle yönetiyoruz.',
    en: 'We manage all our processes, from responsibilities to vehicle tracking, with concrete safety elements and modern technologies.',
  },
  items: [
    {
      icon: 'shield',
      title: { tr: 'Sorumluluklarımız', en: 'Our Responsibilities' },
      text: {
        tr: 'Araçlarımız servis plakalı kasko ve koltuk sigortalıdır. Tüm evraklarımız tam, trafiğe çıkmasına engel bulunmayan 16+1 kişilik araçlarla periyodik bakımları aksatılmadan hizmet veriyoruz.',
        en: 'Our vehicles are insured with service plate casco and seat insurance. All our documents are complete, and we provide service with 16+1 seater vehicles with no obstacles to traffic, with periodic maintenance done without interruption.',
      },
    },
    {
      icon: 'driver',
      title: { tr: 'Sürücülerimiz', en: 'Our Drivers' },
      text: {
        tr: 'Sürücülerimiz en az 5 yıllık ağır vasıta ehliyetine, SRC ve psikoteknik belgelerine sahiptir. Sabıka kaydı ve sağlık raporları mevcuttur.',
        en: 'Our drivers have at least 5 years of heavy vehicle license, SRC and psychotechnical certificates. Criminal records and health reports are available.',
      },
    },
    {
      icon: 'gps',
      title: { tr: 'Araç Takip Sistemi', en: 'Vehicle Tracking System' },
      text: {
        tr: 'Tüm araçlarımız GPS ile 7/24 izlenir. Veliler ve kurumlar için mobil takip uygulamasıyla anlık konum ve güzergah bilgisine erişim sağlanır.',
        en: 'All our vehicles are monitored 24/7 via GPS. Real-time location and route information is accessible via mobile tracking application for parents and institutions.',
      },
    },
    {
      icon: 'app',
      title: { tr: 'Mobil Takip Uygulaması', en: 'Mobile Tracking Application' },
      text: {
        tr: 'Veli ve kurum takip uygulamamız sayesinde aracın konumu, varış bilgisi ve güzergah hareketleri anlık olarak görüntülenebilir.',
        en: 'Thanks to our parent and institution tracking application, vehicle location, arrival information and route movements can be viewed instantly.',
      },
    },
    {
      icon: 'maintenance',
      title: { tr: 'Periyodik Araç Bakımları', en: 'Periodic Vehicle Maintenance' },
      text: {
        tr: 'Servis filomuz maksimum 5 yaş ile sınırlıdır. İç-dış temizlik, kış ekipmanları ve mecburi teçhizatlar düzenli olarak kontrol edilir.',
        en: 'Our service fleet is limited to a maximum age of 5 years. Interior-exterior cleaning, winter equipment and mandatory accessories are regularly checked.',
      },
    },
    {
      icon: 'certificate',
      title: { tr: 'Belgeli Sürücüler', en: 'Certified Drivers' },
      text: {
        tr: 'İleri sürüş ve ilkyardım eğitimlerine katılan, psikoteknik belgeli sürücü kadromuzla yasal standartlara tam uyum sağlıyoruz.',
        en: 'We ensure full compliance with legal standards with our driver team who participate in advanced driving and first aid training and have psychotechnical certificates.',
      },
    },
  ],
};

export const trust = {
  title: {
    tr: "Bursa'da Personel ve Öğrenci Taşımacılığı",
    en: 'Personnel and Student Transportation in Bursa',
  },
  subtitle: {
    tr: "İşletmelerin vardiya ve güzergâh planlaması ile okulların servis ihtiyaçlarını Bursa'da kurumların ihtiyaçlarına göre değerlendiriyoruz.",
    en: 'We plan employee routes and shift schedules for businesses, and student shuttle services for schools in Bursa.',
  },
  items: [
    { icon: 'trust', title: { tr: 'Güvenilir', en: 'Reliable' }, text: { tr: 'Her yolculukta güven, her adımda tecrübeyle ilerliyoruz.', en: 'We progress with trust in every journey, experience in every step.' } },
    { icon: 'expert', title: { tr: 'Uzman', en: 'Expert' }, text: { tr: 'Servis taşımacılığında 35 yıllık uzmanlıkla güvenli çözümler sunar.', en: 'We offer safe solutions with 35 years of expertise in service transportation.' } },
    { icon: 'quality', title: { tr: 'Kalite', en: 'Quality' }, text: { tr: 'Kaliteli hizmet, memnuniyet ve güvenin birleştiği taşımacılık anlayışı.', en: 'A transportation approach that combines quality service, satisfaction and trust.' } },
    { icon: 'success', title: { tr: 'Başarı', en: 'Success' }, text: { tr: 'Disiplin, güven ve kaliteyle sürdürülen kalıcı bir başarı yolculuğu.', en: 'A lasting success journey sustained with discipline, trust and quality.' } },
  ],
};

export const services = [
  {
    id: 'personel',
    slug: 'personel-tasimaciligi',
    title: { tr: 'Personel Taşımacılığı', en: 'Personnel Transportation' },
    seoTitle: { tr: "Bursa Personel Taşımacılığı ve Personel Servisi", en: 'Employee Transportation and Shuttle Service in Bursa' },
    short: { tr: "Bursa'daki işletmeler için vardiya saatlerine uygun personel servisi ve güzergâh planlaması.", en: 'Employee shuttle routes for businesses in Bursa, planned around shift schedules.' },
    image: '/images/gazi-img/personel.webp',
    icon: 'briefcase',
    intro: {
      tr: "Bursa'daki fabrikalar, sanayi kuruluşları ve işletmeler için personel taşımacılığı planlıyoruz. Çalışan sayısı, güzergâh ve vardiya saatlerine göre araç ve servis programı oluşturuyoruz.",
      en: 'We plan employee transportation for factories, industrial facilities and businesses in Bursa. Routes, vehicles and shuttle schedules are planned around passenger numbers and shift times.',
    },
    features: [
      { tr: 'Rota optimizasyonu ile en kısa ve verimli güzergahlar', en: 'Shortest and most efficient routes with route optimization' },
      { tr: 'Vardiya saatlerine uygun esnek servis planlaması', en: 'Flexible service planning suitable for shift hours' },
      { tr: 'İş hacmine göre artırılıp azaltılabilen araç tahsisi', en: 'Vehicle allocation that can be increased or decreased according to workload' },
      { tr: 'Servis plakalı, kasko ve koltuk sigortalı araçlar', en: 'Vehicles with service plate, casco and seat insurance' },
      { tr: 'Kurum yetkilisiyle anlık iletişim ve raporlama', en: 'Instant communication and reporting with institution official' },
    ],
    usage: [
      { tr: 'Fabrika ve üretim tesisleri personel servisi', en: 'Factory and production facility personnel service' },
      { tr: 'Plaza ve ofis çalışanı taşımacılığı', en: 'Plaza and office employee transportation' },
      { tr: 'Etkinlik, organizasyon ve toplu ulaşım', en: 'Events, organizations and public transportation' },
      { tr: 'Vardiyalı çalışan taşıma programları', en: 'Shift worker transportation programs' },
    ],
  },
  {
    id: 'ogrenci',
    slug: 'ogrenci-tasimaciligi',
    title: { tr: 'Öğrenci Taşımacılığı', en: 'Student Transportation' },
    seoTitle: { tr: 'Bursa Öğrenci Taşımacılığı ve Okul Servisi', en: 'Student Transportation and School Shuttles in Bursa' },
    short: { tr: "Bursa'da öğrenci taşımacılığı ve okul servisi için güzergâh, hizmet bölgesi ve servis süreci hakkında bilgi alın.", en: 'Ask about routes, service areas and shuttle arrangements for student transportation in Bursa.' },
    image: '/images/gazi-img/ogrenci.webp',
    icon: 'school',
    intro: {
      tr: "Bursa'da öğrenci taşımacılığı ve okul servisi süreçlerini okulların güzergâh ve saat ihtiyaçlarına göre planlıyoruz. Rehber personel, araç takip sistemi ve okul taşıtı donanımları hakkında hizmet kapsamı için ekibimizden bilgi alın.",
      en: 'We plan student transportation and school shuttle services in Bursa around each school’s route and schedule needs. Contact our team for details about attendants, vehicle tracking and school transport equipment.',
    },
    features: [
      { tr: 'Servis rehber öğretmeni ve eğitimli personel', en: 'Service guide teacher and trained staff' },
      { tr: 'Emniyet kemeri sensörü ve anlık konum takibi', en: 'Seat belt sensor and real-time location tracking' },
      { tr: 'Öğrencilerin açamayacağı otomatik kapı sistemi', en: 'Automatic door system that students cannot open' },
      { tr: 'Standartlara uygun ışıklı "DUR" levhası ve okul taşıtı yazısı', en: 'Standard-compliant illuminated "STOP" sign and school vehicle text' },
      { tr: 'Psikoteknik belgeli, sabıka kaydı kontrol edilmiş sürücüler', en: 'Drivers with psychotechnical certificate and checked criminal record' },
    ],
    usage: [
      { tr: 'Okul öncesi, ilkokul ve ortaokul servisi', en: 'Preschool, primary and middle school service' },
      { tr: 'Lise ve özel okul öğrenci taşımacılığı', en: 'High school and private school student transportation' },
      { tr: 'Kurs ve etüt merkezi ulaşımı', en: 'Course and study center transportation' },
      { tr: 'Kampüs ve üniversite ring servisi', en: 'Campus and university shuttle service' },
    ],
  },
];

export const about = {
  title: { tr: "1990'dan Bu Yana Bursa'da Taşımacılık", en: 'Transportation in Bursa Since 1990' },
  lead: {
    tr: "GAZİ TUR, personel taşımacılığı hizmetine 1990 yılında Bursa'da başladı. Bugün işletmeler için personel servisi, okullar ve aileler için öğrenci taşımacılığı hizmetleri sunuyoruz.",
    en: 'GAZİ TUR began providing employee transportation in Bursa in 1990. Today, we provide employee shuttles for businesses and student transportation for schools and families.',
  },
  paragraphs: [
    {
      tr: "35 yılı aşan sektör deneyimimizle Bursa'daki kurumların personel servisi ve öğrenci taşıma ihtiyaçlarını değerlendiriyoruz. Personel taşımacılığında vardiya ve çalışan güzergâhlarını; öğrenci servisinde okul saatleri ve belirlenen durakları dikkate alıyoruz.",
      en: 'With more than 35 years in transportation, we work with organizations in Bursa to understand their employee shuttle and student transport needs. Plans take shift times and employee routes or school schedules and agreed stops into account.',
    },
    {
      tr: 'Her kurumun ulaşım planı farklıdır. Hizmet türü, ilçe ve güzergâh, tahmini yolcu sayısı ve servis saatleri teklif öncesinde birlikte değerlendirilir; hizmet uygunluğu operasyon koşullarına göre netleştirilir.',
      en: 'Every organization has different transportation needs. Before preparing a quote, we discuss the service type, district and route, estimated passenger count and schedule, then confirm feasibility based on operating requirements.',
    },
    {
      tr: "Çalışma yaklaşımımız; açık iletişim, planlı koordinasyon ve taşımacılık mevzuatına uygun hizmet sunmaktır. Bursa'da personel servisi veya öğrenci taşımacılığı hakkında bilgi almak için ekibimizle iletişime geçebilirsiniz.",
      en: 'Our approach is based on clear communication, planned coordination and service in line with transportation regulations. Contact our team to discuss employee shuttles or student transportation in Bursa.',
    },
  ],
  highlight: { tr: 'Güvenilir taşımacılık, doğru planlama ve açık iletişimle başlar.', en: 'Reliable transportation starts with thoughtful planning and clear communication.' },
  purpose: {
    title: { tr: 'Hizmet Amacımız', en: 'Our Service Purpose' },
    text: { tr: 'Personel servisinin, işletmenin çalışma saatleri ve üzerinde uzlaşılan güzergâha göre planlanması; çalışanların belirlenen duraklardan iş yerine ve dönüşte tekrar duraklarına ulaştırılmasıdır.', en: 'Our purpose is to plan employee shuttles around an organization’s working hours and agreed routes, transporting staff between designated stops and the workplace.' },
  },
  principles: [
    {
      title: { tr: '1) Servis Personeli Çalışma Disiplinimiz', en: '1) Our Service Staff Work Discipline' },
      text: { tr: 'Araçlarımız ve hizmet veren personelimiz tüm vasıf ve koşullara uygundur. Personel taşımasında gerekli emniyet şartlarını oluşturmak temel görevimizdir.', en: 'Our vehicles and service staff meet all qualifications and conditions. Creating the necessary safety conditions in personnel transportation is our basic duty.' },
    },
    {
      title: { tr: '2) Sorumluluklarımız', en: '2) Our Responsibilities' },
      text: { tr: 'Araçlarımız servis plakalı kasko ve koltuk sigortalıdır. Araçlarımız kanuni açıdan gerekli tüm evrakları tam, trafiğe çıkmasına engel bulunmayan 16+1 kişilik oturma yeri olan, periyodik bakımları aksatılmadan uygulanan Mercedes, Volkswagen, Fiat, Renault marka yeni araçlardır. Personel sayısına bağlı olarak yeterli sayıda araç tahsis edilir. Hizmet verecek araçlarımızdaki belirlenecek eksiklikler veya istenebilecek düzenlemeler servis yetkilisine bildirildiğinde en kısa zamanda yerine getirilecektir.', en: 'Our vehicles are insured with service plate casco and seat insurance. Our vehicles are new Mercedes, Volkswagen, Fiat, Renault brand vehicles with complete legal documents, 16+1 seating capacity with no obstacles to traffic, with periodic maintenance done without interruption. Sufficient number of vehicles are allocated depending on the number of personnel. Any deficiencies or requested adjustments in our service vehicles will be addressed as soon as possible when reported to the service official.' },
    },
    {
      title: { tr: '3) Sürücülerimiz', en: '3) Our Drivers' },
      text: { tr: 'Personelimizin tümü personel ve öğrenci taşımacılığında en az 5 yıllık ağır vasıta ehliyetine sahiptir. Firmamız tarafından düzenlenen ileri sürüş ve ilkyardım eğitimlerine katılmaktadır. Yasa gereğince uygulanmakta olan SRC ve psikoteknik sınavlarından geçmiş ve gerekli belgelere sahiptirler. Sürücülerimizin sabıka kayıtları ve sağlık raporları mevcut olup istenilmesi halinde firma ve okul yönetimlerine sunulmaktadır.', en: 'All our personnel have at least 5 years of heavy vehicle license in personnel and student transportation. They participate in advanced driving and first aid training organized by our company. They have passed the SRC and psychotechnical exams required by law and have the necessary certificates. Our drivers\' criminal records and health reports are available and presented to company and school administrations upon request.' },
    },
    {
      title: { tr: '4) Araçlarımız', en: '4) Our Vehicles' },
      text: { tr: 'Firmamıza ait ve bünyesinde çalışan araçlarımız maksimum 5 yaş ile sınırlıdır. Araçlarımızın iç ve dış temizliği düzenli olarak yapılmaktadır. Araçlarımızda kış aylarında kullanılmak üzere zincir, takoz, çeki halatı gibi malzemeler mevcuttur. Araçlarda bulundurulması gereken mecburi teçhizatlar (yangın söndürme cihazı, ilkyardım çantası, trafik seti) eksiksizdir. Araçlarımızın tüm ışıklandırma ve aydınlatma sistemleri standartlara uygun olarak çalışmaktadır. Havalandırma ve ısıtma sistemleri mevsim şartlarına uygun olarak çalışır vaziyettedir. Okul servis araçlarımızda arka camda standartlara uygun olan ışıklı "DUR" levhası ve "Okul Taşıtı" yazısı vardır. Okul servis araçlarımızda öğrencilerimizin açamayacağı şekilde otomatik kapı sistemleri ve öğrenci servis rehber öğretmeni mevcuttur. Tüm araçlarımız araç takip sistemi (GPS) ile izlenmektedir. Müşterilerimizin talep etmeleri durumunda sistemin sadece araç takip kısmını içeren bölümün şifreleri verilmektedir.', en: 'Vehicles owned and operated by our company are limited to a maximum age of 5 years. Interior and exterior cleaning of our vehicles is done regularly. Materials such as chains, chocks, tow ropes for winter months are available in our vehicles. Mandatory equipment (fire extinguisher, first aid kit, traffic set) is complete. All lighting systems of our vehicles operate according to standards. Ventilation and heating systems are operational according to seasonal conditions. Our school service vehicles have standard illuminated "STOP" sign and "School Vehicle" text on the rear window. Our school service vehicles have automatic door systems that students cannot open and student service guide teachers. All our vehicles are tracked by GPS. Upon customer request, passwords for the vehicle tracking part of the system are provided.' },
    },
    {
      title: { tr: '5) Servis Güzergahları', en: '5) Service Routes' },
      text: { tr: 'İşletmenin tanımladığı ve güzergah belirlenen tabela, aracın ön camında görünür şekilde yer alacaktır. Güzergah üzerinde personelin biniş ve iniş noktaları; trafik ve emniyet açısından uygun, karşılıklı mutabakatla tespit edilecektir. Aracımız mesai saatinin başlangıcında 15 ile 25 dakika, bitiminden 15 dakika önce işletmede olacak şekilde planlanması firmamız tarafından yapılır. Herhangi bir teknik arıza dan dolayı servis aksaması söz konusu değildir. Bu hallerde firmamızın geçici olarak servis aracını değiştirme hakkı vardır.', en: 'The route sign defined by the enterprise will be placed visibly on the vehicle\'s windshield. Personnel boarding and alighting points on the route will be determined by mutual agreement, suitable in terms of traffic and safety. Our vehicle is planned by our company to be at the enterprise 15 to 25 minutes before the start of work hours and 15 minutes before the end. There is no service interruption due to any technical malfunction. In such cases, our company has the right to temporarily change the service vehicle.' },
    },
    {
      title: { tr: '6) Hizmet Veren Servis Aracının Tüm Sorumluluğu', en: '6) Full Responsibility of Service Vehicle' },
      text: { tr: 'Servis aracının servis esnasında oluşabilecek cezai ve kaza hallerinde ortaya çıkacak sorumluluk tamamen firmamıza aittir. Servis araçlarına istiap haddinin üzerinde kesinlikle personel binmeyecektir. Böyle durumlarda doğabilecek cezai işlemler firmamızdan talep edilecektir.', en: 'All responsibility arising from penal and accident situations during service belongs entirely to our company. No personnel will board service vehicles beyond capacity. In such cases, penal procedures will be demanded from our company.' },
    },
    {
      title: { tr: '7) Servis Problemlerinin Yaşanmaması Amacı İle', en: '7) To Prevent Service Problems' },
      text: { tr: 'Servis esnasında oluşabilecek aksaklıklara firmamız araç temin eder. Personel duraklarda 5 dakika önceden hazır bulunmak zorundadır. Servis sürücüsünün ulaşamayacağı mücbir sebepler (trafik, kaza, teknik arıza) göz önünde bulundurularak belirlenen 15 dakika içerisinde servis aracı gelmediğinde, durakta bekleyen personel en seri vasıta ile duraktan hareket eder; güzergah üzerindeki personeli de alarak işletmeye ulaşır. Böyle durumlarda ulaşım ile ilgili tüm masraflar firmamıza aittir.', en: 'Our company provides vehicles for any disruptions during service. Personnel must be ready at stops 5 minutes in advance. If the service vehicle does not arrive within the determined 15 minutes, considering force majeure reasons that the driver cannot reach (traffic, accident, technical malfunction), personnel waiting at the stop leave the stop by the fastest vehicle; picking up personnel on the route and reaching the enterprise. In such cases, all transportation costs belong to our company.' },
    },
    {
      title: { tr: '8) Araçların Talep Karşılığı Çoğaltılıp Azaltılması', en: '8) Increase and Decrease of Vehicles Upon Request' },
      text: { tr: 'İş hacmine göre artacak veya azalacak servis sayısının talep doğrultusunda ek servis tahsis etmeyi taahhüt eder. Servis güzergahlarında oluşacak uzamalarda mesafe göz önünde bulundurularak akaryakıt farkı olacak şekilde firmamız fark talebinde bulunacaktır.', en: 'We undertake to allocate additional services according to demand for the number of services that will increase or decrease according to workload. In case of extensions in service routes, our company will request a fuel difference considering the distance.' },
    },
  ],
  vision: {
    title: { tr: 'Vizyonumuz', en: 'Our Vision' },
    text: { tr: "Bursa'da personel taşımacılığı ve öğrenci servisi alanlarında; kurumların değişen güzergâh ve ulaşım ihtiyaçlarına uyum sağlayan, planlı ve sürdürülebilir hizmetler sunmak.", en: 'To provide planned, sustainable employee transportation and student shuttle services in Bursa that adapt to organizations’ changing route and transportation needs.' },
  },
  mission: {
    title: { tr: 'Misyonumuz', en: 'Our Mission' },
    text: { tr: 'Personel ve öğrenci taşımacılığında ihtiyaçları doğru anlamak; iletişim, güzergâh planlaması ve operasyon koordinasyonunu yürürlükteki mevzuata ve hizmet koşullarına uygun biçimde yürütmek.', en: 'To understand employee and student transportation needs and coordinate communication, route planning and operations in line with applicable regulations and agreed service conditions.' },
  },
};

export const quoteForm = {
  serviceTypes: [
    { tr: 'Öğrenci Taşımacılığı (Okul)', en: 'Student Transportation (School)' },
    { tr: 'Personel Taşımacılığı', en: 'Personnel Transportation' },
  ],
  districts: [
    'Osmangazi', 'Nilüfer', 'Yıldırım', 'Gemlik', 'Mudanya',
    'Gürsu', 'Kestel', 'İnegöl',
    { tr: 'Diğer / Şehir Dışı', en: 'Other / Outside City' },
  ],
  counts: [
    { tr: '1 - 15 Kişi / Araç', en: '1 - 15 People / Vehicle' },
    { tr: '16 - 30 Kişi / Araç', en: '16 - 30 People / Vehicle' },
    { tr: '31 - 50 Kişi / Araç', en: '31 - 50 People / Vehicle' },
    { tr: '50+ Kişi / Araç', en: '50+ People / Vehicle' },
  ],
};

export const galleryImages = [
  { src: '/images/gazi-img/g-1.webp', alt: { tr: 'Gazi Tur servis aracı 1', en: 'Gazi Tur service vehicle 1' } },
  { src: '/images/gazi-img/g-2.webp', alt: { tr: 'Gazi Tur servis aracı 2', en: 'Gazi Tur service vehicle 2' } },
  { src: '/images/gazi-img/g-3.webp', alt: { tr: 'Gazi Tur servis aracı 3', en: 'Gazi Tur service vehicle 3' } },
  { src: '/images/gazi-img/g-4.webp', alt: { tr: 'Gazi Tur servis aracı 4', en: 'Gazi Tur service vehicle 4' } },
  { src: '/images/gazi-img/g-5.webp', alt: { tr: 'Gazi Tur filo 1', en: 'Gazi Tur fleet 1' } },
  { src: '/images/gazi-img/g-6.webp', alt: { tr: 'Gazi Tur filo 2', en: 'Gazi Tur fleet 2' } },
  { src: '/images/gazi-img/g-7.webp', alt: { tr: 'Gazi Tur filo 3', en: 'Gazi Tur fleet 3' } },
  { src: '/images/gazi-img/g-8.webp', alt: { tr: 'Gazi Tur filo 4', en: 'Gazi Tur fleet 4' } },
  { src: '/images/gazi-img/g-9.webp', alt: { tr: 'Gazi Tur öğrenci servisi', en: 'Gazi Tur student service' } },
  { src: '/images/gazi-img/g-10.webp', alt: { tr: 'Gazi Tur personel servisi', en: 'Gazi Tur personnel service' } },
  { src: '/images/gazi-img/g-11.webp', alt: { tr: 'Gazi Tur araç içi', en: 'Gazi Tur vehicle interior' } },
  { src: '/images/gazi-img/g-12.webp', alt: { tr: 'Gazi Tur yolculuk', en: 'Gazi Tur journey' } },
  { src: '/images/gazi-img/g-13.webp', alt: { tr: 'Gazi Tur servis', en: 'Gazi Tur service' } },
  { src: '/images/gazi-img/s-1.webp', alt: { tr: 'Gazi Tur servis aracı', en: 'Gazi Tur service vehicle' } },
  { src: '/images/gazi-img/s-2.webp', alt: { tr: 'Gazi Tur servis filosu', en: 'Gazi Tur service fleet' } },
];

// Referanslar: type = 'personel' (personel taşımacılığı) | 'ogrenci' (öğrenci taşımacılığı)
// Logolar: public/images/references/personel/ ve public/images/references/ogrenci/
export const references = [
  // --- Personel taşımacılığı referansları ---
  { type: 'personel', sector: 'Gıda', logo: '/images/references/personel/1.webp' },
  { type: 'personel', sector: 'Gıda', logo: '/images/references/personel/2.webp' },
  { type: 'personel', sector: 'İş Güvenliği', logo: '/images/references/personel/3.webp' },
  { type: 'personel', sector: 'İş Güvenliği', logo: '/images/references/personel/4.webp' },
  { type: 'personel', sector: 'Otomotiv', logo: '/images/references/personel/5.webp' },
  { type: 'personel', sector: 'Otomotiv', logo: '/images/references/personel/6.webp' },
  { type: 'personel', sector: 'Makine', logo: '/images/references/personel/7.webp' },
  // --- Öğrenci taşımacılığı referansları ---
  { type: 'ogrenci', sector: 'Kolej', logo: '/images/references/ogrenci/1.webp' },
  { type: 'ogrenci', sector: 'Anaaokulu', logo: '/images/references/ogrenci/2.webp' },
  { type: 'ogrenci', sector: 'Kolej', logo: '/images/references/ogrenci/3.webp' },
];

// type verilmezse tümü, verilirse o türe ait referanslar döner
export const getReferences = (type) =>
  type ? references.filter((r) => r.type === type) : references;

export const legalPages = {
  cerez: {
    slug: 'cerez-politikasi',
    title: { tr: 'Çerez Politikası', en: 'Cookie Policy' },
    description: {
      tr: 'GAZİ TUR web sitesinde kullanılan çerezler ve çerez tercihlerinize ilişkin bilgilendirme.',
      en: 'Information about cookies used on the GAZİ TUR website and your cookie preferences.',
    },
    sections: [
      { heading: { tr: 'Çerez Nedir?', en: 'What is a Cookie?' }, body: { tr: 'Çerezler (cookies), ziyaret ettiğiniz web siteleri tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Bu dosyalar, sitenin daha verimli çalışmasını ve size daha iyi bir deneyim sunulmasını sağlar.', en: 'Cookies are small text files saved to your browser by websites you visit. These files help the site work more efficiently and provide you with a better experience.' } },
      { heading: { tr: 'Hangi Çerezleri Kullanıyoruz?', en: 'Which Cookies Do We Use?' }, body: { tr: 'Sitemizde zorunlu çerezler, performans/analitik çerezler ve işlevsellik çerezleri kullanılmaktadır. Zorunlu çerezler sitenin temel işlevleri için gereklidir. Analitik çerezler ise site kullanımını anonim olarak ölçmemize yardımcı olur.', en: 'We use necessary cookies, performance/analytics cookies and functionality cookies on our site. Necessary cookies are required for basic site functions. Analytics cookies help us measure site usage anonymously.' } },
      { heading: { tr: 'Çerez Tercihlerinizi Nasıl Yönetirsiniz?', en: 'How to Manage Your Cookie Preferences' }, body: { tr: 'Tarayıcınızın ayarlar bölümünden çerezleri silebilir veya engelleyebilirsiniz. Ancak zorunlu çerezlerin devre dışı bırakılması durumunda sitenin bazı bölümleri düzgün çalışmayabilir.', en: 'You can delete or block cookies from your browser settings. However, if necessary cookies are disabled, some parts of the site may not work properly.' } },
      { heading: { tr: 'Üçüncü Taraf Çerezleri', en: 'Third-Party Cookies' }, body: { tr: 'Sitemiz, harita ve sosyal medya gibi üçüncü taraf hizmetleri aracılığıyla çerez yerleştirebilir. Bu çerezler ilgili üçüncü tarafın kendi gizlilik politikalarına tabidir.', en: 'Our site may place cookies through third-party services such as maps and social media. These cookies are subject to the third party\'s own privacy policies.' } },
      { heading: { tr: 'İletişim', en: 'Contact' }, body: { tr: 'Çerez politikamıza ilişkin sorularınız için bizimle iletişim sayfamızdan veya e-posta yoluyla iletişime geçebilirsiniz.', en: 'For questions about our cookie policy, you can contact us via our contact page or email.' } },
    ],
  },
  gizlilik: {
    slug: 'gizlilik-politikasi',
    title: { tr: 'Gizlilik Politikası', en: 'Privacy Policy' },
    description: {
      tr: 'GAZİ TUR olarak kişisel verilerinizin işlenmesi ve korunmasına ilişkin gizlilik politikamız.',
      en: 'Our privacy policy regarding the processing and protection of your personal data as GAZİ TUR.',
    },
    sections: [
      { heading: { tr: 'Toplanan Bilgiler', en: 'Collected Information' }, body: { tr: 'Teklif ve iletişim formları aracılığıyla ad-soyad, telefon, e-posta ve hizmet tercihlerinize ilişkin bilgileri topluyoruz. Bu bilgiler yalnızca size dönüş yapmak ve hizmet sunmak amacıyla kullanılır.', en: 'We collect information about your name, phone, email and service preferences through quote and contact forms. This information is used only to respond to you and provide service.' } },
      { heading: { tr: 'Bilgilerin Kullanımı', en: 'Use of Information' }, body: { tr: 'Toplanan bilgiler; talebinizi değerlendirmek, teklif hazırlamak, sizinle iletişim kurmak ve hizmet kalitemizi geliştirmek amacıyla kullanılır. Bilgileriniz üçüncü kişilerle ticari amaçla paylaşılmaz.', en: 'Collected information is used to evaluate your request, prepare a quote, contact you and improve our service quality. Your information is not shared with third parties for commercial purposes.' } },
      { heading: { tr: 'Veri Güvenliği', en: 'Data Security' }, body: { tr: 'Kişisel verilerinizin güvenliği bizim için önceliklidir. Verileriniz, yetkisiz erişime karşı uygun teknik ve idari tedbirlerle korunmaktadır.', en: 'The security of your personal data is a priority for us. Your data is protected with appropriate technical and administrative measures against unauthorized access.' } },
      { heading: { tr: 'KVKK Kapsamındaki Haklarınız', en: 'Your Rights Under KVKK' }, body: { tr: 'Kişisel Verilerin Korunması Kanunu kapsamında; verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme ve işlemeye itiraz etme haklarına sahipsiniz.', en: 'Under the Personal Data Protection Law, you have the right to learn whether your data is processed, request correction or deletion, and object to processing.' } },
      { heading: { tr: 'İletişim', en: 'Contact' }, body: { tr: 'Gizlilik politikamıza ilişkin talepleriniz için info@gazitur.com adresinden bize ulaşabilirsiniz.', en: 'For requests regarding our privacy policy, you can reach us at info@gazitur.com.' } },
    ],
  },
  kullanim: {
    slug: 'kullanim-kosullari',
    title: { tr: 'Kullanım Koşulları', en: 'Terms of Use' },
    description: {
      tr: 'GAZİ TUR web sitesinin kullanımına ilişkin koşullar ve sorumluluklar.',
      en: 'Terms and responsibilities regarding the use of the GAZİ TUR website.',
    },
    sections: [
      { heading: { tr: 'Kabul Beyanı', en: 'Acceptance Statement' }, body: { tr: 'Bu web sitesini ziyaret ederek ve kullanarak aşağıda yer alan kullanım koşullarını kabul etmiş sayılırsınız. Koşulları kabul etmiyorsanız siteyi kullanmamanızı rica ederiz.', en: 'By visiting and using this website, you are deemed to have accepted the terms of use below. If you do not accept the terms, please do not use the site.' } },
      { heading: { tr: 'Site İçeriği', en: 'Site Content' }, body: { tr: 'Sitede yer alan metin, görsel ve bilgiler tanıtım amaçlıdır. GAZİ TUR, içerikte önceden bildirimde bulunmaksızın değişiklik yapma hakkını saklı tutar.', en: 'Texts, images and information on the site are for promotional purposes. GAZİ TUR reserves the right to make changes to the content without prior notice.' } },
      { heading: { tr: 'Fikri Mülkiyet', en: 'Intellectual Property' }, body: { tr: 'Sitedeki tüm içerik, marka ve logolar GAZİ TUR’a aittir. İzinsiz kopyalanması, çoğaltılması veya dağıtılması yasaktır.', en: 'All content, brands and logos on the site belong to GAZİ TUR. Unauthorized copying, reproduction or distribution is prohibited.' } },
      { heading: { tr: 'Sorumluluğun Sınırlandırılması', en: 'Limitation of Liability' }, body: { tr: 'GAZİ TUR, sitenin kullanımından doğabilecek doğrudan veya dolaylı zararlardan sorumlu tutulamaz. Site "olduğu gibi" sunulmaktadır.', en: 'GAZİ TUR cannot be held responsible for direct or indirect damages arising from the use of the site. The site is provided "as is".' } },
      { heading: { tr: 'Uygulanacak Hukuk', en: 'Applicable Law' }, body: { tr: 'Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda Bursa mahkemeleri ve icra daireleri yetkilidir.', en: 'These terms are subject to the laws of the Republic of Turkey. Bursa courts and enforcement offices are authorized for disputes.' } },
    ],
  },
};
