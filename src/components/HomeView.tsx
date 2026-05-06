import React from "react";
import { 
  ChevronRight, 
  Menu, 
  Bell, 
  Utensils, 
  ShoppingBag,
  Car,
  PartyPopper
} from "lucide-react";
import { motion } from "motion/react";

interface Transaction {
  id: number;
  merchant: string;
  total: number;
  date: string;
  category: string;
}

interface HomeViewProps {
  transactions: Transaction[];
  formatRupiah: (val: number) => string;
}

export const HomeView: React.FC<HomeViewProps> = ({ transactions, formatRupiah }) => {
  // 1. Hitung Total Pengeluaran Keseluruhan
  const totalExpense = transactions.reduce((acc, curr) => acc + Number(curr.total || 0), 0);

  // 2. Kelompokkan Pengeluaran per Kategori untuk Grafik
  const categoryTotals = transactions.reduce((acc: { [key: string]: number }, curr) => {
    const cat = curr.category || "Lainnya";
    acc[cat] = (acc[cat] || 0) + Number(curr.total || 0);
    return acc;
  }, {});

  const categoryEntries = Object.entries(categoryTotals);

  const getIcon = (category: string) => {
    switch (category) {
      case "Makanan": return <Utensils className="text-emerald-600" />;
      case "Belanja": return <ShoppingBag className="text-emerald-600" />;
      case "Transport": return <Car className="text-emerald-600" />;
      case "Hiburan": return <PartyPopper className="text-emerald-600" />;
      default: return <ShoppingBag className="text-emerald-600" />;
    }
  };

  // Warna untuk indikator grafik
  const colors: { [key: string]: string } = {
    "Makanan": "bg-emerald-500",
    "Belanja": "bg-teal-400",
    "Transport": "bg-blue-400",
    "Hiburan": "bg-purple-400",
    "Lainnya": "bg-gray-400"
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen overflow-y-auto p-6 pb-24"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex justify-center items-center cursor-pointer">
            <Menu className="w-6 h-6 text-emerald-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Halo, User!</h1>
        </div>
        <div className="relative">
          <Bell className="w-6 h-6 text-gray-600" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
        </div>
      </div>

      {/* Total Card */}
      <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-6 text-white shadow-lg mb-8">
        <p className="text-emerald-50 opacity-90 mb-1">Total Pengeluaran</p>
        <h2 className="text-3xl font-bold mb-4">{formatRupiah(totalExpense)}</h2>
        <div className="flex items-center gap-2 text-sm bg-white/20 w-fit px-3 py-1 rounded-full">
          Mei 2026 <ChevronRight className="w-4 h-4" />
        </div>
      </div>

{/* Chart Section */}
<div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm mb-8">
  <h3 className="font-bold text-gray-800 mb-4">Pengeluaran Bulan Ini</h3>
  <div className="flex items-center gap-6">
    
    {/* Visual Pie Chart Dinamis */}
    <div 
      className="w-24 h-24 rounded-full relative shadow-inner flex justify-center items-center"
      style={{
        background: totalExpense > 0 
          ? `conic-gradient(
              ${categoryEntries.map(([name, val], index) => {
                // Hitung akumulasi persentase untuk posisi stop warna gradient
                const prevSum = categoryEntries.slice(0, index).reduce((a, b) => a + b[1], 0);
                const startPos = (prevSum / totalExpense) * 100;
                const endPos = ((prevSum + val) / totalExpense) * 100;
                const color = name === "Transport" ? "#60a5fa" : (name === "Makanan" ? "#10b981" : "#2dd4bf");
                return `${color} ${startPos}% ${endPos}%`;
              }).join(', ')}
            )`
          : '#f3f4f6' // Warna abu-abu jika belum ada data
      }}
    >
      {/* Lubang tengah agar jadi Donut Chart (opsional, hapus div ini jika ingin Pie Chart utuh) */}
      <div className="w-16 h-16 bg-white rounded-full"></div>
    </div>

    {/* Legend / Keterangan Kategori */}
    <div className="flex-1 space-y-2">
      {totalExpense === 0 ? (
        <p className="text-xs text-gray-400 italic">Belum ada data pengeluaran</p>
      ) : (
        categoryEntries.map(([name, val]) => {
          const percentage = ((val / totalExpense) * 100).toFixed(0);
          // Set warna titik sesuai keinginanmu
          const dotColor = name === "Transport" ? "bg-blue-400" : (name === "Makanan" ? "bg-emerald-500" : "bg-teal-400");
          
          return (
            <div key={name} className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${dotColor}`}></div> 
                {name}
              </span>
              <span className="font-semibold">{percentage}%</span>
            </div>
          );
        })
      )}
    </div>
  </div>
</div>

      {/* List Transaksi */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-800">Transaksi Terbaru</h3>
        {transactions.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
             <p className="text-gray-400 text-sm">Belum ada transaksi</p>
          </div>
        ) : (
          transactions.map(t => (
            <div key={t.id} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-50 shadow-sm active:scale-95 transition-transform cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex justify-center items-center">
                  {getIcon(t.category)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{t.merchant}</h4>
                  <p className="text-xs text-gray-400">{new Date(t.date).toLocaleDateString('id-ID')}</p>
                </div>
              </div>
              <p className="font-extrabold text-emerald-600">-{formatRupiah(Number(t.total))}</p>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};