import { WatchPackage, CustomerReview, FaqItem } from './types';

export const WATCH_PACKAGES: WatchPackage[] = [
  {
    id: 'pakej-biasa',
    name: 'Pakej 1: Pakej Biasa',
    tagline: 'Sesuai untuk kegunaan sendiri.',
    price: 69,
    originalPrice: 138,
    shippingCost: 6,
    isPopular: false,
    description: '1 Unit Jam Tangan Mekanikal Klasik (Warna Standard Silver/Steel). Didatangkan dalam kotak standard Zenith Horology.',
    units: 1,
    colorsIncluded: ['Steel Silver']
  },
  {
    id: 'pakej-jimat',
    name: 'Pakej 2: Pakej Jimat',
    tagline: '2 Unit (1 Putih/Silver + 1 Emas). Sesuai untuk hadiah atau pasangan.',
    price: 109,
    originalPrice: 178,
    shippingCost: 0,
    isPopular: true,
    savingsBadge: 'JIMAT RM29!',
    description: '2 Unit Jam Tangan Mekanikal (1 Steel Silver + 1 Royal Gold). Pilihan paling popular untuk pasangan atau ahli keluarga. Didatangkan dengan alat pelaras tali percuma.',
    units: 2,
    colorsIncluded: ['Steel Silver', 'Royal Gold']
  },
  {
    id: 'pakej-keluarga',
    name: 'Pakej 3: Pakej Keluarga',
    tagline: '3 Unit (Hanya RM49.60 seunit). Sesuai untuk borong kecil-kecilan.',
    price: 149,
    originalPrice: 276,
    shippingCost: 0,
    isPopular: false,
    description: '3 Unit Jam Tangan Mekanikal Bebas Pilih Warna (Steel Silver, Onyx Black, atau Royal Gold). Pakej paling berbaloi dengan diskaun borong maksimum.',
    units: 3,
    colorsIncluded: ['Steel Silver', 'Onyx Black', 'Royal Gold']
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'review-ahmad',
    name: 'Ahmad (Kuala Lumpur)',
    location: 'Kuala Lumpur',
    rating: 5,
    comment: 'Cantik gila! Jam ni sangat mewah, semua orang puji bila saya pakai pergi office. 5 bintang untuk kedai ni. Harga memang berbaloi dengan kualiti!',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1FdVj1ANWwUDSUp2d9djYLy7q_oYNgsVqjYOuwqrM2O7l2m29kzlKoqBtjFiegeC8Nka03YV4Xd4Xy2metqU2aoX1r2vUI-1vwwTcXKv8L6-rxZdYZYgruxwrubs27dKYKlMDUjIHfl81GSYp-2luN0NYc3xI2kI0ZX7Ho7iK0RoVMrBWijLgVTJ35oozWnkNHTC6qQ1-YVRosm9tMVqN47EAOPOwIhLKaX-j5o3p1HNnVjNhpV6q'
  },
  {
    id: 'review-lim',
    name: 'Lim (Penang)',
    location: 'Penang',
    rating: 5,
    comment: 'Saya dah beli 3 unit untuk adik-beradik. Kualiti besi sangat padu dan berat dia rasa premium. Sumpah tak menyesal! COD pun senang.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4TQzHS1pymzGjmkDo4c4O3QBBsmoA1fDsg9ZUoMwmpXRzQ1eQkZi45XIlvEOExPUmcOfmZ5UT6-IH3p56-P6deV0Jas-fmozG0NEQA0hq28gH5epP4TjTuIq_85FksqU6ppAXTrxxMuHX-GcrafekGZ7wzpvJc1DoUWYN2ltKA0N-zs8QAKlcYoHaBEmFOw12P939uOLQQVK99HFDtMLvIbqYnuRy5rwb9zudayPal3kcUlswSNVb'
  },
  {
    id: 'review-faizal',
    name: 'Faizal (Johor Bahru)',
    location: 'Johor Bahru',
    rating: 5,
    comment: 'Memang mantap. Cermin dia betul-betul tahan calar. Dah tergesel bucu meja besi haritu tapi langsung tak ada kesan calar. Mesin automatik berfungsi baik, tak payah pening fikir bateri habis.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Adakah jam ini 100% asli mekanikal Jepun?',
    answer: 'Mesin mekanikal kami menggunakan teknologi teras pergerakan automatik yang diimport dari Jepun. Ia dipasang di kilang premium bertaraf antarabangsa untuk memastikan harga mampu milik bagi pasaran Malaysia tanpa mengurangkan sebarang aspek kualiti kerja logam dan kejituan masa.'
  },
  {
    id: 'faq-2',
    question: 'Berapa lama tempoh penghantaran ke Sabah / Sarawak / Kuching / Kota Kinabalu?',
    answer: 'Untuk Semenanjung Malaysia, penghantaran mengambil masa 2-3 hari bekerja. Manakala untuk Sabah & Sarawak, biasanya mengambil masa 3-5 hari bekerja menggunakan kurier udara terpantas seperti Pos Laju atau DHL. Nota: Mengikut amaran kastam, pembelian ke Malaysia Timur dihadkan 1 unit setiap pesanan untuk kelancaran pelepasan.'
  },
  {
    id: 'faq-3',
    question: 'Bolehkah saya melaraskan saiz tali jam sendiri di rumah?',
    answer: 'Ya, tentu boleh! Setiap pembelian Pakej Jimat (2 Unit) atau Pakej Keluarga (3 Unit) akan disertakan dengan alat pelarasan tali jam (strap adjuster) PERCUMA. Anda boleh melaraskan saiz mengikut pergelangan tangan anda sendiri dengan sangat mudah berpandukan manual ringkas yang kami sediakan.'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana proses pembayaran COD (Cash on Delivery) dijalankan?',
    answer: 'Proses COD kami adalah 100% tanpa risiko. Kurier (Pos Laju/DHL) akan menghantar terus ke pintu rumah atau pejabat anda. Anda hanya perlu menyediakan wang tunai yang mencukupi mengikut jumlah pakej, periksa bungkusan luar, dan bayar terus kepada abang kurier semasa menerima barang.'
  },
  {
    id: 'faq-5',
    question: 'Apakah jenis jaminan (waranti) yang ditawarkan?',
    answer: 'Kami menawarkan Waranti Jaminan Ganti Baharu 1-ke-1 selama 12 Bulan sekiranya terdapat sebarang kerosakan teknikal (defect) dari kilang pada mesin jam. Waranti juga merangkumi perlindungan kalis air harian selama 5 tahun.'
  }
];

