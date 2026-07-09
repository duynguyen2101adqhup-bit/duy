import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShoppingBag, Truck, Calendar, ShieldCheck, CreditCard } from 'lucide-react';
import { WatchPackage, CodOrder } from '../types';
import { MALAYSIAN_STATES } from '../data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: WatchPackage;
  allPackages: WatchPackage[];
  onOrderSuccess: (order: CodOrder) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  selectedPackage,
  allPackages,
  onOrderSuccess
}: CheckoutModalProps) {
  const [currentPackage, setCurrentPackage] = useState<WatchPackage>(selectedPackage);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Kuala Lumpur');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset selected package when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentPackage(selectedPackage);
      setErrors({});
    }
  }, [isOpen, selectedPackage]);

  // Adjust unit warnings for Sabah/Sarawak
  const isEastMalaysia = state === 'Sabah' || state === 'Sarawak' || state === 'Labuan';
  const showSabahSarawakWarning = isEastMalaysia && currentPackage.units > 1;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Sila masukkan nama penuh anda.';
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Sila masukkan nombor telefon anda.';
    } else if (!/^[0-9+-\s]{8,15}$/.test(phoneNumber.trim())) {
      newErrors.phoneNumber = 'Sila masukkan nombor telefon yang sah (contoh: 0123456789).';
    }
    if (!address.trim()) newErrors.address = 'Sila masukkan alamat penghantaran.';
    if (!city.trim()) newErrors.city = 'Sila masukkan nama bandar.';
    if (!postalCode.trim()) {
      newErrors.postalCode = 'Sila masukkan poskod.';
    } else if (!/^\d{5}$/.test(postalCode.trim())) {
      newErrors.postalCode = 'Poskod mestilah 5 digit nombor.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write with minor timeout
    setTimeout(() => {
      const calculatedShipping = currentPackage.shippingCost;
      const finalPrice = currentPackage.price + calculatedShipping;

      const newOrder: CodOrder = {
        id: `ZH-${Math.floor(100000 + Math.random() * 900000)}`,
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        address: address.trim(),
        city: city.trim(),
        state,
        postalCode: postalCode.trim(),
        selectedPackageId: currentPackage.id,
        selectedPackageName: currentPackage.name,
        totalPrice: finalPrice,
        orderStatus: 'Pending',
        createdAt: new Date().toISOString(),
        notes: notes.trim() || undefined
      };

      // Save to localStorage
      const existingOrdersRaw = localStorage.getItem('zenith_orders');
      const existingOrders: CodOrder[] = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
      existingOrders.unshift(newOrder);
      localStorage.setItem('zenith_orders', JSON.stringify(existingOrders));

      setIsSubmitting(false);
      onOrderSuccess(newOrder);

      // Clear input fields
      setFullName('');
      setPhoneNumber('');
      setAddress('');
      setCity('');
      setPostalCode('');
      setNotes('');
    }, 1200);
  };

  if (!isOpen) return null;

  const finalShipping = currentPackage.shippingCost;
  const finalTotal = currentPackage.price + finalShipping;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-[#0a0a0a] border border-[#d4af37] text-white my-8 focus:outline-none"
          id="checkout-modal-container"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-[#d4af37] transition-colors p-2"
            id="close-checkout-modal-btn"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Summary Panel */}
            <div className="lg:col-span-5 bg-[#151515] p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#d4af37]/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#d4af37] block mb-2">RINGKASAN TEMPAHAN</span>
                <h3 className="font-display text-2xl font-bold text-white mb-6">Zenith Horology</h3>

                {/* Package selector within checkout */}
                <div className="space-y-3 mb-6" id="package-selector-checkout">
                  <label className="text-xs text-gray-400 font-mono block">PILIH PAKEJ:</label>
                  {allPackages.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setCurrentPackage(pkg)}
                      className={`w-full text-left p-3 border transition-all flex justify-between items-center ${
                        currentPackage.id === pkg.id
                          ? 'border-[#d4af37] bg-[#d4af37]/10'
                          : 'border-white/10 hover:border-white/30 bg-black/30'
                      }`}
                    >
                      <div>
                        <p className="font-sans font-bold text-sm text-white">{pkg.name.replace('Pakej: ', '')}</p>
                        <p className="text-xs text-gray-400 font-sans mt-0.5">{pkg.units} Unit Jam Tangan</p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm font-bold text-[#d4af37]">RM {pkg.price}</p>
                        {pkg.shippingCost === 0 ? (
                          <span className="text-[10px] text-green-400 block font-mono">PERCUMA POS</span>
                        ) : (
                          <span className="text-[10px] text-gray-400 block font-mono">+ RM{pkg.shippingCost} POS</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Selected Package Details */}
                <div className="border-t border-[#d4af37]/10 pt-4 mb-6">
                  <p className="text-xs text-[#d4af37] font-semibold mb-2">Pakej Termasuk:</p>
                  <ul className="text-xs text-gray-300 space-y-1">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                      Mesin Automatik Kaliber Mekanikal Jepun
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                      Kaca Nilam (Sapphire Crystal Glass)
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                      Waranti Kilang Eksklusif 12 Bulan
                    </li>
                    {currentPackage.units > 1 && (
                      <li className="flex items-center gap-2 font-bold text-[#d4af37]">
                        <Check className="w-3.5 h-3.5 text-green-400" />
                        Percuma Alat Pelaras Saiz Tali Jam!
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Price Calculation */}
              <div className="border-t border-[#d4af37]/20 pt-4 space-y-2 mt-4">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Harga Produk:</span>
                  <span className="font-mono">RM {currentPackage.price}.00</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Kos Penghantaran:</span>
                  <span className="font-mono">
                    {finalShipping === 0 ? 'PERCUMA' : `RM ${finalShipping}.00`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-white border-t border-[#d4af37]/10 pt-2 mt-2">
                  <span>Jumlah Bayaran (COD):</span>
                  <span className="font-mono text-[#d4af37]">RM {finalTotal}.00</span>
                </div>
                <div className="mt-4 bg-black/40 border border-red-900/30 p-2.5 flex items-start gap-2 text-[11px] text-gray-400">
                  <CreditCard className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>
                    <strong>Tiada Kad Diperlukan:</strong> Bayar secara tunai terus kepada posmen semasa barang sampai di tangan anda.
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Checkout Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between">
              <div>
                <h4 className="font-display text-xl font-bold text-[#d4af37] mb-1">Borang Tempahan COD</h4>
                <p className="text-xs text-gray-400 mb-6">Sila isi maklumat penghantaran anda dengan tepat di bawah.</p>

                {/* East Malaysia Restriction Warning */}
                {showSabahSarawakWarning && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs mb-4 flex items-start gap-2"
                  >
                    <span className="text-base shrink-0 font-bold">⚠️</span>
                    <p>
                      <strong>Perhatian:</strong> Penghantaran ke {state} dihadkan kepada <strong>1 unit sahaja</strong> setiap pesanan bagi mematuhi syarat pelepasan kastam udara udara yang ketat. Sila tukar ke <strong>Pakej Biasa</strong> atau hubungi khidmat pelanggan.
                    </p>
                  </motion.div>
                )}

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                      Nama Penuh <span className="text-[#d4af37]">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      placeholder="Contoh: Ahmad Bin Fauzi"
                      className={`w-full bg-black border p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-none ${
                        errors.fullName ? 'border-red-500' : 'border-[#d4af37]/30'
                      }`}
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1 font-mono">{errors.fullName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                      Nombor Telefon (WhatsApp) <span className="text-[#d4af37]">*</span>
                    </label>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: '' });
                      }}
                      placeholder="Contoh: 0123456789"
                      className={`w-full bg-black border p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-none ${
                        errors.phoneNumber ? 'border-red-500' : 'border-[#d4af37]/30'
                      }`}
                    />
                    {errors.phoneNumber && <p className="text-red-500 text-xs mt-1 font-mono">{errors.phoneNumber}</p>}
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                      Alamat Penghantaran Penuh <span className="text-[#d4af37]">*</span>
                    </label>
                    <textarea
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors({ ...errors, address: '' });
                      }}
                      placeholder="No. Rumah, Jalan, Taman, Lorong..."
                      rows={2}
                      className={`w-full bg-black border p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-none ${
                        errors.address ? 'border-red-500' : 'border-[#d4af37]/30'
                      }`}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1 font-mono">{errors.address}</p>}
                  </div>

                  {/* City, State, Postal Code Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* City */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                        Bandar <span className="text-[#d4af37]">*</span>
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors({ ...errors, city: '' });
                        }}
                        placeholder="Kajang / Ipoh"
                        className={`w-full bg-black border p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-none ${
                          errors.city ? 'border-red-500' : 'border-[#d4af37]/30'
                        }`}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1 font-mono">{errors.city}</p>}
                    </div>

                    {/* State */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                        Negeri <span className="text-[#d4af37]">*</span>
                      </label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full bg-black border border-[#d4af37]/30 p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] rounded-none"
                      >
                        {MALAYSIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Postal Code */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                        Poskod <span className="text-[#d4af37]">*</span>
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={postalCode}
                        onChange={(e) => {
                          setPostalCode(e.target.value.replace(/\D/g, ''));
                          if (errors.postalCode) setErrors({ ...errors, postalCode: '' });
                        }}
                        placeholder="43000"
                        className={`w-full bg-black border p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] rounded-none ${
                          errors.postalCode ? 'border-red-500' : 'border-[#d4af37]/30'
                        }`}
                      />
                      {errors.postalCode && <p className="text-red-500 text-xs mt-1 font-mono">{errors.postalCode}</p>}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-300 block mb-1">
                      Nota Khas Penghantaran (Pilihan)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Sila hantar selepas waktu pejabat."
                      className="w-full bg-black border border-[#d4af37]/30 p-3 text-sm text-white focus:outline-none focus:border-[#d4af37] rounded-none"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 border-t border-[#d4af37]/10 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="sm:w-1/3 py-4 border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-all text-sm font-bold uppercase tracking-wider rounded-none"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || (showSabahSarawakWarning)}
                  className={`flex-1 py-4 text-black font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 rounded-none ${
                    isSubmitting || (showSabahSarawakWarning)
                      ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                      : 'bg-[#d4af37] hover:bg-yellow-500 active:scale-[0.98]'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
                      SILA TUNGGU...
                    </>
                  ) : (
                    <>
                      <Truck className="w-5 h-5 shrink-0" />
                      TEMPAH SEKARANG (COD)
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
