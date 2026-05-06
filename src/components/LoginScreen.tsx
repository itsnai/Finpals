import React, { useState } from "react";
import { Eye, EyeOff, Wallet } from "lucide-react";
import { motion } from "motion/react";

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  // Form validation
  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    
    if (!email.trim()) {
      newErrors.email = "Email tidak boleh kosong";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Format email tidak valid";
    }
    
    if (!password.trim()) {
      newErrors.password = "Password tidak boleh kosong";
    } else if (password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }
    
    return newErrors;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        onLogin();
      }, 1500);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-screen bg-gradient-to-b from-emerald-50 to-white flex flex-col justify-center items-center p-6 overflow-y-auto"
    >
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex justify-center items-center mb-4 shadow-lg shadow-emerald-200">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Finpals</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola Keuangan Anda</p>
        </motion.div>

        {/* Form Section */}
        <motion.form 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleLogin}
          className="space-y-4"
        >
          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none ${
                errors.email
                  ? "border-red-300 bg-red-50 focus:border-red-500"
                  : "border-emerald-200 bg-emerald-50 focus:border-emerald-500"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none pr-12 ${
                  errors.password
                    ? "border-red-300 bg-red-50 focus:border-red-500"
                    : "border-emerald-200 bg-emerald-50 focus:border-emerald-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
            >
              Lupa Password?
            </button>
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 active:shadow-emerald-100 disabled:opacity-70"
          >
            {loading ? "Memproses..." : "Masuk"}
          </motion.button>
        </motion.form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <p className="px-3 text-sm text-gray-500">atau</p>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Create Account Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="text-gray-600 text-sm mb-3">
            Belum punya akun?
          </p>
          <button
            type="button"
            className="w-full border-2 border-emerald-300 text-emerald-600 font-bold py-3 rounded-xl hover:bg-emerald-50 transition-colors"
          >
            Buat Akun Baru
          </button>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Dengan login, Anda menyetujui Ketentuan Layanan kami
        </p>
      </div>
    </motion.div>
  );
};