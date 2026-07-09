import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Diamond, 
  Settings, 
  Droplet, 
  Star, 
  StarHalf, 
  Truck, 
  AlertTriangle, 
  Play, 
  Clock, 
  Menu, 
  X, 
  ChevronDown, 
  HelpCircle, 
  CornerDownRight, 
  MessageSquare,
  Lock,
  ArrowRight,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { WATCH_PACKAGES, CUSTOMER_REVIEWS, FAQ_ITEMS, TRUST_BADGES, WATCH_FEATURES } from './data';
import { WatchPackage, CodOrder } from './types';
import CheckoutModal from './components/CheckoutModal';
import SuccessOverlay from './components/SuccessOverlay';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Navigation & UI States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  
  // Checkout & Order States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<WatchPackage>(WATCH_PACKAGES[1]); // Default to Hot Deal!
  const [placedOrder, setPlacedOrder] = useState<CodOrder | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Video Player Modal State
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Countdown Timer State
  const [timeRemaining, setTimeRemaining] = useState(29 * 60 + 59); // 29 minutes, 59 seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          return 29 * 60 + 59; // Reset to loop for DR conversion
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    const minStr = min < 10 ? `0${min}` : `${min}`;
    const secStr = sec < 10 ? `0${sec}` : `${sec}`;
    return `00:${minStr}:${secStr}`;
  };

  const handleSelectPackage = (pkg: WatchPackage) => {
    setSelectedPackage(pkg);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order: CodOrder) => {
    setIsCheckoutOpen(false);
    setPlacedOrder(order);
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  // Image paths from our generated high-res watches
  const watchImages: Record<string, string> = {
    'pakej-biasa': '/src/assets/images/zenith_steel_silver_1783571028759.jpg',
    'pakej-jimat': '/src/assets/images/zenith_royal_gold_1783571045839.jpg',
    'pakej-keluarga': '/src/assets/images/zenith_onyx_black_1783571062985.jpg',
  };

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      
      {/* 1. Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/85 backdrop-blur-md border-b border-[#4d4635] shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Brand Logo with admin trigger on double-click */}
          <div 
            onDoubleClick={() => setIsAdminOpen(true)}
            className="cursor-pointer select-none group"
            title="Klik dua kali untuk urus tempahan (Admin)"
          >
            <h1 className="font-display text-lg md:text-2xl font-black tracking-tighter uppercase text-[#d4af37] group-hover:brightness-110 transition-all flex items-center gap-1">
              ZENITH <span className="text-white">HOROLOGY</span>
            </h1>
            <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-0.5 leading-none">PRESTIGE OF JAPAN</p>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase">
            <a href="#movement" className="hover:text-[#d4af37] transition-colors text-gray-300">The Movement</a>
            <a href="#materials" className="hover:text-[#d4af37] transition-colors text-gray-300">Materials</a>
            <a href="#pricing" className="hover:text-[#d4af37] transition-colors text-gray-300">Pricing</a>
            <a href="#reviews" className="hover:text-[#d4af37] transition-colors text-gray-300">Reviews</a>
            <a href="#faq" className="hover:text-[#d4af37] transition-colors text-gray-300">FAQ</a>
          </div>

          {/* CTA Nav Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="hidden lg:block text-[11px] font-mono text-gray-400 hover:text-[#d4af37] underline cursor-pointer"
            >
              Admin Dashboard
            </button>
            <a
              href="#pricing"
              className="bg-[#d4af37] hover:bg-yellow-500 text-black px-5 py-2.5 text-xs font-mono font-bold tracking-widest rounded-none uppercase transition-all hidden sm:block active:scale-[0.97]"
            >
              Order Now
            </a>
            
            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-[#d4af37] p-1"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black border-t border-[#4d4635] text-sm text-center py-4 space-y-4 flex flex-col font-mono uppercase tracking-widest"
            >
              <a 
                href="#movement" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#d4af37] py-1 text-gray-300"
              >
                The Movement
              </a>
              <a 
                href="#materials" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#d4af37] py-1 text-gray-300"
              >
                Materials
              </a>
              <a 
                href="#pricing" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#d4af37] py-1 text-gray-300"
              >
                Pricing
              </a>
              <a 
                href="#reviews" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#d4af37] py-1 text-gray-300"
              >
                Reviews
              </a>
              <a 
                href="#faq" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#d4af37] py-1 text-gray-300"
              >
                FAQ
              </a>
              <div className="pt-2 px-6 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAdminOpen(true);
                  }}
                  className="w-full text-xs text-gray-400 underline py-2"
                >
                  Admin Panel (Urus Pesanan)
                </button>
                <a
                  href="#pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-[#d4af37] text-black font-bold py-3 text-xs"
                >
                  TEMPAH SEKARANG
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. Hero Section */}
      <header className="relative pt-32 pb-16 md:py-36 px-6 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-24 left-1/4 w-96 h-96 bg-[#d4af37]/5 blur-3xl rounded-full"></div>
        <div className="absolute top-48 right-1/4 w-96 h-96 bg-red-600/3 blur-3xl rounded-full"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Limited edition label */}
          <span className="inline-flex items-center gap-1.5 bg-[#ce0301]/10 border border-[#ce0301]/40 text-red-500 px-4 py-1.5 rounded-none font-sans font-bold text-xs uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-[#ce0301] rounded-full animate-ping"></span>
            EDISI TERHAD MALAYSIA
          </span>

          {/* Main Display Headline */}
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight max-w-4xl mx-auto">
            Jam Tangan Mekanikal Jepun Tulen – Waranti 24 Bulan!
          </h1>

          {/* DR Urgency Subtitle */}
          <p className="font-display text-lg md:text-2xl text-[#d4af37] mb-8 font-semibold italic max-w-2xl mx-auto">
            DISKAUN 50% HARI INI SAHAJA – Stok Sangat Terhad!
          </p>

          {/* Countdown Timer Block */}
          <div className="bg-[#181818] border border-[#d4af37]/30 p-5 md:p-6 mb-8 shadow-2xl max-w-md w-full rounded-none">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
              <Clock className="w-4 h-4 text-red-500 animate-spin" />
              Tinggal beberapa minit lagi untuk mendapat harga istimewa!
            </p>
            <div className="font-mono text-3xl md:text-4xl text-[#d4af37] font-extrabold flex gap-2 justify-center tabular-nums drop-shadow-[0_0_10px_rgba(212,175,55,0.2)]">
              {formatTimer(timeRemaining)}
            </div>
          </div>

          {/* Bold Pulsing Button */}
          <a
            href="#pricing"
            className="animate-pulse-gold bg-[#d4af37] hover:bg-yellow-500 text-black font-extrabold text-lg md:text-xl px-12 py-5 border-b-4 border-yellow-700 shadow-2xl transition-all uppercase tracking-tight block w-full sm:w-auto rounded-none hover:scale-102"
          >
            BELI SEKARANG – JANGAN LEPAS KAN PELUANG!
          </a>

          {/* Watch Preview Icons / Variant Cards */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mt-12 w-full">
            <div className="border border-[#d4af37]/20 bg-black/60 p-2 text-center group cursor-pointer hover:border-[#d4af37] transition-all">
              <img 
                src={watchImages['pakej-biasa']} 
                alt="Zenith Steel Silver" 
                className="w-full aspect-square object-cover mb-1 group-hover:scale-105 transition-transform" 
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] font-mono text-gray-400">Steel Silver</span>
            </div>
            <div className="border border-[#d4af37]/50 bg-[#d4af37]/5 p-2 text-center group cursor-pointer hover:border-[#d4af37] transition-all relative">
              <span className="absolute -top-1.5 -right-1 bg-red-600 text-white text-[8px] font-sans px-1 uppercase tracking-tight">Hot</span>
              <img 
                src={watchImages['pakej-jimat']} 
                alt="Zenith Royal Gold" 
                className="w-full aspect-square object-cover mb-1 group-hover:scale-105 transition-transform" 
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] font-mono text-[#d4af37] font-bold">Royal Gold</span>
            </div>
            <div className="border border-[#d4af37]/20 bg-black/60 p-2 text-center group cursor-pointer hover:border-[#d4af37] transition-all">
              <img 
                src={watchImages['pakej-keluarga']} 
                alt="Zenith Onyx Black" 
                className="w-full aspect-square object-cover mb-1 group-hover:scale-105 transition-transform" 
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] font-mono text-gray-400">Onyx Black</span>
            </div>
          </div>

          {/* Trust Logos (Pos Laju, DHL, Auth) */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-60 hover:opacity-80 transition-opacity">
            <div className="h-8 w-24 bg-no-repeat bg-contain bg-center filter grayscale contrast-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSWaP0BahY9N7sOw0i30yWnH9p8rANae6Z4eMy15GGRkjwO4Pa6-lkEZ_j8k0XslMnInwvtVOSmNRlgsAzPbt5NFzuOdFWBJ54tlu7jt8Nvrn2RTnntcFJvT4fyP-XDr5eljNfGVggw3UDRmBJRz5i5anFKjUzoUCxGeb3Go2lKvKbZXxAcimiebVL82CcthMC9lDzWX1AAEe5k5Xmk9LPdV9WR0EQVfZwV6ui2fgBq9SNLSR-RX0F')" }} title="Penghantaran Pos Laju"></div>
            <div className="h-8 w-20 bg-no-repeat bg-contain bg-center filter grayscale contrast-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXLBWhNWU38h4if3dN7DyLYhzI6GTyj-cnHZyXxyCdndpzUanZ8AitJWkxWGUTF8DHbQsy46H2ISaItAM03LMWBmviLYfiIHWkI0em_V8bPnPkGMwXhtz1nJxIA_cVC3UdPgv2lR7xgz8WgSxgGvinKc_uwko8lCs7r1LgcxKnIjRRP80qcyDkLG21iy4NRe39DMnTgmz3jlKxDzCbCNzwwpfWsJVHiJW_XPCS5xhT8vhHNVoLEpBB')" }} title="Logistik DHL"></div>
            <div className="h-10 w-24 bg-no-repeat bg-contain bg-center filter grayscale contrast-200" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6-s1A-YpLA1l3PURyFduF4AkC8NH08o35q69nfBu4hoU1uIY7mia-xBuCjAxt5YKtTO-cOjU5R6A2sA-REYiPM4lG0Z8h3t8bUexV3xeeffthnYJH9K7tE_LSxz8YYdHU5DHwGG_0M_QoelyVuNtUESqohWweEaVJ3wnda3esbAnG1foeMOWDnOP66phbPWCHewpO6LaDlpupQxORSo4V2bX0fNfNYU9vzBygmbc8Jp-Ga-e-UzBM')" }} title="100% Authentic Quality"></div>
          </div>
        </div>
      </header>

      {/* 3. Cinematic video overview section */}
      <section className="bg-[#0e0e0e] py-20 px-6 border-y border-[#4d4635]/30" id="movement">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#d4af37] font-mono text-xs uppercase tracking-[0.2em] block mb-2">KEHALUSAN SENI JEPUN</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-8">Kekuatan Dalam Kehalusan</h2>
          
          <div className="relative group aspect-video max-w-3xl mx-auto border border-[#d4af37]/30 shadow-2xl overflow-hidden">
            {/* Dark Cover Overlay */}
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10 group-hover:bg-black/30 transition-all cursor-pointer" onClick={() => setIsVideoOpen(true)}>
              <div className="w-16 h-16 rounded-full bg-[#d4af37] text-black flex items-center justify-center shadow-2xl active:scale-90 transition-transform duration-300">
                <Play className="w-8 h-8 fill-black text-black ml-1" />
              </div>
              <p className="text-xs font-mono tracking-widest text-[#d4af37] uppercase mt-4 font-bold">Ketik Untuk Main Video Unboxing</p>
            </div>

            {/* Simulated Watch Cinematic Background */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcvZ_8f6bgs2tGAocB1f8VpnfNe5Y6ULihBf6biLbm1zmC4isUWRdG7ynQhmuAaXfBKPRqRqIXupLUum1xrBQVYX8J2CWaZYht785kF8eWklHeUxoZ1FXZ_qWVSkOgKQzQmjJ2Br-GWN8E8VHejY_Kmxeb94iAzojno-zXgHUXiWxzcqSIT1Gd7ITwBIAlhuwDcKBuXT3iqpyZVIJLwGF-3sXj9ykA5NFjTTwXAbpzOPlpIjloLI76"
              alt="Zenith mechanical unboxing layout"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/70 to-transparent text-gray-300 font-sans text-xs md:text-sm italic z-20">
              "Lihat sendiri kehalusan seni pembuatan jam tangan mekanikal Jepun yang melambangkan status dan gaya anda."
            </div>
          </div>
        </div>
      </section>

      {/* 4. Features Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto" id="materials">
        <div className="text-center mb-16">
          <span className="text-[#d4af37] font-mono text-xs uppercase tracking-[0.2em] block mb-2">SPESIFIKASI PREMIUM</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white">Seni Halus Bahan Berkualiti Tinggi</h2>
          <div className="w-16 h-1 bg-[#d4af37] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WATCH_FEATURES.map((feat) => {
            // Match custom icon names to lucide react
            let IconComponent = Settings;
            if (feat.iconName === 'shield') IconComponent = Shield;
            if (feat.iconName === 'diamond') IconComponent = Diamond;
            if (feat.iconName === 'water_drop') IconComponent = Droplet;

            return (
              <div 
                key={feat.id} 
                className="glass-card p-8 hover:border-[#d4af37] transition-all duration-300 relative group flex flex-col items-start text-left rounded-none"
              >
                {/* Decorative absolute border line */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#d4af37] transition-all duration-500 group-hover:w-full"></div>
                
                <div className="w-12 h-12 bg-[#d4af37]/10 flex items-center justify-center mb-6 border border-[#d4af37]/20 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-300 text-[#d4af37]">
                  <IconComponent className="w-6 h-6" />
                </div>
                
                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors">{feat.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Pricing Section (PILIH PAKEJ ANDA) */}
      <section className="bg-[#1c1b1b] py-24 px-6 border-y border-[#4d4635]/30" id="pricing">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-16 relative">
            <span className="inline-block bg-[#ce0301] text-white px-4 py-1.5 font-sans font-extrabold text-[10px] tracking-widest uppercase mb-4 animate-bounce">
              PROMOSI DISKAUN 50%
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-black text-[#d4af37] uppercase tracking-tight">PILIH PAKEJ ANDA</h2>
            <p className="text-xs font-mono text-gray-400 mt-2 uppercase tracking-widest">Semua Penghantaran Semenanjung adalah dijamin Selamat & COD</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {WATCH_PACKAGES.map((pkg) => {
              const isPopular = pkg.isPopular;
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between p-8 relative rounded-none border transition-all duration-300 ${
                    isPopular
                      ? 'bg-black border-2 border-[#d4af37] shadow-[0_0_45px_rgba(212,175,55,0.15)] md:scale-105 z-10'
                      : 'bg-[#353534]/50 border-white/10 hover:border-[#d4af37]/40'
                  }`}
                >
                  {/* Top popular indicator */}
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ce0301] text-white px-5 py-1 text-[11px] font-sans font-black uppercase tracking-widest whitespace-nowrap border border-yellow-500 shadow-lg">
                      TAWARAN PALING LARIS (HOT DEAL!)
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <h3 className={`font-display text-xl font-bold mb-2 ${isPopular ? 'text-[#d4af37]' : 'text-white'}`}>
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-sans leading-relaxed min-h-[40px]">{pkg.tagline}</p>

                    {/* Image Variant Showcase */}
                    <div className="aspect-square w-full mb-6 relative border border-white/5 bg-[#121212] overflow-hidden">
                      <img 
                        src={watchImages[pkg.id]} 
                        alt={pkg.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {pkg.savingsBadge && (
                        <span className="absolute top-3 left-3 bg-[#ce0301] text-white px-3 py-1 font-mono text-xs font-black uppercase tracking-wide border border-[#d4af37]/50 shadow-md">
                          {pkg.savingsBadge}
                        </span>
                      )}
                    </div>

                    {/* Detailed features of target package */}
                    <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6 border-b border-white/5 pb-4">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="mt-auto">
                    {/* Savings badge */}
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xs text-gray-500 font-mono line-through">RM {pkg.originalPrice}</span>
                      <span className="text-xs text-green-400 font-mono font-bold">DISKAUN 50%</span>
                    </div>

                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span className="text-xs font-mono font-bold text-gray-300">RM</span>
                      <span className="font-mono text-4xl md:text-5xl font-extrabold text-white leading-none">
                        {pkg.price}
                      </span>
                    </div>

                    {pkg.shippingCost === 0 ? (
                      <p className="text-xs font-sans text-green-400 font-semibold mb-6 flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5" />
                        PERCUMA PENGHANTARAN COD
                      </p>
                    ) : (
                      <p className="text-xs font-mono text-gray-400 mb-6">
                        + RM {pkg.shippingCost} Kos Penghantaran
                      </p>
                    )}

                    {/* Action Button */}
                    <button
                      onClick={() => handleSelectPackage(pkg)}
                      className={`w-full py-4 text-xs font-mono font-bold uppercase tracking-widest transition-all rounded-none border ${
                        isPopular
                          ? 'bg-[#d4af37] text-black border-[#d4af37] hover:bg-yellow-500 hover:scale-[1.01] active:scale-[0.98]'
                          : 'bg-transparent text-[#d4af37] border-[#d4af37] hover:bg-[#d4af37]/10'
                      }`}
                    >
                      {isPopular ? 'SAYA NAK PAKEJ JIMAT' : 'PILIH PAKEJ INI'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sabah/Sarawak East Malaysia Restriction Box */}
          <div className="mt-12 p-5 bg-[#ce0301]/5 border border-[#ce0301]/30 max-w-3xl mx-auto rounded-none text-left flex gap-4 items-start">
            <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider mb-1">AMARAN KHAS (Nota Penting):</h4>
              <p className="text-xs text-gray-400 italic font-sans leading-relaxed">
                "Untuk pelanggan di Sabah dan Sarawak, kami hanya membenarkan pembelian <strong>1 unit sahaja</strong> (Pakej Biasa) bagi setiap pesanan untuk memastikan kelancaran proses penghantaran udara dan mengelakkan sebarang kelewatan ketat di kastam/kurier."
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Social Proof (Customer Reviews & Star System) */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="reviews">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Rating Summary Block */}
          <div className="lg:col-span-4 bg-[#151515] border border-white/5 p-8 rounded-none text-left sticky top-24">
            <h2 className="font-display text-3xl font-extrabold text-white mb-2">Ulasan Pelanggan</h2>
            <p className="text-xs text-gray-400 font-sans mb-6">Penilaian telus dari pembeli berdaftar di Malaysia.</p>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl font-mono font-black text-[#d4af37]">4.9</div>
              <div>
                <div className="flex text-[#d4af37] mb-1">
                  <Star className="w-4 h-4 fill-[#d4af37]" />
                  <Star className="w-4 h-4 fill-[#d4af37]" />
                  <Star className="w-4 h-4 fill-[#d4af37]" />
                  <Star className="w-4 h-4 fill-[#d4af37]" />
                  <StarHalf className="w-4 h-4 fill-[#d4af37]" />
                </div>
                <p className="text-xs text-gray-400 font-mono">9,236 ulasan dipercayai</p>
              </div>
            </div>

            {/* Distribution bars */}
            <div className="space-y-2.5 border-t border-white/5 pt-6">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-gray-400 w-3">5</span>
                <div className="flex-1 h-2 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#d4af37] w-[96%]"></div>
                </div>
                <span className="font-mono text-gray-400 w-8 text-right">96%</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-gray-400 w-3">4</span>
                <div className="flex-1 h-2 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#d4af37] w-[3%]"></div>
                </div>
                <span className="font-mono text-gray-400 w-8 text-right">3%</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-gray-400 w-3">3</span>
                <div className="flex-1 h-2 bg-black rounded-none overflow-hidden">
                  <div className="h-full bg-[#d4af37] w-[1%]"></div>
                </div>
                <span className="font-mono text-gray-400 w-8 text-right">1%</span>
              </div>
            </div>
          </div>

          {/* Customer Testimonials List */}
          <div className="lg:col-span-8 space-y-6">
            {CUSTOMER_REVIEWS.map((rev) => (
              <div key={rev.id} className="glass-card p-6 md:p-8 text-left rounded-none hover:border-[#d4af37]/40 transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={rev.imageUrl} 
                    alt={rev.name} 
                    className="w-12 h-12 rounded-full object-cover border border-[#d4af37]/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                    <div className="flex text-[#d4af37] text-xs mt-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-gray-300 italic font-sans leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Trust Signals & Benefits Row */}
      <section className="bg-black/80 py-16 px-6 border-y border-[#4d4635]/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.id} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center mb-4 border border-[#d4af37]/20 text-[#d4af37]">
                  {badge.id === 'cod' && <DollarSign className="w-6 h-6" />}
                  {badge.id === 'shipping' && <Truck className="w-6 h-6" />}
                  {badge.id === 'warranty' && <Shield className="w-6 h-6" />}
                  {badge.id === 'secure' && <Lock className="w-6 h-6" />}
                </div>
                <h4 className="font-bold text-sm text-white mb-1.5 uppercase tracking-wide">{badge.title}</h4>
                <p className="text-[11px] text-gray-400 max-w-xs mx-auto leading-relaxed">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Soalan Lazim (FAQ Section Accordions) */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center" id="faq">
        <span className="text-[#d4af37] font-mono text-xs uppercase tracking-[0.2em] block mb-2">SOALAN LAZIM</span>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-12">SOALAN LAZIM (FAQ)</h2>
        
        <div className="space-y-4 text-left">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = activeFaq === faq.id;
            return (
              <div 
                key={faq.id} 
                className="border border-[#4d4635]/40 bg-[#181818]/70 overflow-hidden transition-all duration-300 rounded-none"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 flex justify-between items-center text-left hover:bg-black/30 transition-colors focus:outline-none"
                >
                  <span className="font-bold text-sm md:text-base text-gray-100 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#d4af37] shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#d4af37] transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-6 pt-0 text-xs md:text-sm text-gray-400 leading-relaxed font-sans border-t border-white/5 flex gap-3">
                        <CornerDownRight className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
                        <div>
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-24 px-6 relative overflow-hidden bg-black text-center border-t border-[#4d4635]/30">
        <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/5 to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-xs font-mono text-[#d4af37] tracking-[0.3em] uppercase block mb-3">TAWARAN EDISI TERHAD</span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight text-white leading-none">
            TINGKATKAN STATUS ANDA HARI INI
          </h2>
          <p className="text-sm md:text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Stok untuk tawaran diskaun 50% hampir habis terjual. Miliki jam tangan mekanikal automatik Jepun premium anda sekarang sebelum promosi ditutup.
          </p>
          
          <button
            onClick={() => {
              setSelectedPackage(WATCH_PACKAGES[1]); // Default to Hot Deal!
              setIsCheckoutOpen(true);
            }}
            className="animate-pulse-gold inline-block bg-[#d4af37] hover:bg-yellow-500 text-black font-extrabold text-lg md:text-xl px-16 py-6 shadow-2xl transition-all uppercase tracking-tight rounded-none border-b-4 border-yellow-700 active:scale-[0.98]"
          >
            TEMPAH SEKARANG (COD SAHAJA)
          </button>
        </div>
      </section>

      {/* 10. Floating Sticky Bottom Bar for Mobile conversion */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-black/95 border-t border-[#4d4635] z-30 flex gap-2 shadow-2xl">
        <button
          onClick={() => handleSelectPackage(WATCH_PACKAGES[1])}
          className="flex-1 bg-[#d4af37] text-black text-center font-bold py-4 text-xs tracking-wider uppercase rounded-none shadow-lg active:scale-[0.97] transition-all"
        >
          BELI SEKARANG (DISKAUN 50%)
        </button>
      </div>

      {/* 11. Footer */}
      <footer className="bg-[#0e0e0e] border-t border-[#4d4635]/20 py-12 px-6 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="font-display text-lg font-black text-[#d4af37] tracking-wider uppercase">ZENITH HOROLOGY</h3>
            <p className="text-[10px] text-gray-500 mt-2 font-mono">© 2026 Zenith Horology Malaysia. Hak Cipta Terpelihara.</p>
            <p className="text-[9px] text-gray-600 mt-1 font-mono">Kemasan berkualiti tinggi diproses untuk Malaysia.</p>
          </div>
          
          {/* Admin panel anchor and quick links */}
          <div className="flex flex-col items-center md:items-end gap-3 text-xs font-mono text-gray-500">
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#d4af37] transition-colors">Dasar Privasi</a>
              <span>•</span>
              <a href="#" className="hover:text-[#d4af37] transition-colors">Terma & Syarat</a>
              <span>•</span>
              <button 
                onClick={() => setIsAdminOpen(true)}
                className="text-[#d4af37] hover:underline"
              >
                Panel Pentadbir
              </button>
            </div>
            
            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/60123456789" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba56] text-white px-5 py-2.5 rounded-none text-xs font-bold transition-all shadow-md mt-2"
            >
              <MessageSquare className="w-4 h-4 fill-white shrink-0" />
              WhatsApp Khidmat Pelanggan
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      
      {/* Checkout Form Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        selectedPackage={selectedPackage}
        allPackages={WATCH_PACKAGES}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Order Placement Success Overlay */}
      {placedOrder && (
        <SuccessOverlay
          order={placedOrder}
          onClose={() => setPlacedOrder(null)}
        />
      )}

      {/* Internal Order Manager Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Video Showcase Player Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-black border border-[#d4af37] p-2"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-[#d4af37] flex items-center gap-1 font-mono text-xs"
              >
                TUTUP VIDEO <X className="w-4 h-4" />
              </button>
              
              {/* Responsive Video Container - uses a looping premium skeleton watch mechanism animation */}
              <div className="aspect-video w-full bg-[#151515] overflow-hidden relative">
                {/* Simulated rendering of high-fidelity moving mechanics using a premium graphic and gears canvas */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin mb-4"></div>
                  <h4 className="font-display text-[#d4af37] text-lg font-bold mb-2">Pergerakan Mekanikal Automatik Miyota (Jepun)</h4>
                  <p className="text-xs text-gray-400 max-w-md">Pergerakan 21,600 bph berputar dengan bantuan kinetik semulajadi lengan anda. Tiada bateri diperlukan, rekaan skeleton eksklusif dengan 21 batu permata rubi.</p>
                  
                  {/* Decorative rotating cog wheel icons to simulate gears in a highly visual way */}
                  <div className="flex gap-4 mt-6">
                    <Settings className="w-12 h-12 text-[#d4af37]/30 animate-spin" style={{ animationDuration: '6s' }} />
                    <Settings className="w-8 h-8 text-[#d4af37]/40 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
                    <Settings className="w-6 h-6 text-[#d4af37]/20 animate-spin" style={{ animationDuration: '2s' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
