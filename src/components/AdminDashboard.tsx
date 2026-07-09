import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Search, RefreshCw, Trash2, CheckCircle, Truck, Ban, Download, FileSpreadsheet, Percent, Calendar } from 'lucide-react';
import { CodOrder } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [orders, setOrders] = useState<CodOrder[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    pending: 0,
    confirmed: 0,
    shipped: 0,
    cancelled: 0,
    popularPackage: 'Tiada'
  });

  const loadOrders = () => {
    const raw = localStorage.getItem('zenith_orders');
    const parsed: CodOrder[] = raw ? JSON.parse(raw) : [];
    setOrders(parsed);
    calculateStats(parsed);
  };

  useEffect(() => {
    if (isOpen) {
      loadOrders();
    }
  }, [isOpen]);

  const calculateStats = (orderList: CodOrder[]) => {
    const validOrders = orderList.filter(o => o.orderStatus !== 'Cancelled');
    const totalSales = validOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    const pending = orderList.filter(o => o.orderStatus === 'Pending').length;
    const confirmed = orderList.filter(o => o.orderStatus === 'Confirmed').length;
    const shipped = orderList.filter(o => o.orderStatus === 'Shipped').length;
    const cancelled = orderList.filter(o => o.orderStatus === 'Cancelled').length;

    // Calculate most popular package
    const pkgCounts: Record<string, number> = {};
    orderList.forEach(o => {
      pkgCounts[o.selectedPackageName] = (pkgCounts[o.selectedPackageName] || 0) + 1;
    });
    let popularPackage = 'Tiada';
    let maxCount = 0;
    Object.entries(pkgCounts).forEach(([name, count]) => {
      if (count > maxCount) {
        maxCount = count;
        popularPackage = name.replace('Pakej: ', '').replace('Pakej 1: ', '').replace('Pakej 2: ', '').replace('Pakej 3: ', '');
      }
    });

    setStats({
      totalSales,
      totalOrders: orderList.length,
      pending,
      confirmed,
      shipped,
      cancelled,
      popularPackage: popularPackage !== 'Tiada' ? `${popularPackage} (${maxCount} Tempahan)` : 'Tiada'
    });
  };

  const handleUpdateStatus = (id: string, newStatus: CodOrder['orderStatus']) => {
    const updated = orders.map(o => {
      if (o.id === id) {
        return { ...o, orderStatus: newStatus };
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem('zenith_orders', JSON.stringify(updated));
    calculateStats(updated);
  };

  const handleDeleteOrder = (id: string) => {
    if (confirm('Adakah anda pasti mahu memadam tempahan ini dari pangkalan data?')) {
      const updated = orders.filter(o => o.id !== id);
      setOrders(updated);
      localStorage.setItem('zenith_orders', JSON.stringify(updated));
      calculateStats(updated);
    }
  };

  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert('Tiada tempahan untuk dieksport.');
      return;
    }
    const headers = 'ID,Nama Penuh,Telefon,Alamat,Bandar,Negeri,Poskod,Pakej,Jumlah (RM),Status,Tarikh\n';
    const rows = orders.map(o => 
      `"${o.id}","${o.fullName}","${o.phoneNumber}","${o.address}","${o.city}","${o.state}","${o.postalCode}","${o.selectedPackageName}",${o.totalPrice},"${o.orderStatus}","${o.createdAt}"`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `zenith_orders_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.fullName.toLowerCase().includes(search.toLowerCase()) ||
      o.phoneNumber.includes(search) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.city.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || o.orderStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto font-sans text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-6xl bg-[#0a0a0a] border border-[#d4af37] p-6 md:p-8 rounded-none relative flex flex-col max-h-[90vh]"
        id="admin-dashboard-container"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#d4af37]/20 pb-4 mb-6 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">SISTEM PENTADBIRAN DALAMAN</span>
            </div>
            <h2 className="font-display text-2xl font-bold">Panel Pengurusan Pesanan COD</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-[#d4af37] transition-colors p-2"
            id="close-admin-dashboard-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6 shrink-0 text-left">
          <div className="bg-[#151515] border border-white/5 p-4 rounded-none">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Jumlah Jualan (Kecuali Batal)</span>
            <p className="font-mono text-xl font-bold text-[#d4af37] mt-1">RM {stats.totalSales}.00</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-4 rounded-none">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Jumlah Tempahan</span>
            <p className="font-mono text-xl font-bold text-white mt-1">{stats.totalOrders} Unit</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-4 rounded-none">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Baharu / Pending</span>
            <p className="font-mono text-xl font-bold text-yellow-400 mt-1">{stats.pending} Tempahan</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-4 rounded-none">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Disahkan / Dihantar</span>
            <p className="font-mono text-xl font-bold text-green-400 mt-1">{stats.confirmed + stats.shipped} Tempahan</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-4 col-span-2 lg:col-span-1 rounded-none">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Pakej Paling Laris</span>
            <p className="text-xs font-bold text-purple-400 mt-1 truncate">{stats.popularPackage}</p>
          </div>
        </div>

        {/* Filters and Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 shrink-0">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama, telefon, ID pesanan, atau bandar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#d4af37] rounded-none"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#121212] border border-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-[#d4af37] rounded-none text-white"
            >
              <option value="All">Semua Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Disahkan (Confirmed)</option>
              <option value="Shipped">Dihantar (Shipped)</option>
              <option value="Cancelled">Dibatalkan</option>
            </select>
          </div>

          <div className="flex gap-2 shrink-0 justify-end">
            <button
              onClick={loadOrders}
              className="bg-black border border-gray-600 hover:border-white p-2.5 text-gray-400 hover:text-white transition-all flex items-center justify-center rounded-none"
              title="Segarkan Pangkalan Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={handleExportCSV}
              className="bg-[#151515] hover:bg-white hover:text-black border border-white/10 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 rounded-none"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Eksport CSV
            </button>
          </div>
        </div>

        {/* Orders Table Panel */}
        <div className="flex-1 overflow-auto border border-white/5 bg-black/40 min-h-[250px]">
          {filteredOrders.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <Trash2 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-sm">Tiada rekod pesanan ditemui yang padan dengan carian.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#121212] text-gray-400 font-mono border-b border-white/5 sticky top-0 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3.5">Tarikh / ID</th>
                  <th className="p-3.5">Pelanggan & Alamat</th>
                  <th className="p-3.5">Pakej</th>
                  <th className="p-3.5">Harga (COD)</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredOrders.map((order) => {
                  const orderDate = new Date(order.createdAt).toLocaleDateString('ms-MY', {
                    day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
                  });

                  return (
                    <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                      {/* ID & Date */}
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="font-mono text-[#d4af37] font-bold block">{order.id}</span>
                        <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">{orderDate}</span>
                      </td>

                      {/* Customer Info */}
                      <td className="p-3.5 max-w-[280px]">
                        <span className="font-bold text-white block">{order.fullName}</span>
                        <span className="font-mono text-gray-400 block mt-0.5">{order.phoneNumber}</span>
                        <p className="text-gray-500 text-[11px] truncate mt-1" title={`${order.address}, ${order.postalCode} ${order.city}, ${order.state}`}>
                          {order.address}, {order.postalCode} {order.city}, {order.state}
                        </p>
                        {order.notes && (
                          <span className="inline-block bg-yellow-950/20 text-yellow-500 border border-yellow-500/20 text-[9px] px-1.5 py-0.5 mt-1 font-mono">
                            Nota: {order.notes}
                          </span>
                        )}
                      </td>

                      {/* Selected Package */}
                      <td className="p-3.5 text-gray-300">
                        <p className="font-semibold">{order.selectedPackageName.replace('Pakej: ', '')}</p>
                      </td>

                      {/* Total Price */}
                      <td className="p-3.5 font-mono font-bold text-white whitespace-nowrap text-sm">
                        RM {order.totalPrice}.00
                      </td>

                      {/* Status */}
                      <td className="p-3.5 whitespace-nowrap">
                        {order.orderStatus === 'Pending' && (
                          <span className="bg-yellow-950/40 text-yellow-400 border border-yellow-500/30 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase">
                            Pending
                          </span>
                        )}
                        {order.orderStatus === 'Confirmed' && (
                          <span className="bg-green-950/40 text-green-400 border border-green-500/30 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase">
                            Confirmed
                          </span>
                        )}
                        {order.orderStatus === 'Shipped' && (
                          <span className="bg-blue-950/40 text-blue-400 border border-blue-500/30 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase">
                            Shipped
                          </span>
                        )}
                        {order.orderStatus === 'Cancelled' && (
                          <span className="bg-red-950/40 text-red-400 border border-red-500/30 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase">
                            Cancelled
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="flex justify-end gap-1.5">
                          {order.orderStatus === 'Pending' && (
                            <button
                              onClick={() => handleUpdateStatus(order.id, 'Confirmed')}
                              className="bg-green-900/20 hover:bg-green-600 hover:text-black text-green-400 border border-green-500/20 p-1.5 transition-all"
                              title="Sahkan Tempahan"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {order.orderStatus === 'Confirmed' && (
                            <button
                              onClick={() => handleUpdateStatus(order.id, 'Shipped')}
                              className="bg-blue-900/20 hover:bg-blue-600 hover:text-black text-blue-400 border border-blue-500/20 p-1.5 transition-all"
                              title="Tukar status ke Shipped"
                            >
                              <Truck className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {order.orderStatus !== 'Cancelled' && (
                            <button
                              onClick={() => handleUpdateStatus(order.id, 'Cancelled')}
                              className="bg-red-900/20 hover:bg-red-600 hover:text-white text-red-400 border border-red-500/20 p-1.5 transition-all"
                              title="Batalkan Tempahan"
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            className="bg-black hover:bg-red-600 hover:text-white text-gray-500 border border-white/10 p-1.5 transition-all"
                            title="Padam Rekod"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500 shrink-0">
          <p>Urusan stor disokong oleh LocalStorage. Tiada pelayan awan disambungkan.</p>
          <p>Total {filteredOrders.length} tempahan ditapis.</p>
        </div>
      </motion.div>
    </div>
  );
}