export const MALAYSIAN_STATES = [
  'Kuala Lumpur',
  'Selangor',
  'Johor',
  'Penang',
  'Perak',
  'Kedah',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Kelantan',
  'Terengganu',
  'Perlis',
  'Sabah',
  'Sarawak',
  'Labuan',
  'Putrajaya'
];

export const TRUST_BADGES = [
  {
    id: 'cod',
    iconName: 'payments',
    title: 'COD (Cash on Delivery)',
    description: 'Bayar bila barang sampai. Tiada sebarang risiko kerugian!'
  },
  {
    id: 'shipping',
    iconName: 'local_shipping',
    title: 'Hantar Pantas',
    description: '2-3 hari bekerja (Semenanjung). Menggunakan khidmat Pos Laju / DHL.'
  },
  {
    id: 'warranty',
    iconName: 'verified_user',
    title: 'Waranti 12 Bulan',
    description: 'Jaminan ganti baharu 1-ke-1 sekiranya terdapat masalah kerosakan teknikal.'
  },
  {
    id: 'secure',
    iconName: 'lock',
    title: '100% Selamat',
    description: 'Kami adalah syarikat pengedar jam tangan berdaftar sah di Malaysia.'
  }
];

export const WATCH_FEATURES = [
  {
    id: 'feature-glass',
    iconName: 'shield',
    title: 'Cermin Safir Anti-Lecur',
    description: 'Kaca kristal nilam tahan calar gred tinggi, kekal jernih bertahun-tahun tanpa sebarang cela luaran.'
  },
  {
    id: 'feature-steel',
    iconName: 'diamond',
    title: 'Besi 316L & PVD Emas',
    description: 'Keluli tahan karat padu berkualiti tinggi, tidak luntur warna, anti-karat, dan sangat mesra kulit.'
  },
  {
    id: 'feature-engine',
    iconName: 'settings',
    title: 'Mesin Automatik Jepun',
    description: 'Teknologi pergerakan mekanikal automatik tanpa bateri. Berfungsi mengikut pergerakan nadi anda.'
  },
  {
    id: 'feature-water',
    iconName: 'water_drop',
    title: 'Kalis Air 5 Tahun',
    description: 'Sangat sesuai untuk kegunaan harian, wuduk, solat, hujan, mahupun aktiviti lasak tanpa rasa bimbang.'
  }
];
