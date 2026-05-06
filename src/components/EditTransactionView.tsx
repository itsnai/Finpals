import React, { useState } from "react";
import { 
  ChevronLeft, 
  ShoppingBag, 
  Calendar as CalendarIcon, 
  Plus, 
  ChevronDown,
  Utensils,
  Car,
  PartyPopper
} from "lucide-react";
import { motion } from "motion/react";

interface EditTransactionViewProps {
  initialData: {
    merchant: string;
    total: number;
    date: string;
    category: string;
  };
  onSave: (data: any) => void;
  onCancel: () => void;
}

export const EditTransactionView: React.FC<EditTransactionViewProps> = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState(initialData);

  const categories = [
    { id: "Makanan", icon: <Utensils className="w-4 h-4" /> },
    { id: "Transport", icon: <Car className="w-4 h-4" /> },
    { id: "Hiburan", icon: <PartyPopper className="w-4 h-4" /> },
    { id: "Belanja", icon: <ShoppingBag className="w-4 h-4" /> },
  ];

  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="flex flex-col h-full bg-[#f8fbfa]"
    >
      {/* Header */}
      <div className="flex items-center px-6 py-6 bg-transparent">
        <button onClick={onCancel} className="p-2 -ml-2 rounded-xl hover:bg-white/50">
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h2 className="flex-1 text-center font-bold text-gray-800 mr-8">Detail Transaksi</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-20 space-y-5">
        {/* Banner Card */}
        <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex justify-center items-center shadow-lg shadow-emerald-100 border-4 border-white">
                <ShoppingBag className="w-10 h-10 text-emerald-500" />
            </div>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {/* Toko */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Nama Toko</label>
            <input 
              type="text" 
              className="w-full text-xl font-bold bg-transparent outline-none focus:text-emerald-600 transition-colors"
              value={formData.merchant}
              onChange={(e) => setFormData({...formData, merchant: e.target.value})}
            />
          </div>

          {/* Tanggal */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div className="flex-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Tanggal</label>
              <input 
                type="text" 
                className="w-full text-lg font-bold bg-transparent outline-none"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <CalendarIcon className="w-6 h-6 text-gray-300" />
          </div>

          {/* Total */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block">Total</label>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold text-gray-800">Rp</span>
              <input 
                type="number" 
                className="w-full text-xl font-bold bg-transparent outline-none text-emerald-700"
                value={formData.total}
                onChange={(e) => setFormData({...formData, total: Number(e.target.value)})}
              />
            </div>
          </div>

          {/* Kategori */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Kategori</label>
            <div className="flex flex-wrap gap-2">
               {categories.map(cat => (
                 <button 
                  key={cat.id}
                  onClick={() => setFormData({...formData, category: cat.id})}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${formData.category === cat.id ? "bg-emerald-500 text-white shadow-md shadow-emerald-100" : "bg-gray-50 text-gray-400 hover:bg-gray-100"}`}
                 >
                   {cat.icon} {cat.id}
                 </button>
               ))}
            </div>
          </div>
        </div>

        {/* Optional Note */}
        <button className="w-full py-4 bg-emerald-50 text-emerald-800 rounded-2xl font-bold text-sm flex justify-center items-center gap-2 border border-emerald-100 active:bg-emerald-100 transition-colors">
          <Plus className="w-4 h-4" /> Tambah Catatan (Opsional)
        </button>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mt-10">
          <button 
            onClick={onCancel}
            className="py-4 bg-white border border-emerald-500 text-emerald-600 rounded-2xl font-bold active:scale-95 transition-transform"
          >
            Edit Kembali
          </button>
          <button 
            onClick={() => onSave(formData)}
            className="py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
          >
            Simpan
          </button>
        </div>
      </div>
    </motion.div>
  );
};
