import React, { useState } from "react";
import { ArrowLeft, Utensils, Car, PartyPopper, ShoppingBag, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface ExpenseCategoryScreenProps {
  onBack: () => void;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  amount: number;
  percentage: number;
  color: string;
}

export const ExpenseCategoryScreen: React.FC<ExpenseCategoryScreenProps> = ({ onBack }) => {
  const [selectedMonth, setSelectedMonth] = useState("Mei 2026");
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  const months = ["Januari 2026", "Februari 2026", "Maret 2026", "April 2026", "Mei 2026"];

  // Category data with dummy values
  const categories: Category[] = [
    {
      id: "food",
      name: "Makanan",
      icon: <Utensils className="w-6 h-6" />,
      amount: 2500000,
      percentage: 35,
      color: "from-orange-400 to-orange-500",
    },
    {
      id: "transport",
      name: "Transportasi",
      icon: <Car className="w-6 h-6" />,
      amount: 1800000,
      percentage: 25,
      color: "from-blue-400 to-blue-500",
    },
    {
      id: "entertainment",
      name: "Hiburan",
      icon: <PartyPopper className="w-6 h-6" />,
      amount: 1400000,
      percentage: 20,
      color: "from-purple-400 to-purple-500",
    },
    {
      id: "shopping",
      name: "Belanja",
      icon: <ShoppingBag className="w-6 h-6" />,
      amount: 1300000,
      percentage: 20,
      color: "from-pink-400 to-pink-500",
    },
  ];

  const totalExpense = categories.reduce((acc, cat) => acc + cat.amount, 0);

  const formatRupiah = (amount: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full min-h-screen bg-gradient-to-b from-white to-emerald-50 pb-32"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-emerald-100 px-6 py-4 flex items-center gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="w-10 h-10 bg-emerald-100 rounded-full flex justify-center items-center text-emerald-600 hover:bg-emerald-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <h1 className="text-xl font-bold text-gray-800">Kategori Pengeluaran</h1>
      </motion.div>

      {/* Content */}
      <div className="px-6 py-6 space-y-4">
        {/* Category Cards */}
        <div className="space-y-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all border border-emerald-100"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex justify-center items-center text-white shadow-md`}>
                    {category.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{category.name}</p>
                    <p className="text-xs text-gray-500">{category.percentage}% dari total</p>
                  </div>
                </div>
                <p className="font-bold text-gray-800 text-right">
                  {formatRupiah(category.amount)}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${category.percentage}%` }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                  className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total Summary Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-200 mt-6"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm opacity-90">Total Pengeluaran</p>
              <p className="text-3xl font-bold mt-1">{formatRupiah(totalExpense)}</p>
            </div>
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMonthDropdown(!showMonthDropdown)}
                className="bg-white bg-opacity-30 backdrop-blur-sm rounded-lg px-3 py-2 text-sm font-medium flex items-center gap-2 hover:bg-opacity-40 transition-all"
              >
                {selectedMonth}
                <ChevronDown className="w-4 h-4" />
              </motion.button>

              {/* Month Dropdown */}
              {showMonthDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-lg overflow-hidden z-50"
                >
                  {months.map((month) => (
                    <button
                      key={month}
                      onClick={() => {
                        setSelectedMonth(month);
                        setShowMonthDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                        month === selectedMonth
                          ? "bg-emerald-100 text-emerald-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {month}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white border-opacity-30">
            <div>
              <p className="text-xs opacity-75">Total Kategori</p>
              <p className="text-lg font-bold mt-1">{categories.length}</p>
            </div>
            <div>
              <p className="text-xs opacity-75">Rata-rata/Kategori</p>
              <p className="text-lg font-bold mt-1">{formatRupiah(totalExpense / categories.length)}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};