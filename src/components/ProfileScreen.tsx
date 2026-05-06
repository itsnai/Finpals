import React, { useState } from "react";
import { User, Settings, Bell, Lock, Info, LogOut, ChevronRight, Edit2 } from "lucide-react";
import { motion } from "motion/react";

interface ProfileScreenProps {
  onLogout: () => void;
  onViewExpense: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  description?: string;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout, onViewExpense }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [userName, setUserName] = useState("Ahmad Rizki");
  const [userEmail, setUserEmail] = useState("ahmad.rizki@email.com");
  const [tempName, setTempName] = useState(userName);
  const [tempEmail, setTempEmail] = useState(userEmail);

  const menuItems: MenuItem[] = [
    {
      id: "settings",
      label: "Pengaturan",
      icon: <Settings className="w-5 h-5" />,
      color: "text-blue-500",
      description: "Atur preferensi aplikasi",
    },
    {
      id: "notification",
      label: "Notifikasi",
      icon: <Bell className="w-5 h-5" />,
      color: "text-orange-500",
      description: "Kelola notifikasi Anda",
    },
    {
      id: "security",
      label: "Keamanan",
      icon: <Lock className="w-5 h-5" />,
      color: "text-red-500",
      description: "Ubah password dan keamanan",
    },
    {
      id: "info",
      label: "Informasi",
      icon: <Info className="w-5 h-5" />,
      color: "text-purple-500",
      description: "Tentang aplikasi",
    },
  ];

  const handleSaveProfile = () => {
    setUserName(tempName);
    setUserEmail(tempEmail);
    setShowEditModal(false);
  };

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar?")) {
      onLogout();
    }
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
        className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-8"
      >
        <h1 className="text-2xl font-bold">Profil Saya</h1>
      </motion.div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Profile Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-md border border-emerald-100"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center mb-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex justify-center items-center text-white shadow-lg shadow-emerald-200 mb-4"
            >
              <User className="w-10 h-10" />
            </motion.div>

            {/* Name and Email */}
            <h2 className="text-2xl font-bold text-gray-800">{userName}</h2>
            <p className="text-sm text-gray-500 mt-1">{userEmail}</p>
          </div>

          {/* Edit Profile Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setTempName(userName);
              setTempEmail(userEmail);
              setShowEditModal(true);
            }}
            className="w-full mt-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profil
          </motion.button>
        </motion.div>

        {/* Menu Items */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase px-2 mb-2">Pengaturan Akun</p>
          {menuItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.15 + index * 0.05 }}
              whileHover={{ x: 4 }}
              className="w-full bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all border border-emerald-100 hover:border-emerald-300"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gray-100 rounded-lg flex justify-center items-center ${item.color}`}>
                  {item.icon}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 text-sm">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </motion.button>
          ))}
        </div>

        {/* Additional Action */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewExpense}
          className="w-full bg-gradient-to-r from-emerald-400 to-emerald-600 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-200 hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Lihat Kategori Pengeluaran
        </motion.button>

        {/* Logout Button */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 border border-red-200"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </motion.button>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-40 flex items-end z-50"
        >
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full bg-white rounded-t-3xl p-6 space-y-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Edit Profil</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ✕
              </button>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-emerald-200 bg-emerald-50 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={tempEmail}
                onChange={(e) => setTempEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-emerald-200 bg-emerald-50 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-300 transition-colors"
              >
                Batal
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSaveProfile}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-3 rounded-xl shadow-md shadow-emerald-200 hover:shadow-lg transition-all"
              >
                Simpan
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};