import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Calendar, ShieldCheck, PhoneCall, Copy, Check } from 'lucide-react';
import { CodOrder } from '../types';

interface SuccessOverlayProps {
  order: CodOrder;
  onClose: () => void;
}

export default function SuccessOverlay({ order, onClose }: SuccessOverlayProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate delivery estimate date range
  const getDeliveryDateRange = () => {
    const today = new Date();
    
    // Delivery in 2 to 4 business days
    const minDeliv = new Date(today);
    minDeliv.setDate(today.getDate() + (order.state === 'Sabah' || order.state === 'Sarawak' ? 4 : 2));
    
    const maxDeliv = new Date(today);
    maxDeliv.setDate(today.getDate() + (order.state === 'Sabah' || order.state === 'Sarawak' ? 6 : 3));

    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return `${minDeliv.toLocaleDateString('ms-MY', options)} - ${maxDeliv.toLocaleDateString('ms-MY', options)}`;
  };

  const shareText = `Salam Zenith Horology, saya nak sahkan pesanan COD saya.\n\n*ID Tempahan:* ${order.id}\n*Nama:* ${order.fullName}\n*Telefon:* ${order.phoneNumber}\n*Pakej:* ${order.selectedPackageName}\n*Jumlah COD:* RM ${order.totalPrice}.00\n*Alamat:* ${order.address}, ${order.postalCode} ${order.city}, ${order.state}.`;
  const whatsappUrl = `https://wa.me/60123456789?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-[#0e0e0e] border-2 border-[#d4af37] p-6 md:p-8 text-white text-center relative rounded-none"
        id="success-overlay-container"
      >
        {/* Glow Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#d4af37]/10 blur-3xl rounded-full -z-10"></div>

        {/* Checkmark Icon Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#d4af37]"
        >
          <CheckCircle2 className="w-12 h-12 text-[#d4af37]" />
        </motion.div>

        <span className="text-xs font-mono text-[#d4af37] tracking-[0.2em] uppercase block mb-2">TEMPAHAN BERJAYA</span>
        <h2 className="font-display text-3xl font-extrabold mb-4 text-white">TERIMA KASIH ATAS SOKONGAN ANDA!</h2>
        
        <p className="text-sm text-gray-400 max-w-md mx-auto mb-6">
          Tempahan Cash on Delivery (COD) anda telah selamat direkodkan dalam sistem kami. Kami akan mula memproses untuk penghantaran segera.
        </p>

        {/* Order ID Box */}
        <div className="bg-[#151515] border border-[#d4af37]/20 py-3.5 px-4 flex items-center justify-between max-w-xs mx-auto mb-6 rounded-none">
          <span className="text-xs font-mono text-gray-400">ID TEMPAHAN:</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-[#d4af37] text-sm">{order.id}</span>
            <button 
              onClick={handleCopy}
              className="text-gray-400 hover:text-white transition-colors p-1"
              title="Copy Order ID"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Delivery Details Card */}
        <div className="bg-[#151515] border border-white/5 text-left p-5 space-y-3.5 mb-6 rounded-none">
          <div className="flex justify-between items-start border-b border-white/5 pb-2">
            <span className="text-xs text-gray-400">Pakej Dipilih:</span>
            <span className="text-xs font-bold text-[#d4af37] text-right max-w-[200px]">{order.selectedPackageName}</span>
          </div>

          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-xs text-gray-400">Jumlah Perlu Dibayar:</span>
            <span className="text-sm font-mono font-bold text-white">RM {order.totalPrice}.00 (COD)</span>
          </div>

          <div className="flex justify-between items-start border-b border-white/5 pb-2">
            <span className="text-xs text-gray-400">Penerima:</span>
            <span className="text-xs text-white font-bold">{order.fullName} ({order.phoneNumber})</span>
          </div>

          <div className="flex justify-between items-start border-b border-white/5 pb-2">
            <span className="text-xs text-gray-400">Alamat Penghantaran:</span>
            <span className="text-xs text-gray-300 text-right max-w-[220px] line-clamp-2">
              {order.address}, {order.postalCode} {order.city}, {order.state}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-green-400 pt-1.5 font-sans">
            <Calendar className="w-4 h-4" />
            <span>Anggaran Sampai: <strong>{getDeliveryDateRange()}</strong></span>
          </div>
        </div>

        {/* Support Call-to-action */}
        <div className="p-4 bg-yellow-500/10 border border-[#d4af37]/30 text-xs text-[#d4af37] text-left flex gap-3 mb-8">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
          <p>
            <strong>Penting:</strong> Sila pastikan telefon anda sentiasa aktif. Pihak kurier (Pos Laju / DHL) akan menghubungi atau menghantar SMS sebelum membuat serahan dalam tempoh 2-3 hari lagi.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#25D366] hover:bg-[#20ba56] text-white py-4 font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 rounded-none shadow-md active:scale-[0.98]"
          >
            <PhoneCall className="w-5 h-5 shrink-0" />
            Hantar Ke WhatsApp Pengesahan
          </a>
          <button
            onClick={onClose}
            className="sm:w-1/3 py-4 border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-all text-sm font-bold uppercase tracking-wider rounded-none"
          >
            Tutup
          </button>
        </div>
      </motion.div>
    </div>
  );
}
